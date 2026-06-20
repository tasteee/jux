export const START_HOUR = 9;
export const END_HOUR = 18;
export const HOUR_HEIGHT = 64;

export function timeToOffset(ms: number) {
  const d = new Date(ms);
  const hours = d.getHours() + d.getMinutes() / 60;
  return (hours - START_HOUR) * HOUR_HEIGHT;
}

export function minutesToHeight(startMs: number, endMs: number) {
  const minutes = (endMs - startMs) / 60000;
  return Math.max((minutes / 60) * HOUR_HEIGHT, 22);
}

export function formatHour(hour: number) {
  const h = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour < 12 || hour === 24 ? "AM" : "PM";
  return `${h} ${suffix}`;
}
