import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="bg-black font-sans text-white">
        {children}
      </body>
    </html>
  );
}
