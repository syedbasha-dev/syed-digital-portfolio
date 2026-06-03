import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {year} {profile.name}. Digital Marketing Portfolio.
        </p>
        <p>
          Built with{" "}
          <span className="text-cyan-400">Next.js</span> &{" "}
          <span className="text-violet-400">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
