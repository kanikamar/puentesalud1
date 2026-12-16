import Link from "next/link";
import "./globals.css";

/** Fallback 404 for paths that never reach a locale (normally the middleware redirects first). */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-cream p-6 font-sans text-charcoal">
        <main className="max-w-lg text-center">
          <h1 className="text-4xl">Page not found · Página no encontrada</h1>
          <p className="mt-4">
            <Link href="/en">Go to the homepage</Link> · <Link href="/es" lang="es">Ir a la página de inicio</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
