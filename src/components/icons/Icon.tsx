export type IconName =
  | "search"
  | "whatsapp"
  | "star"
  | "star-o"
  | "chev-down"
  | "arrow-left"
  | "chev-start"
  | "chev-end"
  | "check"
  | "x"
  | "filter"
  | "grid"
  | "list"
  | "phone"
  | "pin"
  | "mail"
  | "menu"
  | "truck"
  | "shield"
  | "headset"
  | "clock"
  | "plus"
  | "minus"
  | "laptop"
  | "desktop"
  | "gamepad"
  | "monitor"
  | "cpu"
  | "drive"
  | "wifi"
  | "keyboard"
  | "mouse"
  | "chip-brand"
  | "building"
  | "file-text"
  | "wrench"
  | "award"
  | "briefcase"
  | "copy";

export function Icon({
  name,
  className = "icon",
  style,
}: {
  name: IconName;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg className={className} style={style} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
