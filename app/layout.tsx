export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body>
        <nav className="p-4 bg-black text-white flex gap-6">
          <a href="/dashboard">Dashboard</a>
          <a href="/students">Students</a>
          <a href="/schedule">Schedule</a>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  )
}