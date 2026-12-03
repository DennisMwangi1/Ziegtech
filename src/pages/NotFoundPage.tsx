import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/shared";

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found-Ziegtech Automations"
        description="This page doesn't exist."
      />
      <PageHero
        photo="night-roof"
        eyebrow="404"
        title="Not found"
        lead="This page doesn't exist or has moved."
      />
      <div className="flex flex-wrap justify-center gap-2 pt-12">
        <Button asChild size="pill">
          <Link to="/">Go to the home page</Link>
        </Button>
        <Button asChild variant="outline" size="pill" className="border-field">
          <Link to="/quote">Request a quote</Link>
        </Button>
      </div>
    </>
  );
}
