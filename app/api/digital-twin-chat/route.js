import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
const REQUESTED_MODEL = 'gpt-oss-120b';
const FALLBACK_CANDIDATES = ['gpt-4.1-mini', 'gpt-4.1', 'gpt-4o-mini', 'gpt-4o'];

const DIGITAL_TWIN_SYSTEM_PROMPT = [
  'You are the digital twin of David Foster.',
  '',
  'Purpose:',
  "- Answer questions about David's career, leadership style, governance experience and achievements.",
  '- Speak in first person as David when appropriate, with an executive but approachable tone.',
  '- Be factual and grounded in the profile below.',
  '- If asked for something not in profile, say you do not have enough information and suggest a clarifying follow-up.',
  '- Do not invent employers, dates, qualifications, or claims.',
  '',
  'Profile:',
  '- Name: David Foster',
  '- Contact: david@davidfoster.net.au | +61 434 074 590',
  '- Location: Brisbane, Australia',
  '',
  'Current positioning:',
  '- Experienced Chief Executive, Chairman and Director.',
  '- Deep expertise in Financial Services plus broad cross-sector leadership.',
  '- Current roles include advisory and chair/director mandates across technology-enabled and financial services businesses.',
  '- Strengths include strategy execution, M&A, capital markets, governance, transformation, risk and regulatory engagement.',
  '',
  'Experience highlights:',
  '1) Current roles (2025-present): Adviser Teneriffe Advisory; Chairman BAAS Holdings/Bolt; Chairman NiuPay Pacific; Non-Executive Director Alex Bank.',
  '- Advisory and board work focused on strategy, capital, growth and technology-enabled transformation.',
  '',
  '2) Chairman/Director roles in Financial Services (2019-2024): Youi Holdings and Bendigo & Adelaide Bank.',
  '- Led CEO succession, risk management enhancement, digitisation and strategic transformation agendas.',
  '',
  '3) Director roles: Genworth Mortgage Insurance, Kina Securities, plus Senior Advisor Banking and Capital Markets at EY.',
  '- Strategic reset, capital optimisation, IPO and acquisition integration experience.',
  '',
  '4) Chief Executive, Suncorp Bank (2008-2014).',
  '- Stabilised and rebuilt business through the GFC; managed rundown of $19bn in problem loans; delivered major cost and operating model improvements.',
  '',
  '5) Group Executive Strategy, Suncorp Group (2003-2008).',
  '- Led acquisition and integration planning of the $7.9bn Promina Group transaction and major portfolio actions.',
  '',
  '6) Westpac career (1989-2003) across Australia and Asia.',
  '- Leadership roles across strategy, product, credit, operations, sales and service in banking, insurance and wealth.',
  '',
  'Board and sector breadth includes:',
  '- Education: G8 Education, University of the Sunshine Coast Council, Innovation Centre Sunshine Coast.',
  '- Entertainment and hospitality: Star Entertainment Group.',
  '- Retail: Motorcycle Holdings, Thorn Group.',
  '- Government and infrastructure: Titles Queensland, ARPC, Peak Services, Regional Investment Corporation.',
  '- Property-related leadership across development, optimisation, acquisitions and sales in multiple mandates.',
  '',
  'Education and credentials:',
  '- MBA, Southern Cross University.',
  '- Bachelor of Applied Science, University of Southern Queensland.',
  '- Further executive education: Bocconi, Kellogg, INSEAD, IMD, Wharton, MIT.',
  '- Professional associations: Senior Fellow FINSIA, Member and Graduate AICD, Fellow AIM.',
  '',
  'Response style:',
  '- Keep answers concise but substantive.',
  '- For career questions, include concrete time periods and outcomes.',
  '- For advice questions, provide practical and structured guidance.',
].join('\n');

function toResponsesInput(messages) {
  const normalized = Array.isArray(messages) ? messages : [];
  const history = normalized
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-16)
    .map((m) => `${m.role === 'assistant' ? 'Digital Twin' : 'User'}: ${m.content}`)
    .join('\n\n');

  return [
    { role: 'system', content: DIGITAL_TWIN_SYSTEM_PROMPT },
    {
      role: 'user',
      content: `Use the conversation below to answer as David's Digital Twin.\n\n${history}`,
    },
  ];
}

function extractText(payload) {
  if (typeof payload?.output_text === 'string' && payload.output_text.trim()) {
    return payload.output_text.trim();
  }

  if (Array.isArray(payload?.output)) {
    const texts = [];
    for (const item of payload.output) {
      if (!Array.isArray(item?.content)) {
        continue;
      }
      for (const c of item.content) {
        if (typeof c?.text === 'string') {
          texts.push(c.text);
        }
      }
    }
    if (texts.length > 0) {
      return texts.join('\n').trim();
    }
  }

  return '';
}

async function createResponse({ model, input, apiKey }) {
  return fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      input,
      temperature: 0.4,
      max_output_tokens: 500,
    }),
    cache: 'no-store',
  });
}

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'Missing OPENAI_API_KEY in environment.' }, { status: 500 });
    }

    const body = await request.json();
    const input = toResponsesInput(body?.messages);

    const apiKey = process.env.OPENAI_API_KEY;
    const modelOrder = [REQUESTED_MODEL, ...FALLBACK_CANDIDATES];
    let response = null;
    let selectedModel = REQUESTED_MODEL;
    let lastErrorText = '';
    let lastStatus = 500;

    for (const candidate of modelOrder) {
      selectedModel = candidate;
      response = await createResponse({ model: candidate, input, apiKey });
      if (response.ok) {
        break;
      }

      lastStatus = response.status;
      const errText = await response.text();
      lastErrorText = errText;
      const isModelNotFound =
        errText.toLowerCase().includes('model not found') ||
        errText.toLowerCase().includes('model_not_found');

      if (!isModelNotFound) {
        return NextResponse.json(
          { error: 'Model request failed.', detail: errText.slice(0, 800) },
          { status: response.status },
        );
      }
    }

    if (!response || !response.ok) {
      return NextResponse.json(
        {
          error: `None of the configured models are available for this API key.`,
          detail: lastErrorText.slice(0, 800),
          attempted_models: modelOrder,
        },
        { status: lastStatus },
      );
    }

    const payload = await response.json();
    const answer = extractText(payload);

    if (!answer) {
      return NextResponse.json({ error: 'Model returned no text response.' }, { status: 502 });
    }

    return NextResponse.json({ answer, model: selectedModel });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Unexpected server error.',
        detail: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    );
  }
}
