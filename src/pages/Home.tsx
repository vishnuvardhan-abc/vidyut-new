import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Wrench, Award, Users, Clock, Package, HeadphonesIcon } from "lucide-react";
import heroImg from "@/assets/hero-industrial.png";
import infraImg from "@/assets/infra-warehouse.png";
import { CATEGORIES, COMPANY, allProducts } from "@/lib/site-data";
import { Counter } from "@/components/site/Counter";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { Wallet } from "lucide-react";

import {
  Zap,
  HardHat,
  Building2,
  Cog,
  Factory,
  Building,
  Store,
  Warehouse,
} from "lucide-react";



const STATS = [
  { value: 30, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Products Manufactured" },
  { value: 1000, suffix: "+", label: "Satisfied Clients" },
  { value: 25, suffix: "+", label: "Cities Served" },
];

const WHY = [
  { icon: Users, title: "Experienced Team", body: "Three decades of specialised electrical engineering expertise on every order." },
  { icon: Award, title: "Quality Products", body: "Every unit tested against IS/IEC standards before it leaves the factory floor." },
  { icon: Wrench, title: "Customisation", body: "Made-to-order sizes and specifications for site-specific requirements." },
  { icon: Truck, title: "On-Time Delivery", body: "Ready inventory of fast-moving items and reliable pan-India despatch." },
  { icon: Package, title: "Large Inventory", body: "Deep stock across earthing, insulators, cables and hardware fittings." },
 
{
  icon: Wallet,
  title: "Reasonable Pricing",
  body: "Cost-effective electrical solutions without compromising on quality and reliability."
}
];

const INDUSTRIES = [
  "Power Plants", "Electrical Contractors", "Government Projects", "Construction",
  "Infrastructure", "Railways", "Industrial Plants", "Commercial Buildings",
];

export default function Home() {
  // const featured = allProducts().slice(0, 6);
  const featured = allProducts().filter((p) =>
  [
    "gi-earthing-strip",
    "copper-earthing-rod",
    "lt-control-cables",
    "3-core-ht-power-cables-3-5-sq-mm",
    "copper-flexible-cable",
    "high-tension-insulators",
    "disc-insulator",
    "power-electrical-insulators",
  ].includes(p.slug)
);
  return (
    <>
      <Seo
        title="Vidyut Industrial Corporation | Electrical Equipment Manufacturer in Hyderabad"
        description="Manufacturer of Earthing Equipments, Electrical Insulators, Cable Accessories, Electrical Cables, U Clamps and Overhead Line Equipments in Secunderabad since 1985."
        path="/"
        image={heroImg}
      />
      {/* <section className="relative min-h-[100svh] flex items-center overflow-hidden"> */}
       
       {/* <section className="relative h-screen overflow-hidden"> */}
       <section className="relative min-h-[85vh] md:h-screen overflow-hidden">
        <img
          src={heroImg}
          alt="Vidyut Industrial substation and transmission equipment at dusk"
          // className="absolute inset-0 h-full w-full object-cover object-top"
          // className="absolute inset-0 h-full w-full object-cover object-[center_50%]"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />

        {/* below code is to read text proper;ys
         */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" /> */}


        {/* <motion.img
  src={heroImg}
  alt="Vidyut Industrial substation and transmission equipment at dusk"
  className="absolute inset-0 h-full w-full object-cover object-[center_50%]"
  width={1920}
  height={1080}
  fetchPriority="high"
  decoding="async"
  initial={{
    scale: 1.18,
    opacity: 0,
  }}
  animate={{
    scale: 1,
    opacity: 1,
  }}
  transition={{
    duration: 2.2,
    ease: [0.22, 1, 0.36, 1],
  }}
/> */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" /> */}

        {/* <div className="container-x relative z-10 pt-24 pb-16"> */}
        {/* <div className="container-x relative z-10 pt-20 md:pt-24 pb-12 md:pb-16"> */}
        <div className="container-x px-5 md:px-8 relative z-10 pt-20 md:pt-36 md:pt-24 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl md:max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] md:px-4 md:py-1.5 md:text-xs rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/90 text-xs font-semibold tracking-widest uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Established 1996 · JEEDIMETLA
            </span>
            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              Trusted Electrical<br />
              <span className="text-primary">Transmission Solutions</span><br />
              Since 1996.
            </h1>
            <p className="mt-5 text-base md:text-lg font-medium text-white max-w-md md:max-w-2xl leading-relaxed">
              Delivering LT & HT overhead line materials, electrical cables, cable accessories, transmission products, and earthing systems across South India.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/categories" className="btn-primary">
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost-light">Contact Us</Link>
            </div>
          </motion.div>
        </div>

       
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
         

         <Reveal>
  <motion.div
    initial={{
      opacity: 0,
      y: 80,
      scale: 0.95,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
      scale: 1,
    }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant"
  >
    <motion.img
      src={infraImg}
      alt="Vidyut manufacturing warehouse"
      loading="lazy"
      className="h-full w-full object-cover"
      initial={{
        scale: 1.15,
      }}
      whileInView={{
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 2,
        ease: "easeOut",
      }}
    />

    {/* White Wipe Reveal */}
    <motion.div
      className="absolute inset-0 bg-white"
      initial={{ x: 0 }}
      whileInView={{ x: "100%" }}
      viewport={{ once: true }}
      transition={{
        duration: 1.3,
        ease: [0.22, 1, 0.36, 1],
      }}
    />

    {/* Floating Card */}
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        delay: 0.7,
        duration: 0.7,
      }}
      className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-xl p-5 border-l-4 border-primary shadow-xl"
    >
      <div className="font-display font-bold text-2xl text-ink">
        Three Decades of Trusted Supply
      </div>

      <div className="text-sm text-muted-foreground mt-1">
        Trusted by utilities & industry since 1996
      </div>
    </motion.div>
  </motion.div>
</Reveal>


        <Reveal delay={0.15}>
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9 }}
  >
    <span className="eyebrow">About Vidyut Industrial</span>

    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.7 }}
      className="mt-3 text-4xl md:text-5xl font-bold leading-tight"
    >
      Engineered for reliability.
      <br />
      <span className="text-primary">
        Built for the long haul.
      </span>
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.7 }}
      className="mt-6 text-lg text-ink-soft leading-relaxed"
    >
      Founded in 1985 in Secunderabad, Vidyut Industrial Corporation is a trusted trader and distributor of high-quality electrical products, including electrical insulators, cable jointing kits, cement poles, MS poles, Finecab cables, Polycab cables, and earthing pipes, serving industrial and commercial customers with reliable solutions.
    </motion.p>

    <motion.p
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6, duration: 0.7 }}
      className="mt-4 text-ink-soft leading-relaxed"
    >
      Under the leadership of Mr. {COMPANY.director}, the company has earned its reputation
      through consistent quality, dependable delivery and unwavering focus on customer satisfaction.
    </motion.p>

    <div className="mt-8 grid grid-cols-3 gap-4">
      {[
        { icon: ShieldCheck, label: "ISO Standards" },
        { icon: Clock, label: "40+ Years" },
        { icon: Award, label: "IS/IEC Certified" },
      ].map((b, index) => (
        <motion.div
          key={b.label}
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.8 + index * 0.15,
            duration: 0.5,
          }}
          whileHover={{
            y: -6,
            scale: 1.03,
          }}
          className="rounded-lg border border-border p-4 text-center bg-white shadow-sm"
        >
          <b.icon className="h-6 w-6 text-primary mx-auto" />

          <div className="mt-2 text-xs font-semibold text-ink">
            {b.label}
          </div>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        delay: 1.3,
        duration: 0.5,
      }}
      className="mt-8"
    >
      <Link to="/about" className="btn-outline">
        Read Our Story
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  </motion.div>
</Reveal>
        </div>
      </section>


      

      {/* <section className="section-y bg-surface">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Why Choose Vidyut</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">Six commitments we make on every order.</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="group relative h-full rounded-xl bg-white p-8 border border-border card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{w.title}</h3>
                  <p className="mt-3 text-sm text-ink-soft leading-relaxed">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section-y bg-surface">
  <div className="container-x">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      <span className="eyebrow">Why Choose Vidyut</span>

      <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
        Six commitments we make on every order.
      </h2>
    </motion.div>

    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {WHY.map((w, i) => (
        <motion.div
          key={w.title}
          initial={{
            opacity: 0,
            y: 60,
            scale: 0.85,
            rotateX: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: i * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -12,
            scale: 1.03,
            transition: {
              duration: 0.3,
            },
          }}
          className="group relative overflow-hidden rounded-xl bg-white p-8 border border-border shadow-sm hover:shadow-2xl"
        >
          {/* Background Glow */}
          <motion.div
            className="absolute inset-0 bg-primary/5"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Icon */}
          <motion.div
            whileHover={{
              rotate: 360,
              scale: 1.15,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
          >
            <w.icon className="h-7 w-7" />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              delay: 0.25 + i * 0.12,
            }}
            className="relative mt-6 text-xl font-bold"
          >
            {w.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              delay: 0.35 + i * 0.12,
            }}
            className="relative mt-3 text-sm text-ink-soft leading-relaxed"
          >
            {w.body}
          </motion.p>

          {/* Bottom Accent Line */}
          <motion.div
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-0 left-0 h-1 bg-primary"
          />
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* home categories card */}

      {/* <section className="section-y bg-white">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">Product Categories</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">A complete range for every installation.</h2>
            </div>
            <Link to="/categories" className="text-sm font-semibold text-primary flex items-center gap-2 hover:gap-3 transition-all">
              View all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.slice(0, 6).map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.05}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group block relative aspect-[4/5] overflow-hidden rounded-xl bg-ink"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 h-full w-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <div className="text-[10px] sm:text-xs font-semibold text-primary tracking-widest uppercase">{cat.products.length} Products</div>
                    <h3 className="mt-2 text-base sm:text-2xl font-bold text-white leading-tight">{cat.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-white/70 line-clamp-2 hidden sm:block">{cat.short}</p>
                    <span className="mt-3 sm:mt-4 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-white group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section-y bg-white overflow-hidden">
  <div className="container-x">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-wrap items-end justify-between gap-4"
    >
      <div className="max-w-2xl">
        <span className="eyebrow">
          Product Categories
        </span>

        <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
          A complete range for every installation.
        </h2>
      </div>

      <Link
        to="/categories"
        className="text-sm font-semibold text-primary flex items-center gap-2"
      >
        View all Categories
        <ArrowRight className="h-4 w-4"/>
      </Link>

    </motion.div>

    <div className="mt-14 grid gap-6 grid-cols-2 lg:grid-cols-3">

      {CATEGORIES.slice(0,6).map((cat,i)=>(

        <motion.div
          key={cat.slug}
          initial={{
            opacity:0,
            y:30
          }}
          whileInView={{
            opacity:1,
            y:0
          }}
          viewport={{once:true}}
          transition={{
            duration:.7,
            delay:i*.12
          }}
        >

          <Link
            to={`/categories/${cat.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500"
          >

            <motion.img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              decoding="async"
              initial={{
                scale:1.12
              }}
              whileInView={{
                scale:1
              }}
              whileHover={{
                scale:1.08
              }}
              transition={{
                duration:1
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent group-hover:from-black/95 transition-all duration-500"/>

            <motion.div
              initial={{width:0}}
              whileHover={{width:"100%"}}
              transition={{duration:.4}}
              className="absolute top-0 left-0 h-1 bg-primary"
            />

            <motion.div
              whileHover={{
                y:-8
              }}
              transition={{
                duration:.35
              }}
              className="absolute bottom-0 left-0 right-0 p-6"
            >

              <div className="text-xs tracking-[.25em] uppercase text-primary font-bold">
                {cat.products.length} Products
              </div>

              <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
                {cat.name}
              </h3>

              <p className="mt-3 text-sm text-white/75 line-clamp-2 hidden sm:block">
                {cat.short}
              </p>

              <div className="mt-5 flex items-center gap-2 text-white font-semibold">

                Explore

                <motion.div
                  whileHover={{
                    x:5
                  }}
                >
                  <ArrowRight className="h-4 w-4"/>
                </motion.div>

              </div>

            </motion.div>

          </Link>

        </motion.div>

      ))}

    </div>

  </div>
</section>


  {/* products  */}


      {/* <section className="section-y bg-surface">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Featured Products</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">Popular this quarter.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  to={`/products/${p.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden border border-border card-hover h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" decoding="async" />
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="text-[10px] sm:text-xs font-semibold text-primary tracking-widest uppercase line-clamp-1">{p.category.replace(/-/g, " ")}</div>
                    <h3 className="mt-2 text-sm sm:text-lg font-bold text-ink line-clamp-2">{p.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-ink-soft line-clamp-2 hidden sm:block">{p.shortDescription}</p>
                    <div className="mt-3 sm:mt-5 flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-ink truncate">{p.price}</span>
                      <span className="text-[10px] sm:text-xs font-semibold text-primary group-hover:underline shrink-0">Enquiry →</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}


      {/* home page new industries serve */}

         {/* INDUSTRIES */}
