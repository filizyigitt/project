import { useContext } from "react";
import AppContext from "../../context/appContext";

export default function Skills() {
  const { t } = useContext(AppContext);

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
      <h2 className="text-2xl font-bold mb-8">{t.skillsTitle}</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {t.skills.map((skill) => (
          <article
            key={skill.title}
            className="rounded-2xl p-6 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 shadow-sm"
          >
            <h3 className="font-semibold text-lg text-[#4338CA]">
              {skill.title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-6">
              {skill.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
