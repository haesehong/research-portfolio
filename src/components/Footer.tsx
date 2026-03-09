export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2e] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
        <p>
          © {new Date().getFullYear()} Haesehong. All rights reserved.
        </p>
        <p className="text-xs">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
