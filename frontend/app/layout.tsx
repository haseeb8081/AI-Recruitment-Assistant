import "./globals.css";

export const metadata = {
  title: "AI Recruitment Assistant",
  description: "AI Powered Resume Screening System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}