import { site } from "@/lib/site";

export const stages = ["building", "customers", "revenue"] as const;
export const asks = ["capital", "introductions", "conversation"] as const;

export type Stage = (typeof stages)[number];
export type Ask = (typeof asks)[number];

export type ApplicationInput = {
  name: string;
  email: string;
  company: string;
  based: string;
  website: string;
  stage: Stage | "";
  building: string;
  done: string;
  ask: Ask | "";
};

export type FieldName = keyof ApplicationInput;

export type ValidApplication = Omit<ApplicationInput, "stage" | "ask" | "website"> & {
  stage: Stage;
  ask: Ask;
  website: string;
};

export const stageCopy: Record<Stage, { title: string; detail: string }> = {
  building: {
    title: "Building",
    detail: "Product in progress, pre-launch.",
  },
  customers: {
    title: "Early users",
    detail: "Live product with active users.",
  },
  revenue: {
    title: "Generating revenue",
    detail: "Customers are paying for the product.",
  },
};

export const askCopy: Record<Ask, { title: string; detail: string }> = {
  capital: {
    title: "Raising capital",
    detail: "Looking for investment to scale.",
  },
  introductions: {
    title: "Investor introductions",
    detail: "Looking to connect with the right backers.",
  },
  conversation: {
    title: "Initial conversation",
    detail: "Looking for feedback before raising a round.",
  },
};

const MIN_PROSE = 40;

const empty: ApplicationInput = {
  name: "",
  email: "",
  company: "",
  based: "",
  website: "",
  stage: "",
  building: "",
  done: "",
  ask: "",
};

export function emptyApplication(): ApplicationInput {
  return { ...empty };
}

export function isApplicationInput(value: unknown): value is ApplicationInput {
  if (!value || typeof value !== "object") return false;
  return Object.keys(empty).every((key) => {
    const field = (value as Record<string, unknown>)[key];
    return typeof field === "string" && !field.includes("\0");
  });
}

export function validateApplication(
  input: ApplicationInput,
):
  | { ok: true; value: ValidApplication }
  | { ok: false; errors: Partial<Record<FieldName, string>> } {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const company = input.company.trim();
  const based = input.based.trim();
  const building = input.building.trim();
  const done = input.done.trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter a reply email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (company.length < 2) errors.company = "Please enter your company name.";
  if (based.length < 2) errors.based = "Please enter your location.";

  const website = normalizeWebsite(input.website);
  if (website === null) {
    errors.website = "Please enter a valid website URL, or leave this blank.";
  }

  if (!isStage(input.stage)) errors.stage = "Please select your current stage.";
  if (building.length < MIN_PROSE) {
    errors.building =
      "Tell us a bit more about what you are building (at least a few sentences).";
  }
  if (done.length < MIN_PROSE) {
    errors.done =
      "Tell us a bit more about your progress so far (at least a few sentences).";
  }
  if (!isAsk(input.ask)) errors.ask = "Please select how we can help.";

  for (const key of Object.keys(empty) as FieldName[]) {
    const limit = key === "building" || key === "done" ? 10000 : key === "website" ? 2048 : 320;
    if (input[key].length > limit) errors[key] = `Please use at most ${limit} characters.`;
  }

  if (
    Object.keys(errors).length > 0 ||
    website === null ||
    !isStage(input.stage) ||
    !isAsk(input.ask)
  ) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name,
      email,
      company,
      based,
      website,
      stage: input.stage,
      building,
      done,
      ask: input.ask,
    },
  };
}

export function formatApplication(application: ValidApplication): string {
  const lines = [
    "FUNDING NETWORK",
    "Application",
    "",
    `Founder: ${application.name}`,
    `Email: ${application.email}`,
    `Company: ${application.company}`,
    `Location: ${application.based}`,
    application.website ? `Website: ${application.website}` : null,
    `Stage: ${stageCopy[application.stage].title}`,
    `How we can help: ${askCopy[application.ask].title}`,
    "",
    "What I am building",
    application.building,
    "",
    "Traction & progress",
    application.done,
    "",
    "—",
    "Prepared for Funding Network",
    `In partnership with ${site.partner}`,
    site.domain,
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}

export function applicationMailto(application: ValidApplication): string {
  const subject = `Funding Network application — ${application.company}`;
  const body = formatApplication(application);
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function normalizeWebsite(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function isStage(value: string): value is Stage {
  return stages.some((stage) => stage === value);
}

function isAsk(value: string): value is Ask {
  return asks.some((ask) => ask === value);
}
