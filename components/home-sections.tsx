"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gauge, Users, Fuel, ArrowRight, CalendarClock } from "lucide-react";
import { CarCanvas } from "@/components/car-canvas";
import { cars, stats, testimonials } from "@/lib/cars";

export function HeroSection() {
  return (
    <section className="section-shell grid min-h-[90vh] items-center gap-10 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs tracking-[0.25em] text-cyan-200">
          FUTURISTIC MOBILITY
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
          Drive Your Dream Car
        </h1>
        <p className="mt-5 max-w-xl text-slate-300">
          Discover a curated fleet of luxury, economy, and SUV rentals with immersive previews and a seamless booking
          experience.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/cars" className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 font-medium text-slate-950">
            Browse Cars
          </Link>
          <Link href="/book" className="rounded-full border border-white/30 px-6 py-3 font-medium text-white">
            Book Now
          </Link>
        </div>
      </motion.div>
      <div className="glass h-[380px] overflow-hidden rounded-3xl">
        <CarCanvas />
      </div>
    </section>
  );
}

export function CarShowcaseSection() {
  return (
    <section className="section-shell">
      <h2 className="text-3xl font-semibold text-white">Featured Fleet</h2>
      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cars.map((car, index) => (
          <motion.article
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass rounded-2xl p-4"
          >
            <div className="h-40 overflow-hidden rounded-xl bg-slate-900/60">
              <CarCanvas color={car.color} />
            </div>
            <h3 className="mt-4 text-xl font-medium text-white">{car.name}</h3>
            <p className="text-cyan-300">${car.pricePerDay}/day</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1"><Gauge size={14} /> {car.topSpeed}</span>
              <span className="inline-flex items-center gap-1"><Users size={14} /> {car.seats}</span>
              <span className="inline-flex items-center gap-1"><Fuel size={14} /> {car.fuel}</span>
            </div>
            <Link href={`/cars/${car.id}`} className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-300">
              Details <ArrowRight size={15} />
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold text-white">A Story Built Around Precision</h2>
          <p className="mt-4 text-slate-300">
            We combine concierge-grade service with a world-class fleet, delivering rentals tailored for business,
            celebration, and adventure.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <motion.div key={stat.label} whileHover={{ scale: 1.03 }} className="glass rounded-2xl p-4 text-center">
              <p className="text-3xl font-semibold text-cyan-300">{stat.value}+</p>
              <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="section-shell">
      <h2 className="text-3xl font-semibold text-white">Client Testimonials</h2>
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <motion.blockquote key={item.name} whileHover={{ y: -4 }} className="glass rounded-2xl p-5">
            <p className="text-slate-200">&ldquo;{item.text}&rdquo;</p>
            <footer className="mt-4 text-sm text-cyan-200">
              {item.name} <span className="text-slate-400">- {item.role}</span>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="section-shell pb-20">
      <div className="grid gap-5 md:grid-cols-2">
        <form className="glass rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white">Contact Concierge</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Name" />
            <input className="w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Email" type="email" />
            <textarea className="h-28 w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Message" />
          </div>
          <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-medium text-slate-950">
            Send Request <CalendarClock size={15} />
          </button>
        </form>
        <div className="glass rounded-2xl p-2">
          <iframe
            title="Map"
            className="h-full min-h-72 w-full rounded-xl"
            src="https://maps.google.com/maps?q=Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
