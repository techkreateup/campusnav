import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { ExplorePanel } from "@/features/search/explore-panel";

export const metadata = { title: "Explore · CampusNav" };

export default function ExplorePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6">
        <div className="mb-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[rgb(var(--primary))]">
            Explore
          </div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Browse everything on campus
          </h1>
          <p className="mt-1 text-sm text-[rgb(var(--muted-fg))]">
            Search rooms, buildings, laboratories, offices. Tap any card to
            navigate.
          </p>
        </div>
        <ExplorePanel />
      </main>
      <Footer />
    </div>
  );
}
