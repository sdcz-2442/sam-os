// SamOS logo: a seal, drawn in currentColor.
export default function SealLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 48" fill="currentColor" aria-hidden="true">
      <ellipse cx="36" cy="32" rx="22" ry="9" />
      <ellipse cx="15" cy="22" rx="10" ry="9" />
      <path d="M55 31 C60 26 64 26 64 28 C62 30 60 33 58 36 Z" />
      <path d="M55 34 C60 36 63 39 63 41 C60 41 57 39 54 37 Z" />
      <ellipse cx="27" cy="40" rx="6" ry="2.4" transform="rotate(20 27 40)" />
      <circle cx="12" cy="20" r="1.5" fill="#000" />
      <circle cx="6" cy="24" r="1.4" fill="#000" />
    </svg>
  );
}
