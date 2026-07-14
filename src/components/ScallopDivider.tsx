export function ScallopDivider({
  color = "var(--color-ivory)",
  flip = false,
}: {
  color?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={flip ? "rotate-180" : undefined}
      style={{ lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 720 24"
        preserveAspectRatio="none"
        className="h-6 w-full"
      >
        <path
          d="M0,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          a12,12 0 0 0 24,0
          L720,24 L0,24 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
