export type RsvpResponseValue = "YES" | "NO";

export interface NormalizedRsvpInput {
  guestName: string;
  phoneNumber: string; // Always normalized as +91XXXXXXXXXX
  response: RsvpResponseValue;
}

export function validateGuestName(rawName: string): {
  valid: boolean;
  value: string;
  error?: string;
} {
  const trimmed = rawName.trim().replace(/\s+/g, " ");

  if (!trimmed) {
    return { valid: false, value: "", error: "Please enter your name." };
  }

  if (trimmed.length < 2) {
    return {
      valid: false,
      value: trimmed,
      error: "Name must be at least 2 characters.",
    };
  }

  if (trimmed.length > 80) {
    return {
      valid: false,
      value: trimmed,
      error: "Name must be 80 characters or fewer.",
    };
  }

  // Allow letters, spaces, dots, apostrophes, and hyphens
  if (!/^[\p{L}\s.'-]+$/u.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a valid name using letters only.",
    };
  }

  return { valid: true, value: trimmed };
}

/**
 * Normalizes and validates an Indian mobile phone number.
 * Accepts formats such as:
 * - 9876543210
 * - 09876543210
 * - +91 98765 43210
 * - 919876543210
 * Normalizes to `+91XXXXXXXXXX`.
 */
export function normalizeIndianPhone(rawPhone: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = rawPhone.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter your phone number.",
    };
  }

  // Strip spaces, hyphens, parentheses, and dots
  const cleaned = trimmed.replace(/[\s\-().]/g, "");

  let digits = cleaned;
  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  } else if (digits.startsWith("+")) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a valid 10-digit Indian phone number (+91).",
    };
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      normalized: "",
      error:
        "Please enter a valid 10-digit Indian mobile number starting with 6–9.",
    };
  }

  return {
    valid: true,
    normalized: `+91${digits}`,
  };
}

export function formatIstTimestamp(date: Date = new Date()): {
  submissionDate: string;
  submissionTime: string;
} {
  const submissionDate = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

  const submissionTime = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);

  return { submissionDate, submissionTime };
}
