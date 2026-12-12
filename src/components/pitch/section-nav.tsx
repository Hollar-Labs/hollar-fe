export const PITCH_SECTIONS = [
  ["problem", "Problem"],
  ["history", "Why now"],
  ["market", "Market"],
  ["solution", "Solution"],
  ["impact", "Stellar impact"],
  ["traction", "Traction"],
  ["model", "Business model"],
  ["plan", "15-day plan"],
  // Hidden for now: ["roadmap", "Roadmap"], ["budget", "Budget"],
  ["risks", "Risks"],
  ["team", "Team"],
  ["ask", "The ask"],
];

export function SectionNav() {
  return (
    <nav
      aria-label="Pitch sections"
      className="overflow-x-auto border-y border-white/8 bg-night px-[max(4vw,16px)] py-3.5"
    >
      <div className="mx-auto flex max-w-[1240px] gap-2 text-sm font-medium">
        {PITCH_SECTIONS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex-none rounded-full bg-white/[0.06] px-3.5 py-2 text-mute no-underline"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
