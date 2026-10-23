/** The Shanti doorway mark, rebuilt from the logo's geometry (1142 × 1439). */
export const markBars = [
  { x: 84, y: 90, w: 974 },
  { x: 156, y: 214, w: 832 },
  { x: 225, y: 339, w: 694 },
  { x: 308, y: 1060, w: 525 },
  { x: 213, y: 1183, w: 715 },
  { x: 130, y: 1303, w: 882 },
];
export const markDoor = { x: 391, y: 485, w: 362, h: 512 };
export const MARK_W = 1142;
export const MARK_H = 1439;
const BAR_H = 46;

export default function Mark({ className = "", color = "var(--earth)" }: { className?: string; color?: string }) {
  const holes = [
    ...markBars.map((b) => `M${b.x} ${b.y}h${b.w}v${BAR_H}h-${b.w}z`),
    `M${markDoor.x} ${markDoor.y}h${markDoor.w}v${markDoor.h}h-${markDoor.w}z`,
  ].join("");
  return (
    <svg viewBox={`0 0 ${MARK_W} ${MARK_H}`} className={className} aria-hidden="true" focusable="false">
      <path fillRule="evenodd" fill={color} d={`M0 0h${MARK_W}v${MARK_H}H0z${holes}`} />
    </svg>
  );
}
