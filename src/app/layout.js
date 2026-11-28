import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Berkay Tikenoğlu | Computer Engineer · Full-Stack & DevOps",
  description: "Berkay Tikenoğlu'nun profesyonel portföyü. GOP Yoklama App ve ikonik projeler.",
};

// Site shell: every page (including 404) gets the same background, width, header and footer from here.
export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background overflow-x-hidden antialiased font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] animate-slow-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-600/5 rounded-full blur-[150px] animate-slow-pulse" style={{ animationDelay: "4s" }}></div>
        </div>
        <div className="relative z-10 min-h-screen w-full max-w-6xl mx-auto px-5 md:px-8 flex flex-col">
          <Header />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
