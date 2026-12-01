import { businessProfile } from "@/data/business";
import type { BusinessChangeRequest, BusinessProfile } from "@/data/types";
import { createStore } from "@/lib/store";
import { delay } from "./delay";

export const businessStore = createStore<BusinessProfile>(businessProfile);

export async function updateContact(contact: Partial<BusinessProfile["contact"]>) {
  await delay();
  businessStore.set((p) => ({ ...p, contact: { ...p.contact, ...contact } }));
}

export async function requestOwnershipTransfer(email: string) {
  await delay();
  return { requestId: `OT-${Date.now().toString(36).toUpperCase()}`, email };
}

export async function requestAccountClosure(reason: string) {
  await delay();
  businessStore.set((p) => ({ ...p, status: "active" }));
  return { requestId: `CL-${Date.now().toString(36).toUpperCase()}`, reason };
}

/** The open change request, or null. Only one can be under review at a time. */
export const changeRequestStore = createStore<BusinessChangeRequest | null>(null);

let requestSeq = 42;

export async function submitChangeRequest(input: { note: string; file: File | null }) {
  await delay();
  const now = new Date();
  const yymm = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const request: BusinessChangeRequest = {
    id: `BCR-${yymm}-${String(requestSeq++).padStart(4, "0")}`,
    note: input.note.trim(),
    fileName: input.file?.name ?? null,
    fileSize: input.file?.size ?? null,
    submittedAt: now.toISOString(),
    submittedBy: businessStore.get().owner.name,
    // The mock review pipeline has already checked the documents by the time the merchant sees it.
    step: 3,
  };
  changeRequestStore.set(request);
  return request;
}

export async function cancelChangeRequest() {
  await delay();
  changeRequestStore.set(null);
}

/** Number of fields a request touches — one per line the merchant wrote. */
export function requestFieldCount(r: BusinessChangeRequest): number {
  return Math.max(1, r.note.split(/\n+/).filter((l) => l.trim()).length);
}
