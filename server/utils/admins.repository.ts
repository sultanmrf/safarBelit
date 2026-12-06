import { readFile } from "fs/promises";
import path from "path";
import type { AdminAccount } from "~~/types/auth";

const DATA_PATH = path.join(process.cwd(), "data", "admins.data.json");

export async function readAdmins(): Promise<AdminAccount[]> {
  try {
    const content = await readFile(DATA_PATH, "utf-8");
    return JSON.parse(content) as AdminAccount[];
  } catch {
    return [];
  }
}

export async function findAdminByCredentials(
  email: string,
  password: string,
): Promise<AdminAccount | undefined> {
  const admins = await readAdmins();
  const normalizedEmail = email.trim().toLowerCase();

  return admins.find(
    (admin) =>
      admin.email.toLowerCase() === normalizedEmail &&
      admin.password === password,
  );
}
