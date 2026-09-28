import './globals.css';

export const metadata = {
  title: 'BITS.COINS | Financial Multiverse',
  description: 'Spatial Intelligence Terminal',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  )
}
