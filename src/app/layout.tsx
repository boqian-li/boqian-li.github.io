import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { aboutMe } from "@/data/aboutme";
import { customMetadata } from "@/data/title-description";

const linuxBiolinum = localFont({
  src: [
    {
      path: "../../public/fonts/subset/LinBiolinum_R.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/subset/LinBiolinum_RB.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/subset/LinBiolinum_RI.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-linux-biolinum",
  display: "swap",
});

const linuxBiolinumK = localFont({
  src: [
    {
      path: "../../public/fonts/subset/LinBiolinum_K.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-linux-biolinum-k",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://boqian-li.github.io"),
  alternates: { canonical: "/" },
  title: customMetadata.title || aboutMe.name,
  description: customMetadata.description || aboutMe.description,
  openGraph: {
    type: "website",
    url: "https://boqian-li.github.io/",
    siteName: aboutMe.name,
    title: customMetadata.title || aboutMe.name,
    description: customMetadata.description,
    images: [{ url: "/images/opt/profile.jpg", width: 720, height: 960, alt: aboutMe.name }],
  },
  twitter: {
    card: "summary",
    title: customMetadata.title || aboutMe.name,
    description: customMetadata.description,
    images: ["/images/opt/profile.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${linuxBiolinum.variable} ${linuxBiolinumK.variable} antialiased`}
      >
        <main className="">{children}</main>
        <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-[#FFFCF8]">
          <div className="flex flex-row mx-auto max-w-7xl px-6 py-12 md:flex md:items-start md:justify-between ">
            <div className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
              <p>
                © {new Date().getFullYear()} {aboutMe.name}.
              </p>
              {aboutMe.secretDescription && (
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-4">
                  {aboutMe.secretDescription}
                </p>
              )}
            </div>
            <div className="mb-4">
              <p className="text-sm text-neutral-500 dark:text-neutral-500 justify">
                Built with{" "}
                <a
                  href="https://github.com/tovacinni/research-website-template"
                  className="underline hover:text-neutral-800 dark:hover:text-neutral-300 transition-colors"
                >
                  research-website-template
                </a>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
