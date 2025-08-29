import SiteHeader from "@/components/ui/site-header";
import "./globals.css";
import ThemeProvider from "@/components/providers/theme-provider";

export const metadata = {
  title: {
    template: "%s | Repetition med WU12",
    default: "Repetition med WU12"
  },
  description: "En gennemgang af 1½ års undervisning på 2 timer (eller lidt mere)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <ThemeProvider>
        <SiteHeader />
        {children}
      </ThemeProvider>
    </html>
  );
}
