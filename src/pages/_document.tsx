import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="vi" data-theme="light" suppressHydrationWarning>
      <Head>
        <script
          dangerouslySetInnerHTML={{
            __html: `var initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
              try {
                var savedTheme = localStorage.getItem("my-bio.theme");
                if (savedTheme === "light" || savedTheme === "dark") initialTheme = savedTheme;
              } catch (_) {}
              document.documentElement.dataset.theme = initialTheme;`,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
