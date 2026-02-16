import { useContext } from "react";
import AppContext from "../../context/appContext";
import heroImg from "../../assets/hero.png";


export default function Hero() {
  const { t } = useContext(AppContext);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 grid lg:grid-cols-2 gap-10 lg:gap-42 items-center">
     
      <div>
            <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-[2px] bg-[#4338CA]"></div>
          <span className="text-[#4338CA] text-sm font-medium">
            Filiz Yiğit
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          {t.hero.title1} <br /> {t.hero.title2}
        </h1>

        <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-xl leading-7">
          {t.hero.desc}
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <a
            href="#contact"
            className="h-10 px-5 inline-flex items-center rounded-lg border border-gray-200 dark:border-zinc-700 text-sm hover:bg-[#4338CA] dark:hover:bg-zinc-800"
          >
            {t.hero.ctaHire}
          </a>

          <a
            className="h-10 px-5 inline-flex items-center rounded-lg border border-gray-200 dark:border-zinc-700 text-sm hover:bg-[#4338CA] dark:hover:bg-zinc-800"
            href="https://github.com/"
            target="_blank"
          >
            Github
          </a>

          <a
            className="h-10 px-5 inline-flex items-center rounded-lg border border-gray-200 dark:border-zinc-700 text-sm hover:bg-[#4338CA] dark:hover:bg-zinc-800"
            href="https://linkedin.com/"
            target="_blank"
          >
            Linkedin
          </a>
        </div>
      </div>

      {/* Right image block */}
      <div className="w-full">
  <div
    className="
      relative w-full h-[260px] sm:h-[300px] md:h-[340px]
      rounded-2xl overflow-hidden
      border border-gray-100 dark:border-zinc-700
      bg-zinc-100 dark:bg-zinc-900
      
      shadow-[0_20px_50px_rgba(0,0,0,0.08)]
      dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]
      
      transition-all duration-300
      hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]
    "
  >
 <img
  src={heroImg}
  alt="Hero"
  className="w-full h-full object-cover object-[center_10%]"
  loading="lazy"
/>
<div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#4338CA]/5 via-transparent to-transparent" />

  {/* Hafif overlay: yazı okunurluğu ve premium görünüm */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
  </div>
</div>
    </section>
  );
}
