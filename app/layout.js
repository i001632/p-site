import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata = {
  title: 'David Foster | Chief Executive, Chairman and Director',
  description:
    'Portfolio of David Foster — experienced Chief Executive, Chairman and Director.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
