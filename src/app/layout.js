import "./globals.css";

export const metadata = {
  title: "Berkay Tikenoğlu | Yazılım Mühendisi & Sistem Mimarı",
  description: "Berkay Tikenoğlu'nun profesyonel portföyü. GOP Yoklama App ve ikonik projeler.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background overflow-x-hidden antialiased font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-slow-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] animate-slow-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
