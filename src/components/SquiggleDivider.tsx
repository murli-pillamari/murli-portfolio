type SquiggleDividerProps = {
  className?: string;
};

export default function SquiggleDivider({
  className = "",
}: SquiggleDividerProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 100 12"
      width="100"
      height="12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 6 C8 1 15 11 22 6 S36 1 43 6 S57 11 64 6 S78 1 85 6 S94 11 99 6"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
