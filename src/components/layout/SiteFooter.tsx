export function SiteFooter() {
  return (
    <footer className="mt-12 bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-sm text-gray-300">© {new Date().getFullYear()} Next.js Template</div>
          <div className="text-xs text-gray-500">Built with Next.js + Tailwind</div>
        </div>
      </div>
    </footer>
  );
}
