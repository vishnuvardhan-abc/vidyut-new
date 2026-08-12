import { Link } from "react-router-dom";
import { Seo } from "@/components/site/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Not Found — Vidyut Industrial" noindex />
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <p className="eyebrow justify-center">Error 404</p>
          <h1 className="mt-4 text-7xl font-bold text-ink">Not Found</h1>
          <p className="mt-4 text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-8">
            <Link to="/" className="btn-primary">Return Home</Link>
          </div>
        </div>
      </div>
    </>
  );
}
