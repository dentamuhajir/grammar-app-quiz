import type { PRACTICE_LABELS } from "../grammar/labels";

export function ModeIcon({ mode }: { mode: keyof typeof PRACTICE_LABELS }) {
  if (mode === "sentences") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        {/* Pencil body */}
        <path
          d="M18.5 4.5L23.5 9.5L10.5 22.5L4.5 23.5L5.5 17.5L18.5 4.5Z"
          fill="#f97316"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pencil tip wood */}
        <path
          d="M5.5 17.5L10.5 22.5L4.5 23.5L5.5 17.5Z"
          fill="#fde68a"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Pencil top cap */}
        <path
          d="M16 7L21 12"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Bottom baseline */}
        <path
          d="M11 24H23"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (mode === "basics") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.8" fill="#c084fc" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" fill="#5ad494" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" fill="#fde047" />
        <rect
          x="13.5"
          y="13.5"
          width="7.5"
          height="7.5"
          rx="1.8"
          fill="#fb85c6"
        />
      </svg>
    );
  }
  if (mode === "articles") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="20" height="20" rx="4" fill="#fde48c" />
        <path d="M8.5 9.5H19.5" />
        <path d="M8.5 14H19.5" />
        <path d="M8.5 18.5H14.5" />
        <circle cx="19" cy="18.5" r="2.2" fill="#5ad494" />
      </svg>
    );
  }
  if (mode === "story") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="3.5" width="20" height="21" rx="4" fill="#c084fc" />
        <rect x="7.5" y="7" width="13" height="14" rx="2" fill="#ffffff" />
        <path d="M10.5 11L12 12.5L15 9.5" stroke="#16a34a" strokeWidth="2.2" />
        <path d="M10.5 16H17.5" />
      </svg>
    );
  }
  if (mode === "playbooks") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          d="M5 6.5C5 5.4 5.9 4.5 7 4.5H13.5V22.5H7C5.9 22.5 5 21.6 5 20.5V6.5Z"
          fill="#fb85c6"
        />
        <path
          d="M14.5 4.5H21C22.1 4.5 23 5.4 23 6.5V20.5C23 21.6 22.1 22.5 21 22.5H14.5V4.5Z"
          fill="#fde047"
        />
        <path d="M8.5 10H11" />
        <path d="M8.5 14H11" />
        <path d="M17 10H19.5" />
        <path d="M17 14H19.5" />
      </svg>
    );
  }
  if (mode === "explorer") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="10" fill="#a5e8fc" />
        <path d="M14 7.5V14L18.5 16.5" />
        <circle cx="14" cy="14" r="1.2" fill="#141414" stroke="none" />
      </svg>
    );
  }
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      stroke="#141414"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Back speech bubble */}
      <path
        d="M12 11h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1v3l-3.5-3H14a2 2 0 0 1-2-2v-9Z"
        fill="#5ad494"
      />
      {/* Front speech bubble */}
      <path
        d="M5 5h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        fill="#fde48c"
      />
      <circle cx="8" cy="11" r="1.15" fill="#141414" stroke="none" />
      <circle cx="11" cy="11" r="1.15" fill="#141414" stroke="none" />
      <circle cx="14" cy="11" r="1.15" fill="#141414" stroke="none" />
    </svg>
  );
}
