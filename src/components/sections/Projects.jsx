import { useContext } from "react";
import AppContext from "../../context/appContext";

export default function Projects() {
  const { t, lang } = useContext(AppContext);
  


  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-14">
        {t.projectsTitle}
      </h2>

      <div className="grid gap-14 md:grid-cols-3">
        {t.projects?.map((p) => (
          <article key={p.title} className="space-y-6">

            {/* IMAGE */}
            <div className="w-full h-56 overflow-hidden rounded-lg">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition duration-300 hover:scale-105"
              />
            </div>

            {/* TITLE */}
            <h3 className="text-2xl font-semibold text-[#4338CA]">
              {p.title}
            </h3>

            {/* DESC */}
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
              {p.desc}
            </p>

            {/* STACK */}
            <div className="flex flex-wrap gap-3">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs border border-[#4338CA] text-[#4338CA]"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* LINKS */}
            <div className="flex justify-between text-sm pt-4">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#4338CA] hover:underline"
              >
                Github
              </a>

              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="text-[#4338CA] hover:underline"
              >
                {lang === "tr" ? "Site" : "View Site"}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
