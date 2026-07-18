import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { ExplorePanel } from "@/features/search/explore-panel";

export const metadata = { title: "Explore · CampusNav" };

export default function ExplorePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6">
        <div className="mb-10 text-center md:text-left">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--primary))]">
            Explore
          </div>
          <h1 className="h-display mt-2 text-3xl font-semibold md:text-4xl">
            Browse everything <span className="gradient-text">on campus</span>
          </h1>
          <p className="mt-2 text-sm text-[rgb(var(--muted-fg))] md:text-base">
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
