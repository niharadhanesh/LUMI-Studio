// The stylized leaf — LUMI's signature glyph. Reused as an inline
// accent inside copy, a section divider, and a hover cue on service
// cards, so it reads as one deliberate motif rather than decoration.
export default function LeafGlyph({ className = '' }) {
  return (
    <span className={`leaf-glyph ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 21C12 21 4 17.5 4 9.5C4 5 7.5 2 12 2C16.5 2 20 5 20 9.5C20 17.5 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M12 21C12 21 12 12 12 2"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
