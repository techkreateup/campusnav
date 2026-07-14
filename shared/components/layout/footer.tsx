import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-[rgb(var(--muted-fg))] md:flex-row md:px-6">
        <div>© {new Date().getFullYear()} CampusNav — Digital Twin Navigation</div>
        <div className="flex gap-4">
          <Link href="/admin">Studio</Link>
          <Link href="/navigate">Navigate</Link>
          <a href="#" aria-label="Docs">Docs</a>
        </div>
      </div>
    </footer>
  );
}
