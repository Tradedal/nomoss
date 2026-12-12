// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeBillingConfigurationExportPropsSchemaInputResourceInputAlternatives =
  | "test"
  | "live";

export const StripeBillingConfigurationExportPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["test", "live"]);
