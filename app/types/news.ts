import type { InternalApi } from "nitropack/types";

export type NewsResponse = InternalApi["/api/news"]["get"];
export type News = NewsResponse["news"];
export type NewsSourceDomain = News[number]["source_domain"];
export type CorrectSourceQuery = NewsSourceDomain | null;
