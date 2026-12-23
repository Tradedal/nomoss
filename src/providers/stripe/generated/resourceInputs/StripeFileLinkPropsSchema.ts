// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeFileLinkPropsSchemaInputResourceInputAlternatives,
  StripeFileLinkPropsSchemaInputResourceInputItems,
} from "./StripeFileLinkPropsValidators.js";

export type StripeFileLinkProps = {
  readonly expand?: StripeFileLinkPropsSchemaInputResourceInputItems;
  readonly expires_at?: number;
  readonly file: string;
  readonly metadata?: StripeFileLinkPropsSchemaInputResourceInputAlternatives;
};

export const StripeFileLinkResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "stripe",
    service: "billing",
    resource: "file-link",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/FileLinkId"],
  },
);
export const StripeFileLinkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    expand: Schema.optionalKey(
      StripeFileLinkPropsSchemaInputResourceInputItems,
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The link isn't usable after this future timestamp.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    file: Schema.String.annotate({
      description:
        "The ID of the file. The file's `purpose` must be one of the following: `business_icon`, `business_logo`, `customer_signature`, `dispute_evidence`, `finance_report_run`, `financial_account_statement`, `identity_document_downloadable`, `issuing_regulatory_reporting`, `pci_document`, `selfie`, `sigma_scheduled_query`, `tax_document_user_upload`, `terminal_android_apk`, or `terminal_reader_splashscreen`.",
    }).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    metadata: Schema.optionalKey(
      StripeFileLinkPropsSchemaInputResourceInputAlternatives,
    ),
  }),
  StripeFileLinkResourceSchema,
);
