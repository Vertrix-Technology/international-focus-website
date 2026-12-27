const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export type InquiryType =
  | "GeneralInquiry"
  | "PartnershipCollaboration"
  | "BusinessInquiry"
  | "Media"
  | "Others";

export type InquiryStatus = "New" | "Reviewed" | "Resolved";

export interface CreateInquiryRequest {
  fullName: string;
  email: string;
  organization: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
}

export async function createInquiry(
  payload: CreateInquiryRequest,
): Promise<void> {
  if (!API_BASE_URL) {
    throw new Error(
      "Contact service is not configured. Please try again later.",
    );
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Unable to connect to the contact service. Please check your connection and try again.",
    );
  }

  if (response.status !== 201) {
    const errorBody = await response
      .json()
      .catch(() => null) as {
        detail?: unknown;
        title?: unknown;
        message?: unknown;
      } | null;

    const serverMessage =
      typeof errorBody?.detail === "string"
        ? errorBody.detail
        : typeof errorBody?.message === "string"
          ? errorBody.message
          : typeof errorBody?.title === "string"
            ? errorBody.title
            : null;

    throw new Error(
      serverMessage ||
        "Your enquiry could not be submitted. Please try again.",
    );
  }
}