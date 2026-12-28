import "@fontsource-variable/newsreader";
import "@fontsource-variable/geist";
import "./globals.css";
export const metadata = {
  title: "Alexander Alconcel | Aspiring Full-Stack Developer",
  description: "Portfolio of Alexander Alconcel, BSIT student and aspiring Full-Stack Developer from the Philippines.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
