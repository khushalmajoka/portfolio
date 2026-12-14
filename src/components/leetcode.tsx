import { problemSolving } from "@/content/data";

export function LeetCodePreview() {
  const { difficulty, ratings, ratingPeriod, badges } = problemSolving;
  const total = difficulty.reduce((sum, item) => sum + item.value, 0);
  const low = Math.min(...ratings);
  const high = Math.max(...ratings);
  const points = ratings
    .map((rating, index) => {
      const x = (index / (ratings.length - 1)) * 600;
      const y = 156 - ((rating - low) / (high - low)) * 150;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const shades = ["opacity-40", "opacity-70", "opacity-100"];

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <figure className="border border-line bg-background p-4">
        <figcaption className="text-sm font-medium">Solved by difficulty</figcaption>
        <ul className="mt-4 space-y-4">
          {difficulty.map((item, index) => (
            <li key={item.label}>
              <p className="flex justify-between text-sm">
                <span>{item.label}</span>
                <span className="font-mono">{item.value}</span>
              </p>
              <div className="mt-1 h-2 bg-line" aria-hidden="true">
                <div className={`h-full bg-accent ${shades[index]}`} style={{ width: `${(item.value / total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <li key={badge} className="border border-line px-2 py-0.5 text-sm text-muted">
              {badge}
            </li>
          ))}
        </ul>
      </figure>
      <figure className="flex flex-col border border-line bg-background p-4">
        <figcaption className="flex flex-wrap justify-between gap-x-4 text-sm">
          <span className="font-medium">Contest rating over {ratings.length} contests</span>
          <span className="font-mono text-muted">
            {ratings[0]} → {ratings[ratings.length - 1]}
          </span>
        </figcaption>
        <svg
          viewBox="0 0 600 162"
          preserveAspectRatio="none"
          role="img"
          aria-label={`LeetCode contest rating from ${ratings[0]} to ${ratings[ratings.length - 1]}`}
          className="mt-4 h-40 w-full grow text-accent"
        >
          <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-2 font-mono text-xs text-muted">{ratingPeriod}</p>
      </figure>
    </div>
  );
}
