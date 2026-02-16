export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-gray-600 dark:text-gray-300 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Filiz</p>

        <div className="flex gap-4">
          <a className="hover:underline" href="https://github.com/" target="_blank">
            Github
          </a>
          <a className="hover:underline" href="https://linkedin.com/" target="_blank">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
