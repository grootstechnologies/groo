"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import {
  TRAINERS,
  TRAINER_CATEGORIES,
  type Trainer,
  type TrainerCategory,
} from "@/data/trainers";
import TiltCard from "@/components/smoothui/tilt-card";
import MagneticButton from "@/components/smoothui/magnetic-button";

const HERO_STATS = [
  { label: "Lead Trainers", value: "6+", icon: Users },
  { label: "Professionals Mentored", value: "15,000+", icon: GraduationCap },
  { label: "Avg. Program Rating", value: "4.8/5", icon: Award },
  { label: "Domain Experience", value: "10+ Yrs", icon: Briefcase },
];

function TrainerCard({ trainer }: { trainer: Trainer }) {
  const [expanded, setExpanded] = useState(false);
  const visibleExpertise = expanded
    ? trainer.expertise
    : trainer.expertise.slice(0, 5);
  const hasMoreExpertise = trainer.expertise.length > 5;

  return (
    <TiltCard
      maxTilt={4}
      scale={1.01}
      glare={false}
      className="h-full rounded-3xl"
    >
      <article className="h-full bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#0878E8]/30 transition-all duration-300 flex flex-col overflow-hidden group">
        {/* Top portrait + identity header */}
        <div className="p-6 sm:p-7 pb-5 flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-slate-100 bg-gradient-to-br from-slate-50/80 via-white to-[#0878E8]/[0.03]">
          <div className="relative h-28 w-28 sm:h-24 sm:w-24 shrink-0 rounded-2xl overflow-hidden ring-2 ring-[#0878E8]/20 group-hover:ring-[#32D583]/60 transition-all shadow-md">
            <Image
              src={trainer.image}
              alt={`${trainer.name} — ${trainer.role}`}
              fill
              sizes="(max-width: 640px) 112px, 96px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="text-center sm:text-left min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="inline-flex items-center rounded-full bg-[#0878E8]/10 text-[#0878E8] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                {trainer.category}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#32D583]/15 text-[#065F46] px-2.5 py-0.5 text-[11px] font-bold">
                {trainer.experience}
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-[#071D3A] tracking-tight leading-snug">
              {trainer.name}
            </h2>
            <p className="text-sm font-semibold text-[#0878E8] mt-0.5">
              {trainer.role}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {trainer.organization}
            </p>
          </div>
        </div>

        {/* Body: highlight stat + bio + expertise */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
          <div>
            {trainer.highlightStat && (
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-1.5 text-xs font-semibold text-[#071D3A]">
                <Sparkles className="h-3.5 w-3.5 text-[#32D583] shrink-0" />
                <span>{trainer.highlightStat}</span>
              </div>
            )}

            <p className="text-sm text-slate-600 leading-relaxed">
              {trainer.bio}
            </p>

            {/* Areas of Expertise */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Areas of Expertise
              </h3>
              <ul className="grid grid-cols-1 gap-1.5">
                {visibleExpertise.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#32D583] shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>

              {hasMoreExpertise && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0878E8] hover:text-[#071D3A] transition-colors cursor-pointer"
                >
                  {expanded ? (
                    <>
                      Show less <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      +{trainer.expertise.length - 5} more skills{" "}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Courses Taught links */}
          {trainer.coursesTaught.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Related Programs
              </p>
              <div className="flex flex-wrap gap-2">
                {trainer.coursesTaught.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}/`}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-[#0878E8] text-slate-700 hover:text-white px-2.5 py-1 text-xs font-medium transition-colors"
                  >
                    <span>{course.label}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

export function TrainersDirectory() {
  const [selectedCategory, setSelectedCategory] =
    useState<TrainerCategory>("All");

  const filteredTrainers =
    selectedCategory === "All"
      ? TRAINERS
      : TRAINERS.filter((t) => t.category === selectedCategory);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-[#03101F] text-white py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(8,120,232,0.22),transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(50,213,131,0.12),transparent_70%)] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7FE5F2] backdrop-blur">
            <GraduationCap className="h-3.5 w-3.5 text-[#32D583]" />
            Industry Practitioners & Mentors
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Learn from Trainers Who&apos;ve Built{" "}
            <span className="bg-gradient-to-r from-[#32D583] to-[#00B8E6] bg-clip-text text-transparent">
              Real-World Systems
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Our faculty comprises DevOps architects, AI leads, QA automation
            specialists, business analytics founders, and ex-TCS interview
            mentors who bring live production experience into every session.
          </p>

          {/* Aggregate proof points */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {HERO_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-4 sm:p-5 text-center"
                >
                  <Icon className="h-5 w-5 text-[#32D583] mx-auto mb-2" />
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter + Trainers Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter pills */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-12"
            role="tablist"
            aria-label="Filter trainers by domain"
          >
            {TRAINER_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#071D3A] text-white shadow-md shadow-[#071D3A]/20"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#0878E8]/40 hover:text-[#071D3A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {filteredTrainers.map((trainer) => (
              <TrainerCard key={trainer.slug} trainer={trainer} />
            ))}
          </div>

          {/* Bottom Dual CTA */}
          <div className="mt-14 sm:mt-16 rounded-3xl bg-gradient-to-br from-[#071D3A] to-[#0B2D59] text-white p-8 sm:p-12 text-center shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Not sure which mentor or program fits your background?
            </h2>
            <p className="mt-3 text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
              Book a free 1-on-1 career audit with our team, or apply if you are
              an experienced practitioner looking to teach with Greenroots.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton asChild strength={12}>
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#32D583] to-[#00B8E6] text-white font-bold text-sm sm:text-base hover:opacity-95 transition-all shadow-lg shadow-[#32D583]/25 inline-flex items-center justify-center gap-2"
                >
                  Book a Free Career Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <Link
                href="/become-a-trainer/"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base transition-all inline-flex items-center justify-center"
              >
                Apply to Become a Trainer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

