import Head from "next/head";
import Link from "next/link";

export default function About() {
  return (
    <div className="container">
      <Head>
        <title>Про додаток</title>
      </Head>
      <h1>Про додаток</h1>
      <p>
        «Менеджер нотаток» – навчальний додаток на Next.js, розгорнутий на
        платформі Render.
      </p>
      <Link className="link" href="/">
        ← До нотаток
      </Link>
    </div>
  );
}
