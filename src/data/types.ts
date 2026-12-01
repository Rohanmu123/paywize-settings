export type VerificationStatus = "verified" | "pending" | "failed";

/** A pending "Request a change" on locked business details (read-only fields after KYC). */
export type BusinessChangeRequest = {
  id: string;
  /** What the merchant asked to change, in their own words. */
  note: string;
  fileName: string | null;
  fileSize: number | null;
  submittedAt: string; // ISO
  submittedBy: string;
  /** 1 Submitted · 2 Documents checked · 3 Final review · 4 Updated */
  step: 1 | 2 | 3 | 4;
};

export type BusinessProfile = {
  merchantId: string;
  bid: string;
  legalName: string;
  displayName: string;
  businessType: string;
  descriptor: string;
  status: "active" | "suspended" | "closed";
  pan: string;
  gstin: string;
  cin: string;
  category: string;
  registeredAddress: string;
  operatingAddress: string;
  contact: {
    loginEmail: string;
    mobile: string;
    supportEmail: string;
    supportPhone: string;
    website: string;
  };
  owner: { name: string; email: string };
  pendingSettlement: number;
};
