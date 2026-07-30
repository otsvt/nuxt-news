import type { InternalApi } from "nitropack/types";

export type News = InternalApi["/api/news"]["get"];
export type NewsSourceDomain = News[number]["source_domain"];

export type CorrectSourceQuery = NewsSourceDomain | null;