<section className="py-24 md:py-32 bg-white overflow-hidden">
  <div className="container-x">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      <div className="flex items-center gap-3">
        <div className="h-[2px] w-10 bg-primary" />
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          Industries We Serve
        </span>
      </div>

      <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-ink">
        Powering sectors that
        <br />
        build India.
      </h2>
    </motion.div>

    {/* Cards */}
    <div className="mt-16 grid gap-5 grid-cols-2 lg:grid-cols-4">

      {INDUSTRIES.map((ind, i) => (

        <motion.div
          key={ind}
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
          }}
          whileHover={{
            y: -6,
          }}
          className="group cursor-pointer"
        >

          <div className="rounded-3xl border border-border bg-white p-7 transition-all duration-300 group-hover:bg-[#111111] group-hover:border-[#111111] group-hover:shadow-2xl">

            {/* Icon */}
            <motion.div
              whileHover={{
                scale: 1.12,
                rotate: 6,
              }}
              transition={{
                duration: 0.25,
              }}
              className="text-primary group-hover:text-white"
            >

              {i === 0 && (
                <Zap className="h-8 w-8" />
              )}

              {i === 1 && (
                <HardHat className="h-8 w-8" />
              )}

              {i === 2 && (
                <Building2 className="h-8 w-8" />
              )}

              {i === 3 && (
                <Cog className="h-8 w-8" />
              )}

              {i === 4 && (
                <Factory className="h-8 w-8" />
              )}

              {i === 5 && (
                <Building className="h-8 w-8" />
              )}

              {i === 6 && (
                <Store className="h-8 w-8" />
              )}

              {i === 7 && (
                <Warehouse className="h-8 w-8" />
              )}

            </motion.div>

            {/* Text */}
            <h3 className="mt-8 text-base font-semibold text-ink group-hover:text-white transition-colors duration-300">
              {ind}
            </h3>

          </div>

        </motion.div>

      ))}

    </div>

  </div>
