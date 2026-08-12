import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

type Crumb = { label: string; to?: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
  bgImage,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  bgImage?: string;
}) {
  return (
    <section
      className="relative w-full overflow-hidden text-white
                 min-h-[320px] sm:min-h-[380px] md:min-h-[460px] lg:min-h-[520px]
                 pt-28 pb-14 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20
                 flex items-end"
    >
      {bgImage ? (
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          loading="eager"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-[#1a1a1a] to-[#2a0505]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />

      <div className="container-x relative w-full">
        <nav className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] sm:text-xs text-white/70 mb-4 sm:mb-6">
          <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors">
            <Home className="h-3.5 w-3.5" /> Home
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5 min-w-0">
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              {c.to ? (
                <Link to={c.to} className="hover:text-white transition-colors truncate">{c.label}</Link>
              ) : (
                <span className="text-white truncate">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <span className="inline-block text-[0.65rem] sm:text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-primary mb-3 sm:mb-4">
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
