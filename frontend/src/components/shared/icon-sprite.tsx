/**
 * Legacy inline SVG symbol sprite, ported verbatim from Frontend/index.html.
 * Rendered once in the root layout; icons reference these with <use href="#i-..." />.
 */
export function IconSprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "none" }}
      aria-hidden="true"
    >
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M12 21s-6.5-5.8-6.5-10.3a6.5 6.5 0 1 1 13 0C18.5 15.2 12 21 12 21z" />
        <circle cx="12" cy="10.5" r="2.5" />
      </symbol>
      <symbol id="i-clock" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 3" />
      </symbol>
      <symbol id="i-leaf" viewBox="0 0 24 24">
        <path d="M5 19c9.5 2 15.5-5.5 14-14.5C9.5 3.5 3 10.5 5 19z" />
        <path d="M5 19c3.5-6.5 8-9.5 13.5-11.5" />
      </symbol>
      <symbol id="i-eye" viewBox="0 0 24 24">
        <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
        <circle cx="12" cy="12" r="2.7" />
      </symbol>
      <symbol id="i-users" viewBox="0 0 24 24">
        <path d="M16 20v-1.2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" />
        <circle cx="9" cy="7.5" r="3.4" />
        <path d="M22 20v-1.2a4 4 0 0 0-3-3.85" />
        <path d="M16.5 4.2a3.4 3.4 0 0 1 0 6.6" />
      </symbol>
      <symbol id="i-sprout" viewBox="0 0 24 24">
        <path d="M12 21.5V13" />
        <path d="M12 13C12 8 8.5 4.5 3 4.5c0 5.5 3.5 8.5 9 8.5z" />
        <path d="M12 10.5c0-4 3-7 8.5-7 0 5-3.5 7-8.5 7z" />
      </symbol>
      <symbol id="i-arrow-right" viewBox="0 0 24 24">
        <path d="M4.5 12h15" />
        <path d="m13.5 6 6 6-6 6" />
      </symbol>
      <symbol id="i-arrow-up" viewBox="0 0 24 24">
        <path d="M12 19.5V5" />
        <path d="m5.5 11.5 6.5-6.5 6.5 6.5" />
      </symbol>
      <symbol id="i-chevron-down" viewBox="0 0 24 24">
        <path d="m6 9 6 6 6-6" />
      </symbol>
      <symbol id="i-chevron-right" viewBox="0 0 24 24">
        <path d="m9 5.5 6.5 6.5L9 18.5" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m4.5 12.5 5 5 10-11" />
      </symbol>
      <symbol id="i-x" viewBox="0 0 24 24">
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </symbol>
      <symbol id="i-phone" viewBox="0 0 24 24">
        <path d="M21.5 16.9v2.1a2 2 0 0 1-2.2 2 19.9 19.9 0 0 1-8.6-3.1 19.6 19.6 0 0 1-6-6A19.9 19.9 0 0 1 1.6 3.2 2 2 0 0 1 3.6 1h2.1a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L6.7 9.1a16 16 0 0 0 6 6l1.5-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2.05z" />
      </symbol>
      <symbol id="i-mail" viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="m2.5 7 9.5 6.5L21.5 7" />
      </symbol>
      <symbol id="i-globe" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14.5 14.5 0 0 1 0 18" />
        <path d="M12 3a14.5 14.5 0 0 0 0 18" />
      </symbol>
      <symbol id="i-user" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="3.8" />
        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
      </symbol>
      <symbol id="i-badge" viewBox="0 0 24 24">
        <path d="M8.5 3h7a2 2 0 0 1 2 2v1.5H6.5V5a2 2 0 0 1 2-2z" />
        <rect x="4.5" y="6.5" width="15" height="14" rx="2" />
        <path d="M9 12h6" />
        <path d="M9 15.5h4" />
      </symbol>
      <symbol id="i-sun" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M5.2 18.8l1.4-1.4M17.4 6.6l1.4-1.4" />
      </symbol>
      <symbol id="i-tree" viewBox="0 0 24 24">
        <path d="M12 2.5 6.5 10.5h11L12 2.5z" />
        <path d="M12 9.5 5.5 18.5h13L12 9.5z" />
        <path d="M12 18.5V22" />
      </symbol>
      <symbol id="i-chip" viewBox="0 0 24 24">
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M9.5 2.5v3M14.5 2.5v3M9.5 18.5v3M14.5 18.5v3M2.5 9.5h3M2.5 14.5h3M18.5 9.5h3M18.5 14.5h3" />
      </symbol>
      <symbol id="i-target" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" />
      </symbol>
      <symbol id="i-alert" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4.5" />
        <path d="M12 16h.01" />
      </symbol>
      <symbol id="i-layers" viewBox="0 0 24 24">
        <path d="m12 2.5 9 5-9 5-9-5 9-5z" />
        <path d="m3.5 12.5 8.5 4.7 8.5-4.7" />
        <path d="m3.5 17 8.5 4.7 8.5-4.7" />
      </symbol>
      <symbol id="i-arrow-loop" viewBox="0 0 24 24">
        <path d="M3 12a9 9 0 1 0 2.6-6.3" />
        <path d="M3 4v4h4" />
      </symbol>
      <symbol id="i-whatsapp" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M12.04 2C6.58 2 2.06 6.52 2.06 11.98c0 1.74.45 3.45 1.32 4.96L2 22l5.2-1.35a9.94 9.94 0 0 0 4.84 1.25h.01c5.46 0 9.98-4.52 9.98-9.98C22.03 6.52 17.5 2 12.04 2zm5.87 14.13c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.1.08-1.86-.13a16.6 16.6 0 0 1-4.7-2.44c-2.2-1.9-3.62-4.5-3.9-5.25-.28-.75.02-1.75.28-2.26.28-.52.7-1.66 2.14-1.66.5 0 .75.06.9.1.32.12.9.9.9 1.78 0 .88-.83 1.7-1.05 1.9-.22.2-.06.55.33 1.1.4.55 1.72 2.28 3.72 3.06 1.98.78 2.33.56 2.72.35.4-.2 1.65-1.02 1.98-1.5.33-.48.53-.83.2-1.25-.33-.42-1.53-.75-2.14-.98-.6-.23-1.53-.35-2.34-.5-.8-.14-1.5-.5-1.6-1.5-.1-1 .63-1.98 1.9-1.98.9 0 1.63.4 2.5.4.9 0 1.6-.4 1.6-.4.5.6.4 1.6.4 2.4 0 .8-.4 1.6-.6 2.1-.2.5-.6 1.1-.6 1.5 0 .4.6 1.5.9 2.2.3.7.7 1.5.4 2.2z"
        />
      </symbol>
      <symbol id="i-facebook" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M14.5 8.5V7.2c0-.9.2-1.2 1.3-1.2h1.7V3h-2.7c-2.7 0-3.8 1.8-3.8 3.9v1.6H9V12h2v9h3.5v-9h2.6l.4-3.5h-3z"
        />
      </symbol>
      <symbol id="i-instagram" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </symbol>
    </svg>
  );
}
