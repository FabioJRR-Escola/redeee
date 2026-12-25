import "./globals.css";
export const metadata = { title: process.env.NEXT_PUBLIC_APP_NAME ?? "Rede" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
