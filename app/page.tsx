import TrainWithDan from "@/components/TrainWithDan";
import UpcomingDanEvents from "@/components/UpcomingDanEvents";
import EventMap from "@/components/EventMap";

// Re-check event dates hourly so the hero, cards and map roll over to the
// next event on their own after each one ends (no redeploy needed).
export const revalidate = 3600;

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      <TrainWithDan />
      <UpcomingDanEvents />
      <EventMap />
    </main>
  );
}