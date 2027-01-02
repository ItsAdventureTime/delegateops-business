import data from "../data/scenes.json";

const files = import.meta.glob<string>("../../assets/scenes/*.avif", { eager: true, query: "?url&no-inline", import: "default" });

export type Theme = "light" | "dark";
export const themes: Theme[] = ["light", "dark"];
export const places = data.places as unknown as Record<string, { looks: number[][]; stops: number[][]; pins: number[][]; job: number[] }>;
export const sizes = data.sizes as unknown as Record<string, [number, number]>;

const screens = import.meta.glob<string>("../../assets/screens/*.avif", { eager: true, query: "?url&no-inline", import: "default" });

export function picture(name: string) {
  const url = files[`../../assets/scenes/${name}.avif`];
  if (!url) throw new Error("Missing picture " + name);
  return url;
}

/** A cropped screen from a live demo. Only sample data, without a client's name or logo. */
export function screen(name: string) {
  const url = screens[`../../assets/screens/${name}.avif`];
  if (!url) throw new Error("Missing screen " + name);
  return url;
}
