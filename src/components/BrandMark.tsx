/** סמל ה-M של Market Tech: שני עמודים ומודול טורקיז ביניהם. */
export function BrandMark({
  className = "",
  variant = "light",
}: {
  className?: string;
  /** light = על רקע בהיר (נייבי + טורקיז), dark = על רקע כהה (לבן + טורקיז בהיר) */
  variant?: "light" | "dark";
}) {
  const pillar = variant === "light" ? "#0B2545" : "#FFFFFF";
  const module = variant === "light" ? "#17B0A6" : "#7DD3CD";
  return (
    <svg
      viewBox="0 0 840 840"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0,0L110,0L220,170L220,840L0,840Z" fill={pillar} />
      <rect x="310" y="0" width="220" height="500" fill={module} />
      <path d="M620,170L730,0L840,0L840,840L620,840Z" fill={pillar} />
    </svg>
  );
}
