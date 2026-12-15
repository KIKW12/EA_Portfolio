// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Newsreader } from 'next/font/google';
import '../styles/globals.css';

const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Enrique Ayala</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className={serif.variable}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
