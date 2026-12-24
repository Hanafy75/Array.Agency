import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing/LandingPage";
import { getContent } from "@/content";
import { buildLandingHead } from "@/lib/seo";

const content = getContent("ar");

export const Route = createFileRoute("/ar")({
  head: () => buildLandingHead(content),
  component: ArabicPage,
});

function ArabicPage() {
  return <LandingPage locale="ar" />;
}
