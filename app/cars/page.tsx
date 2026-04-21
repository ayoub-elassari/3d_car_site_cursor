import Link from "next/link";
import { CarCanvas } from "@/components/car-canvas";
import { SiteHeader } from "@/components/site-header";
import { cars } from "@/lib/cars";

export default function CarsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section-shell pt-28">
        <h1 className="text-4xl font-semibold text-white">Explore Our Cars</h1>
        <p className="mt-3 text-slate-300">Choose from luxury, economy, and SUV categories.</p>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {cars.map((car) => (
            <article key={car.id} className="glass rounded-2xl p-4">
              <div className="h-52 overflow-hidden rounded-xl bg-slate-900/50">
                <CarCanvas color={car.color} />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h2 className="text-xl text-white">{car.name}</h2>
                <p className="text-cyan-300">${car.pricePerDay}/day</p>
              </div>
              <p className="mt-2 text-sm text-slate-300">{car.description}</p>
              <div className="mt-4 flex gap-3">
                <Link href={`/cars/${car.id}`} className="rounded-full border border-white/25 px-4 py-2 text-sm text-white">
                  View Details
                </Link>
                <Link href={`/book?car=${car.id}`} className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-sm font-medium text-slate-950">
                  Book
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
