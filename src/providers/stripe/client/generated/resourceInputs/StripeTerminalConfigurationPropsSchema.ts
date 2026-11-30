// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import {
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4,
  StripeTerminalConfigurationPropsSchemaInputResourceInputItems,
  StripeTerminalConfigurationPropsSchemaInputResourceInputProperties,
} from "./StripeTerminalConfigurationPropsValidators.js";

export type StripeTerminalConfigurationProps = {
  readonly bbpos_wisepad3?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly bbpos_wisepos_e?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly cellular?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeTerminalConfigurationPropsSchemaInputResourceInputItems;
  readonly name?: string;
  readonly offline?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1;
  readonly reader_security?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2;
  readonly reboot_window?: StripeTerminalConfigurationPropsSchemaInputResourceInputProperties;
  readonly stripe_s700?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly stripe_s710?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly stripe_t600?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly tipping?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3;
  readonly verifone_m425?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly verifone_p400?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly verifone_p630?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly verifone_ux700?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly verifone_v660p?: { readonly splashscreen?: string | "" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly wifi?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4;
};

export const StripeTerminalConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "terminal-configuration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TerminalConfigurationId"],
  });
export const StripeTerminalConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    bbpos_wisepad3: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "bbpos_wise_pad3",
        description:
          "An object containing device type specific settings for BBPOS WisePad 3 readers.",
      }),
    ),
    bbpos_wisepos_e: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "bbpos_wise_pose",
        description:
          "An object containing device type specific settings for BBPOS WisePOS E readers.",
      }),
    ),
    cellular: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives,
    ),
    expand: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputItems,
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of the configuration",
      }).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    offline: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1,
    ),
    reader_security: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2,
    ),
    reboot_window: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputProperties,
    ),
    stripe_s700: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "stripe_s700",
        description:
          "An object containing device type specific settings for Stripe S700 readers.",
      }),
    ),
    stripe_s710: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "stripe_s710",
        description:
          "An object containing device type specific settings for Stripe S710 readers.",
      }),
    ),
    stripe_t600: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "stripe_t600",
        description:
          "An object containing device type specific settings for Stripe T600 readers.",
      }),
    ),
    tipping: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3,
    ),
    verifone_m425: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "verifone_m425",
        description:
          "An object containing device type specific settings for Verifone M425 readers.",
      }),
    ),
    verifone_p400: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "verifone_p400",
        description:
          "An object containing device type specific settings for Verifone P400 readers.",
      }),
    ),
    verifone_p630: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "verifone_p630",
        description:
          "An object containing device type specific settings for Verifone P630 readers.",
      }),
    ),
    verifone_ux700: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "verifone_ux700",
        description:
          "An object containing device type specific settings for Verifone UX700 readers.",
      }),
    ),
    verifone_v660p: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "verifone_v660p",
        description:
          "An object containing device type specific settings for Verifone V660p readers.",
      }),
    ),
    wifi: Schema.optionalKey(
      StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4,
    ),
  }),
  StripeTerminalConfigurationResourceSchema,
);
