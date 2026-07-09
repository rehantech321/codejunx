import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bracket-motif grid-pattern relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 text-center">
      <span className="font-display text-8xl font-extrabold text-teal/20">404</span>
      <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-sm text-sm text-muted-light">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <LinkButton href="/" className="mt-8">
        Back to Home
      </LinkButton>
    </div>
  );
}
