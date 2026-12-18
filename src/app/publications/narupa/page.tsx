import { PUBLICATION } from "@/data/site";
import WorkPage from "@/components/WorkPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PUBLICATION);

export default function NarupaPage() {
  return <WorkPage p={PUBLICATION} />;
}
