import fs from "node:fs/promises";
import path from "node:path";
import type { RsvpResponseValue } from "./rsvp-validation";

export interface DevRsvpRecord {
  guestName: string;
  phoneNumber: string;
  response: RsvpResponseValue;
  message?: string;
  submissionDate: string;
  submissionTime: string;
}

const DEV_STORE_DIR = path.join(process.cwd(), ".data");
const DEV_STORE_PATH = path.join(DEV_STORE_DIR, "rsvp-dev.json");

// Simple in-process async mutex to serialize concurrent dev-mode submissions
let lockChain: Promise<void> = Promise.resolve();

function withDevLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = lockChain.then(fn, fn);
  lockChain = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function readStore(): Promise<DevRsvpRecord[]> {
  try {
    const raw = await fs.readFile(DEV_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function recordDevRsvp(
  entry: DevRsvpRecord
): Promise<{ status: "SUCCESS" | "UPDATED" }> {
  return withDevLock(async () => {
    const records = await readStore();
    const existingIndex = records.findIndex(
      (record) => record.phoneNumber === entry.phoneNumber
    );

    let status: "SUCCESS" | "UPDATED" = "SUCCESS";
    if (existingIndex !== -1) {
      records[existingIndex] = entry;
      status = "UPDATED";
    } else {
      records.push(entry);
    }

    await fs.mkdir(DEV_STORE_DIR, { recursive: true });
    await fs.writeFile(
      DEV_STORE_PATH,
      JSON.stringify(records, null, 2),
      "utf8"
    );

    return { status };
  });
}
