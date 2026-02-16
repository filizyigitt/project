import { useContext } from "react";
import AppContext from "../../context/appContext";

export default function Profile() {
  const { t } = useContext(AppContext);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h2 className="text-2xl font-bold mb-10">{t.profileTitle}</h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* LEFT PROFILE */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#4338CA]">
            {t.profileLeftTitle}
          </h3>

          <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 border border-gray-100 dark:border-zinc-700">
            <dl className="grid grid-cols-3 gap-y-4 text-sm">
              {t.profileItems.map((item) => (
                <div key={item.label} className="contents">
                  <dt className="text-gray-500 dark:text-gray-400">
                    {item.label}
                  </dt>
                  <dd className="col-span-2 font-medium">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* RIGHT ABOUT */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#4338CA]">
            {t.aboutTitle}
          </h3>

          <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 border border-gray-100 dark:border-zinc-700">
            <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
              {t.aboutText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
