import Home from "@/components/site/home-page";
import { sectionMetadata } from "@/lib/seo";

export const metadata = sectionMetadata("az", "home");

export default function Page() {
  return <Home locale="az" />;
}
