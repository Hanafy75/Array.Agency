import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing/LandingPage";
import { getContent } from "@/content";
import { buildLandingHead } from "@/lib/seo";

const content = getContent("en");

export const Route = createFileRoute("/")({
  head: () => buildLandingHead(content),
  component: IndexPage,
});

function IndexPage() {
  return <LandingPage locale="en" />;
}
