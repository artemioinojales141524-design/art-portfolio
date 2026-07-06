"use server";

export interface LeadFormState {
  status: "idle" | "success" | "error" | "fallback";
  message?: string;
}

// Full Supabase-backed implementation lands in Step 5; until then every
// submission routes to the email fallback.
export async function submitLead(
  _prev: LeadFormState,
  _formData: FormData
): Promise<LeadFormState> {
  return {
    status: "fallback",
    message: "Lead capture is not configured yet — email me directly.",
  };
}
