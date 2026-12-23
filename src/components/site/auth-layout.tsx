import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { r2Asset } from "@/lib/assets";

const editorialPortrait = r2Asset("website-assets/1787214308920-editorial-portrait.jpg");

const ease = [0.22, 1, 0.36, 1] as const;

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-[88rem] lg:h-[calc(100svh-152px)] lg:min-h-[620px] lg:grid-cols-2">
        {/* Editorial image side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease }}
          className="relative hidden h-full overflow-hidden lg:block"
        >
          <img
            src={editorialPortrait}
            alt="Model wearing Dhanalaxmi 925 pure silver jewellery"
            className="absolute inset-0 size-full object-cover"
            width={960}
            height={1280}
          />
          <div className="absolute inset-0 bg-linear-to-t from-maroon-deep/90 via-maroon-deep/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-silver">Dhanalaxmi Jewellers</p>
              <p className="mt-3 max-w-sm font-display text-3xl leading-tight">
                Pure 925 silver, certified for life.
              </p>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed opacity-70">
                Every piece is BIS hallmarked, carefully hand-polished, and delivered in a nice gift box.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Form side */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-warm-white px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
          {/* Subtle silver halo decoration */}
          <div className="silver-halo pointer-events-none absolute -right-40 top-20 size-[28rem] opacity-40" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="relative mx-auto w-full max-w-md"
          >
            <Link to="/" className="mb-6 inline-flex flex-col leading-none">
              <span className="font-display text-xl tracking-[0.02em]">Dhanalaxmi</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.42em] text-muted-foreground">
                Jewellers · 925
              </span>
            </Link>

            <div className="space-y-1.5">
              <h1 className="text-3xl leading-tight sm:text-4xl">{title}</h1>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{subtitle}</p>
            </div>

            <div className="mt-6">{children}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
