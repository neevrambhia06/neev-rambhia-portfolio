import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { FoundationLine } from "@/components/ui/FoundationLine";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FoundationLine />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
