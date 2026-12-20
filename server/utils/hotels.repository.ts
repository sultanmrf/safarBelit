import { mkdir, readFile, writeFile } from "fs/promises";
import path, { dirname } from "path";
import type { LegacyHotel } from "~~/types/legacy-hotel";

const DATA_PATH = path.join(process.cwd(), "data", "hotels.data.json");

export async function readHotels(): Promise<LegacyHotel[]> {
  try {
    const content = await readFile(DATA_PATH, "utf-8");
    return JSON.parse(content) as LegacyHotel[];
  } catch {
    return [];
  }
}

export async function writeHotels(hotels: LegacyHotel[]): Promise<void> {
  await mkdir(dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, JSON.stringify(hotels, null, 2), "utf-8");
}

export function generateId(hotels: LegacyHotel[]): number {
  return hotels.length > 0 ? Math.max(...hotels.map((h) => h.id ?? 0)) + 1 : 1;
}

export function generateSlug(title: string): string {
  const map: Record<string, string> = {
    ا: "a",
    آ: "a",
    ب: "b",
    پ: "p",
    ت: "t",
    ث: "s",
    ج: "j",
    چ: "ch",
    ح: "h",
    خ: "kh",
    د: "d",
    ذ: "z",
    ر: "r",
    ز: "z",
    ژ: "zh",
    س: "s",
    ش: "sh",
    ص: "s",
    ض: "z",
    ط: "t",
    ظ: "z",
    ع: "a",
    غ: "gh",
    ف: "f",
    ق: "gh",
    ک: "k",
    گ: "g",
    ل: "l",
    م: "m",
    ن: "n",
    و: "v",
    ه: "h",
    ی: "y",
    " ": "-",
  };
  return title
    .split("")
    .map((c) => map[c] ?? c)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}