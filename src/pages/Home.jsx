import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

import Hero from "../components/sections/Hero.jsx";
import Skills from "../components/sections/Skills.jsx";
import Profile from "../components/sections/Profile.jsx";
import Projects from "../components/sections/Projects.jsx";
import ContactCTA from "../components/sections/ContactCTA.jsx";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Profile />
        <Projects />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
