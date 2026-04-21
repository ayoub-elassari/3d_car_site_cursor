import { BookingFlow } from "@/components/booking-flow";
import { SiteHeader } from "@/components/site-header";

type Props = {
  searchParams: Promise<{ car?: string }>;
};

export default async function BookPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <main>
      <SiteHeader />
      <section className="section-shell pt-28">
        <h1 className="text-4xl font-semibold text-white">Complete Your Booking</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Follow the step-based flow to choose your vehicle, pick dates, and enter traveler details.
        </p>
        <div className="mt-8">
          <BookingFlow preselectedCar={params.car} />
        </div>
      </section>
    </main>
  );
}
