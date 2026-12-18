/**
 * Single inline sprite sheet, rendered once in the root layout.
 * Icons are referenced elsewhere via <Icon name="..." />.
 */
export function IconSprite() {
  return (
    <svg style={{ display: "none" }} aria-hidden="true">
      <defs>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.2" y2="16.2" />
        </symbol>
        <symbol id="i-whatsapp" viewBox="0 0 24 24">
          <path d="M3.6 20.4l1.2-4.3a8.4 8.4 0 1 1 3.2 3.1z" />
          <path d="M9.1 7.9c.4-.5 1-.5 1.3.1l.6 1.4c.1.3 0 .6-.2.8l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.2-.2.5-.3.8-.2l1.4.6c.6.3.6.9.1 1.3-.8.7-2 .9-3 .4a8 8 0 0 1-4.2-4.2c-.5-1-.3-2.2.4-3z" />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path
            d="M12 2.8l2.9 6 6.5.7-4.9 4.5 1.3 6.5-5.8-3.3-5.8 3.3 1.3-6.5-4.9-4.5 6.5-.7z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="i-star-o" viewBox="0 0 24 24">
          <path d="M12 2.8l2.9 6 6.5.7-4.9 4.5 1.3 6.5-5.8-3.3-5.8 3.3 1.3-6.5-4.9-4.5 6.5-.7z" />
        </symbol>
        <symbol id="i-chev-down" viewBox="0 0 24 24">
          <polyline points="5,8.5 12,15.5 19,8.5" />
        </symbol>
        <symbol id="i-arrow-left" viewBox="0 0 24 24">
          <path d="M20 12H4m7-7-7 7 7 7" />
        </symbol>
        <symbol id="i-chev-start" viewBox="0 0 24 24">
          <polyline points="15,5 8,12 15,19" />
        </symbol>
        <symbol id="i-chev-end" viewBox="0 0 24 24">
          <polyline points="9,5 16,12 9,19" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <polyline points="4,13 9,18 20,6" />
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
        </symbol>
        <symbol id="i-filter" viewBox="0 0 24 24">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="10" y1="18" x2="14" y2="18" />
        </symbol>
        <symbol id="i-grid" viewBox="0 0 24 24">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <line x1="3.5" y1="6" x2="3.51" y2="6" />
          <line x1="3.5" y1="12" x2="3.51" y2="12" />
          <line x1="3.5" y1="18" x2="3.51" y2="18" />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 24 24">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.3 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1v3.4c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4.1c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.3 1z" />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21.5S4.7 14.4 4.7 9.3a7.3 7.3 0 1 1 14.6 0c0 5.1-7.3 12.2-7.3 12.2z" />
          <circle cx="12" cy="9.3" r="2.6" />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3.5,6 12,13 20.5,6" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </symbol>
        <symbol id="i-truck" viewBox="0 0 24 24">
          <rect x="2" y="7" width="12" height="10" />
          <path d="M14 10h4l4 3.5V17h-8z" />
          <circle cx="7" cy="19" r="1.7" />
          <circle cx="17.5" cy="19" r="1.7" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3l7.5 3v5.2c0 5-3.2 8.4-7.5 10-4.3-1.6-7.5-5-7.5-10V6z" />
          <polyline points="8.7,12.2 11,14.5 15.5,9.8" />
        </symbol>
        <symbol id="i-headset" viewBox="0 0 24 24">
          <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
          <rect x="2.5" y="13" width="4.5" height="6" rx="1.5" />
          <rect x="17" y="13" width="4.5" height="6" rx="1.5" />
          <path d="M19.3 19.2v.8a3 3 0 0 1-3 3H13" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" />
          <polyline points="12,7.3 12,12 15.5,14.3" />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </symbol>
        <symbol id="i-minus" viewBox="0 0 24 24">
          <line x1="5" y1="12" x2="19" y2="12" />
        </symbol>
        <symbol id="i-laptop" viewBox="0 0 24 24">
          <rect x="4.5" y="4.5" width="15" height="10" rx="1" />
          <path d="M2 19.5h20l-1.8-3.3H3.8z" />
          <line x1="10" y1="17.4" x2="14" y2="17.4" />
        </symbol>
        <symbol id="i-desktop" viewBox="0 0 24 24">
          <rect x="4" y="4" width="12" height="14" rx="1" />
          <line x1="8" y1="8" x2="12" y2="8" />
          <line x1="8" y1="11" x2="12" y2="11" />
          <rect x="17.5" y="9" width="3.5" height="9" rx="1" />
        </symbol>
        <symbol id="i-gamepad" viewBox="0 0 24 24">
          <path d="M6.5 8h11a4 4 0 0 1 4 4.6l-.6 3.3a2.3 2.3 0 0 1-3.9 1.2L15.3 15H8.7l-1.7 2.1a2.3 2.3 0 0 1-3.9-1.2l-.6-3.3A4 4 0 0 1 6.5 8z" />
          <line x1="7.2" y1="11.3" x2="7.2" y2="13.7" />
          <line x1="6" y1="12.5" x2="8.4" y2="12.5" />
          <circle cx="17" cy="11.3" r=".6" fill="currentColor" stroke="none" />
          <circle cx="15.2" cy="13" r=".6" fill="currentColor" stroke="none" />
        </symbol>
        <symbol id="i-monitor" viewBox="0 0 24 24">
          <rect x="3" y="4.5" width="18" height="12" rx="1.3" />
          <line x1="9" y1="20" x2="15" y2="20" />
          <line x1="12" y1="16.5" x2="12" y2="20" />
        </symbol>
        <symbol id="i-cpu" viewBox="0 0 24 24">
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <rect x="10" y="10" width="4" height="4" />
          <line x1="12" y1="2" x2="12" y2="5.2" />
          <line x1="12" y1="18.8" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5.2" y2="12" />
          <line x1="18.8" y1="12" x2="22" y2="12" />
          <line x1="5" y1="5" x2="7.2" y2="7.2" />
          <line x1="16.8" y1="16.8" x2="19" y2="19" />
        </symbol>
        <symbol id="i-drive" viewBox="0 0 24 24">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" />
          <line x1="12" y1="12" x2="17.5" y2="12" />
        </symbol>
        <symbol id="i-wifi" viewBox="0 0 24 24">
          <path d="M4 9a12 12 0 0 1 16 0" />
          <path d="M7 12.8a7.6 7.6 0 0 1 10 0" />
          <path d="M10 16.5a3.2 3.2 0 0 1 4 0" />
          <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
        </symbol>
        <symbol id="i-keyboard" viewBox="0 0 24 24">
          <rect x="2.5" y="6" width="19" height="12" rx="1.3" />
          <line x1="6" y1="10" x2="6.01" y2="10" />
          <line x1="9" y1="10" x2="9.01" y2="10" />
          <line x1="12" y1="10" x2="12.01" y2="10" />
          <line x1="15" y1="10" x2="15.01" y2="10" />
          <line x1="18" y1="10" x2="18.01" y2="10" />
          <line x1="7" y1="14.3" x2="17" y2="14.3" />
        </symbol>
        <symbol id="i-mouse" viewBox="0 0 24 24">
          <rect x="7" y="3" width="10" height="18" rx="5" />
          <line x1="12" y1="3" x2="12" y2="10" />
        </symbol>
        <symbol id="i-chip-brand" viewBox="0 0 24 24">
          <rect x="5" y="5" width="14" height="14" rx="3" />
          <path d="M9 12h6M12 9v6" strokeWidth="1.4" />
        </symbol>
        <symbol id="i-building" viewBox="0 0 24 24">
          <path d="M4 21V5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 16 5v16" />
          <path d="M16 10h3.5a1 1 0 0 1 1 1v10" />
          <line x1="2" y1="21" x2="22" y2="21" />
          <line x1="8" y1="8" x2="8.01" y2="8" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
          <line x1="8" y1="12" x2="8.01" y2="12" />
          <line x1="12" y1="12" x2="12.01" y2="12" />
          <line x1="8" y1="16" x2="8.01" y2="16" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </symbol>
        <symbol id="i-file-text" viewBox="0 0 24 24">
          <path d="M6 3h8l4 4v14H6z" />
          <polyline points="14,3 14,7 18,7" />
          <line x1="9" y1="12" x2="15" y2="12" />
          <line x1="9" y1="16" x2="15" y2="16" />
          <line x1="9" y1="8.5" x2="11.5" y2="8.5" />
        </symbol>
        <symbol id="i-wrench" viewBox="0 0 24 24">
          <path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17a1.8 1.8 0 0 0 2.6 2.6l4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.6-2.6z" />
        </symbol>
        <symbol id="i-award" viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="5.5" />
          <polyline points="9,14 7.5,21 12,18.5 16.5,21 15,14" />
          <polyline points="9.8,9.2 11.3,10.7 14.3,7.7" />
        </symbol>
        <symbol id="i-briefcase" viewBox="0 0 24 24">
          <rect x="3" y="7.5" width="18" height="12.5" rx="1.8" />
          <path d="M8.5 7.5V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5v2" />
          <line x1="3" y1="12.5" x2="21" y2="12.5" />
        </symbol>
        <symbol id="i-copy" viewBox="0 0 24 24">
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
        </symbol>
      </defs>
    </svg>
  );
}
