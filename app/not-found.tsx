import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-void bg-grid px-4 text-center">
      <p className="font-mono text-xs tracking-widest text-coral">[ERROR 404 // ROUTE_NOT_FOUND]</p>
      <h1 className="glitch glow-lime mt-3 font-pixel text-8xl text-lime" data-text="404">
        404
      </h1>
      <p className="mt-3 max-w-md font-mono text-sm text-dim">
        &gt; this page doesn&apos;t exist on SRISHTY.OS. the robot looked everywhere.
      </p>
      <Link
        href="/"
        className="mt-8 border border-lime bg-lime/10 px-6 py-3 font-mono text-xs font-bold tracking-widest text-lime transition hover:bg-lime hover:text-void"
      >
        [ RETURN TO HOME ]
      </Link>
    </main>
  );
}
