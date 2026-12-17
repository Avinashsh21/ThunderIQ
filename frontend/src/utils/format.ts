export const time = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
export const pct = (p: number) => `${Math.round(p * 100)}%`;
export const intensityColor: Record<string, string> = { moderate: "#FFD54A", strong: "#F59E0B", severe: "#EF4444" };
export const compass = (d: number) => ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(d / 45) % 8];