</section>

      {/* new product home transition one */}


      <section className="section-y bg-surface overflow-hidden">
  <div className="container-x">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      <span className="eyebrow">
        Featured Products
      </span>

      <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
        Popular this quarter.
      </h2>
    </motion.div>

    {/* Products */}
    <div className="mt-12 grid gap-6 grid-cols-2 lg:grid-cols-3">

      {featured.map((p, i) => (

        <motion.div
          key={p.slug}
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.96
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: i * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <Link
            to={`/products/${p.slug}`}
            className="group relative block overflow-hidden rounded-2xl bg-white border border-border shadow-sm hover:shadow-2xl transition-all duration-500 h-full"
          >

            {/* Hover Top Line */}
            <motion.div
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.4 }}
              className="absolute top-0 left-0 h-1 bg-primary z-20"
            />

            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden bg-muted">

              <motion.img
                src={p.image}
                alt={p.name}
                loading="lazy"
                decoding="async"
                initial={{
                  scale: 1.08
                }}
                whileInView={{
                  scale: 1
                }}
                whileHover={{
                  scale: 1.08
                }}
                transition={{
                  duration: 0.8
                }}
                className="h-full w-full object-cover"
              />

            </div>

            {/* Content */}
            <div className="p-5">

              <div className="text-[11px] uppercase tracking-[.25em] text-primary font-bold line-clamp-1">
                {p.category.replace(/-/g, " ")}
              </div>

              <h3 className="mt-3 text-base md:text-lg font-bold text-ink line-clamp-2">
                {p.name}
              </h3>

              <p className="mt-3 text-sm text-ink-soft line-clamp-2 hidden sm:block">
                {p.shortDescription}
              </p>

              <div className="mt-5 flex items-center justify-between">

                <span className="font-semibold text-ink">
                  {p.price}
                </span>

                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2 text-primary font-semibold text-sm"
                >
                  Enquiry
                  <ArrowRight className="h-4 w-4" />
                </motion.div>

              </div>

            </div>

          </Link>

        </motion.div>

      ))}

    </div>

  </div>
