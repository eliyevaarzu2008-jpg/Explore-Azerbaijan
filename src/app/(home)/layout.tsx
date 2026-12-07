import "../globals.css";

export { rootMetadata as metadata } from "@/lib/seo";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
