import Layout from "@/components/layout/layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "@/contexts/theme";
import { I18nProvider } from "@/contexts/i18n";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Vu Duong Phuoc | Full-Stack Developer</title>
        <meta
          name="description"
          content="Vu Duong Phuoc — Full-Stack Developer building responsive web applications with modern technologies."
        />
        <meta name="author" content="Vu Duong Phuoc" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fafafa" />
        <link rel="canonical" href="https://myselfbio.vercel.app/" />

        <meta property="og:title" content="Vu Duong Phuoc | Full-Stack Developer" />
        <meta
          property="og:description"
          content="Personal profile and selected web projects by Vu Duong Phuoc."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://myselfbio.vercel.app/" />
        <meta property="og:image" content="https://myselfbio.vercel.app/avatar.png" />
        <meta property="og:image:alt" content="Vu Duong Phuoc profile photo" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vu Duong Phuoc | Full-Stack Developer" />
        <meta
          name="twitter:description"
          content="Personal profile and selected web projects by Vu Duong Phuoc."
        />
        <meta name="twitter:image" content="https://myselfbio.vercel.app/avatar.png" />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <ThemeProvider>
        <I18nProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </I18nProvider>
      </ThemeProvider>
    </>
  );
}