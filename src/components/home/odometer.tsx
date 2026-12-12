const usd = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// A number whose digits roll like an odometer when the value changes.
// Digits are keyed from the right so each column keeps its identity as the number grows.
export function Odometer({
  value,
  lineHeight,
  instant,
}: {
  value: number;
  lineHeight: number;
  instant?: boolean;
}) {
  const chars = usd(value).split("");
  return (
    <>
      <span className="sr-only">{usd(value)}</span>
      <span
        aria-hidden="true"
        className="inline-flex tabular-nums"
        style={{ height: lineHeight, lineHeight: `${lineHeight}px` }}
      >
        {chars.map((ch, i) => {
          const fromRight = chars.length - 1 - i;
          if (!/\d/.test(ch)) return <span key={fromRight}>{ch}</span>;
          return (
            <span key={fromRight} className="inline-block overflow-hidden" style={{ height: lineHeight }}>
              <span
                className="block"
                style={{
                  transform: `translateY(${-Number(ch) * lineHeight}px)`,
                  transition: instant ? "none" : "transform 900ms cubic-bezier(.22,1,.36,1)",
                  transitionDelay: instant ? "0ms" : `${fromRight * 45}ms`,
                }}
              >
                {DIGITS.map((d) => (
                  <span key={d} className="block text-center" style={{ height: lineHeight }}>
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
