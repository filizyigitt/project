import { useContext, useState } from "react";
import { toast } from "react-toastify";
import AppContext from "../../context/appContext";
import { api } from "../../services/api";
import axios from "axios";

export default function ContactCTA() {
  const { t, lang } = useContext(AppContext);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    try {
      setLoading(true);

      // reqres'e örnek veri gönderiyoruz
      const payload = {
        name: "Filiz",
        message: "Workintech portfolio contact",
        lang,
        createdAt: new Date().toISOString(),
      };

      const res = await api.post("/users", payload);


      toast.success(
        lang === "tr"
          ? "Mesaj gönderildi!"
          : "Message sent successfully!"
      );

      console.log("REQRES RESPONSE:", res.data);
    } catch (err) {
      console.error(err);
      toast.error(
        lang === "tr"
          ? "Gönderim başarısız. Tekrar dene."
          : "Failed to send. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-4 py-16"
      aria-label="Contact"
    >
      <div className="rounded-2xl p-8 md:p-10 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">{t?.contact?.title}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{t?.contact?.email}</p>
        </div>

        <button
          type="button"
          onClick={handleSend}
          disabled={loading}
          className="h-10 px-5 inline-flex items-center rounded-lg border border-gray-200 dark:border-zinc-700 text-sm hover:bg-[#4338CA] dark:hover:bg-zinc-800"
        >
          {loading
            ? lang === "tr"
              ? "Gönderiliyor..."
              : "Sending..."
            : lang === "tr"
            ? "Mesaj Gönder"
            : "Send Message"}
        </button>
      </div>
    </section>
  );
}
