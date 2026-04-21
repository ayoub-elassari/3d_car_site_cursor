import { notFound } from "next/navigation";
import Link from "next/link";
import { CarCanvas } from "@/components/car-canvas";
import { SiteHeader } from "@/components/site-header";
import { cars } from "@/lib/cars";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CarDetailsPage({ params }: Props) {
  const { id } = await params;
  const car = cars.find((entry) => entry.id === id);
  if (!car) notFound();

  return (
    <main>
      <SiteHeader />
      <section className="section-shell pt-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass h-[420px] overflow-hidden rounded-2xl">
            <CarCanvas color={car.color} controls />
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-cyan-300">{car.category}</p>
            <h1 className="mt-2 text-4xl font-semibold text-white">{car.name}</h1>
            <p className="mt-4 text-slate-300">{car.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-200">
              <p>Top speed: {car.topSpeed}</p>
              <p>Seats: {car.seats}</p>
              <p>Fuel: {car.fuel}</p>
              <p>Availability: {car.availability}</p>
            </div>
            <p className="mt-6 text-2xl font-semibold text-white">${car.pricePerDay}/day</p>
            <div className="mt-6 flex gap-3">
              <Link href={`/book?car=${car.id}`} className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 text-sm font-medium text-slate-950">
                Start Booking
              </Link>
              <Link href="/cars" className="rounded-full border border-white/25 px-6 py-2.5 text-sm text-white">
                Back to Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
