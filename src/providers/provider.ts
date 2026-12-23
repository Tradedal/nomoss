import { Schema } from "effect";

export const ProviderIdSchema = Schema.Literals(["aws", "stripe", "file"]);

export type ProviderId = Schema.Schema.Type<typeof ProviderIdSchema>;
