import Image from "next/image";

export function PageHero({
  image,
  kicker,
  title,
  subtitle,
}: {
  image: string;
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative h-[320px] overflow-hidden sm:h-[380px]">
      <Image src={image} alt="" fill className="object-cover" sizes="100vw" priority />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-12 lg:px-6">
        <p className="text-xs uppercase tracking-[0.24em] text-gold">{kicker}</p>
        <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-cream/80">{subtitle}</p>
      </div>
    </section>
  );
}
