import './globals.css';

export const metadata = {
  title: 'AI Career Assistant - Modern SaaS',
  description: 'SaaS for career, study, and resume with beautiful UI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}

