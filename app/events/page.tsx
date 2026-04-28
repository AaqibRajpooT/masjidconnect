import { Footer, Header } from "@/components/layout";
import { EventsView } from "@/components/events/events-view";
import { getPublishedEvents } from "@/lib/mosques/public";

export const metadata = {
  title: "Events | MosqueConnect",
  description: "Discover lectures, classes, community events, and programs at mosques near you.",
};

export default async function EventsPage() {
  const events = await getPublishedEvents(150);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 px-2">
            <h1 className="text-2xl xs:text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Events & Programs
            </h1>
            <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-muted-foreground">
              Discover lectures, classes, community gatherings, and special programs at mosques.
            </p>
          </div>
          <EventsView initialEvents={events} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

