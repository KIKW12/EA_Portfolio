// pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/EA.png" />
        <meta
          name="description"
          content="Enrique Ayala — data engineer at Satellites on Fire, co-founder of Neural Harvest, Computer Science at Tec de Monterrey."
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
