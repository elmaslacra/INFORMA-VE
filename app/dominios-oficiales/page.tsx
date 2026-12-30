import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Dominios oficiales · Informa VE" };

export default function OfficialDomainsPage() {
  return (
    <main className="info-page">
      <Link href="/" className="info-back">← Volver al mapa</Link>
      <header className="info-header"><h1>Dominios oficiales</h1></header>
      <article className="info-card">
        <p>Usa las direcciones verificadas en esta lista. Un sitio ajeno a la lista carece de autorización de Informa VE. Para calificar una suplantación hay que examinar el caso.</p>
        <ul><li><a href="https://informa-ve.vercel.app/">informa-ve.vercel.app</a></li></ul>
      </article>
    </main>
  );
}
