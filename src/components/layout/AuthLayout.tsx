import Image from "next/image";
import { Logo } from "./Logo";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="bracket-motif grid-pattern relative hidden flex-col justify-between overflow-hidden bg-navy-dark p-12 lg:flex">
        <div
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-teal/10 blur-[110px]"
          aria-hidden="true"
        />
        <Logo priority />
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold leading-tight text-heading">
            Ship your next
            <br />
            <span className="text-teal">idea faster.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted-light">
            Join thousands of developers downloading production-ready MERN, Next.js, React and Flutter projects.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3">
          <Image
            src="/avatars/aarav-mehta.svg"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full border-2 border-navy-dark"
          />
          <Image
            src="/avatars/sophia-lee.svg"
            alt=""
            width={32}
            height={32}
            className="-ml-4 h-8 w-8 rounded-full border-2 border-navy-dark"
          />
          <Image
            src="/avatars/kabir-singh.svg"
            alt=""
            width={32}
            height={32}
            className="-ml-4 h-8 w-8 rounded-full border-2 border-navy-dark"
          />
          <span className="text-xs text-muted-light">Trusted by 8,600+ developers</span>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-16 sm:px-6 lg:px-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="font-display text-2xl font-bold text-heading">{title}</h1>
          <p className="mt-2 text-sm text-muted-light">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
