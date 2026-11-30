export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="7" cy="16" r="2.2" fill="currentColor" />
      <circle cx="16" cy="8" r="2.2" fill="currentColor" />
      <circle cx="25" cy="16" r="2.2" fill="currentColor" />
      <circle cx="16" cy="24" r="2.2" fill="currentColor" />
      <path d="M9 15.2 14.2 9.4M18 9.2 23 14.6M23.2 17.6 17.6 22.6M14.4 22.8 9 17.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