</section>

{/* home industries we are */}

      {/* <section className="section-y bg-ink text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Industries We Serve</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white leading-tight">Powering sectors that build India.</h2>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind} delay={i * 0.03}>
                <div className="group flex items-center gap-3 p-5 border border-white/10 rounded-lg hover:border-primary hover:bg-primary/10 transition-all">
                  <div className="h-2 w-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                  <span className="font-medium text-white/90">{ind}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

   
     {/*  new home page last get in touch  */}


      {/* <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-primary via-[#a80303] to-[#600000]">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="container-x relative text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Need electrical solutions?<br />
            <span className="text-white/80">Talk to our experts today.</span>
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            From a single earthing strip to a full substation package — we're ready to quote, ship and support.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/enquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-md font-semibold hover:bg-ink hover:text-white transition-colors shadow-2xl">
              Send Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="btn-ghost-light">
              Call {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </section> */}


      <section className="py-24 bg-white overflow-hidden">
  <div className="container-x">

    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative overflow-hidden rounded-[30px] bg-[#111111] max-w-6xl mx-auto"
    >

      {/* Red Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/35" />

      {/* Glow */}
      <motion.div
        animate={{
          x: ["-20%", "120%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 h-full w-72 bg-white/5 blur-3xl"
      />

      <div className="relative grid lg:grid-cols-2 items-center gap-10 px-8 md:px-12 py-12 md:py-14">

        {/* Left */}

        <div>

          <div className="flex items-center gap-3">

            <div className="h-[2px] w-10 bg-primary"></div>

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              GET IN TOUCH
            </span>

          </div>

          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: .2,
              duration: .7,
            }}
            className="mt-6 text-3xl md:text-6xl font-bold text-white leading-tight"
          >
            Need reliable
            <br />
            electrical products?
          </motion.h2>

          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: .4,
              duration: .7,
            }}
            className="mt-5 text-base text-white/70 max-w-lg leading-7"
          >
            Talk to our experts today. From specification sheets to
            bulk orders, our experienced team is ready to help you
            build with confidence.
          </motion.p>

        </div>

        {/* Right */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            delay: .4,
            duration: .8,
          }}
          className="flex flex-wrap lg:justify-end gap-4"
        >

          <motion.div
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: .96,
            }}
          >

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-semibold text-white shadow-xl transition-all hover:bg-red-700"
            >
              Contact Us
              <ArrowRight className="h-5 w-5"/>
            </Link>

          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: .96,
            }}
          >

            <Link
              to="/categories"
              className="inline-flex items-center rounded-xl border border-white/20 px-7 py-4 font-semibold text-white backdrop-blur transition-all hover:border-white hover:bg-white/10"
            >
              Browse Products
            </Link>

          </motion.div>

        </motion.div>

      </div>

    </motion.div>

  </div>
</section>
    </>
  );
}
