import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { CommandMenu } from "~/components/command-menu";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { TooltipProvider } from "~/components/ui/tooltip";
import { PostsProvider } from "~/contexts/posts-context";

import "~/styles/globals.css";

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
};

export const generateMetadata = (): Metadata => ({
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "tdkn.dev",
  },
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [{ url: "/favicon.ico" }, { type: "image/svg+xml", url: "/icon.svg" }],
  },
  manifest: "/site.webmanifest",
  metadataBase: new URL(
    process.env.NODE_ENV === "production"
      ? "https://tdkn.dev"
      : (process.env.PORTLESS_URL ?? "http://localhost:3000"),
  ),
  openGraph: {
    description: "Shun Tedokon's Personal Website",
    images: "/twitter-large-card.png",
    locale: "ja_jp",
    siteName: "tdkn.dev",
    title: "tdkn.dev",
    type: "website",
    url: "https://tdkn.dev",
  },
  title: "tdkn.dev",
  twitter: {
    card: "summary_large_image",
    creator: "@tdkn_",
    images: "/twitter-large-card.png",
    site: "@tdkn_",
  },
});

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="ja">
    <body>
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');`}
      </Script>

      <noscript>
        {/* oxlint-disable-next-line react/iframe-missing-sandbox -- Google Tag Manager requires this fallback iframe to run without sandbox restrictions. */}
        <iframe
          height="0"
          src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
          width="0"
        />
      </noscript>

      <TooltipProvider>
        <PostsProvider>
          <div className="container mx-auto max-w-3xl px-4">
            <Header />
            {children}
            <Footer />
          </div>
          <CommandMenu />
        </PostsProvider>
      </TooltipProvider>
    </body>
  </html>
);

export default RootLayout;
