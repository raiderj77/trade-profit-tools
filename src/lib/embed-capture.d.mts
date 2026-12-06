import type { CalculatorInputs, CalculatorResults } from "./calculator.mjs";

type Environment = Record<string, string | undefined>;

export interface EmbedHost {
  slug: string;
  name: string;
  origins: string[];
  notificationEmail: string | null;
}

export interface EmbedLead {
  name: string;
  email: string;
  company: string;
  phone: string;
  websiteUrl: string;
  niches: string;
  source: string;
  consent: boolean;
  metrics: CalculatorInputs;
}

export interface EmbedLeadRow {
  host_slug: string;
  name: string;
  email: string;
  company: string;
  phone: string | null;
  website_url: string | null;
  niches: string | null;
  metrics: CalculatorInputs;
  results: CalculatorResults | Record<string, never>;
  consent: boolean;
  is_test: boolean;
  source: string;
}

export interface EmbedStoreResult {
  stored: boolean;
  ordinal: number | null;
  routed: boolean;
}

export const EMBED_HOSTS: readonly EmbedHost[];

export function getEmbedHost(value: unknown): EmbedHost | null;
export function embedFrameAncestors(): string;
export function embedCaptureConfigured(environment: Environment): boolean;
export function embedFormsEnabled(environment: Environment): boolean;
export function isRoutedOrdinal(ordinal: unknown): boolean;
export function getHostNotificationEmail(
  host: EmbedHost | null,
  environment: Environment,
): string | null;
export function embedRoutingEndpoint(
  endpoint: string | undefined,
): string | null;
export function buildEmbedLeadRow(args: {
  host: EmbedHost;
  lead: EmbedLead;
  results: CalculatorResults | Record<string, never>;
  isTest?: boolean;
}): EmbedLeadRow;
export function insertEmbedLead(
  environment: Environment,
  row: EmbedLeadRow,
  fetchImpl?: typeof fetch,
): Promise<EmbedStoreResult>;
