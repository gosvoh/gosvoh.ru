import { preview } from "@/lib/preview";

// Keep existing shared links to the pre-migration image working.
export const dynamic = "force-static";
export function GET() {
  return preview();
}
