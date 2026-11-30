// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "../../../../../core/resource/model.js";
import { StripeTerminalConfigurationResourceSchema } from "./StripeTerminalConfigurationPropsSchema.js";
import {
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13,
  StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14,
  StripeTerminalConfigurationPropsSchemaInputResourceInputItems,
  StripeTerminalConfigurationPropsSchemaInputResourceInputProperties,
} from "./StripeTerminalConfigurationPropsValidators.js";

export type StripeTerminalConfigurationPropsEntity = {
  readonly bbpos_wisepad3?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5;
  };
  readonly bbpos_wisepos_e?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6;
  };
  readonly cellular?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeTerminalConfigurationPropsSchemaInputResourceInputItems;
  readonly name?: string;
  readonly offline?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1;
  readonly reader_security?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2;
  readonly reboot_window?: StripeTerminalConfigurationPropsSchemaInputResourceInputProperties;
  readonly stripe_s700?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7;
  };
  readonly stripe_s710?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8;
  };
  readonly stripe_t600?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9;
  };
  readonly tipping?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3;
  readonly verifone_m425?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10;
  };
  readonly verifone_p400?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11;
  };
  readonly verifone_p630?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12;
  };
  readonly verifone_ux700?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13;
  };
  readonly verifone_v660p?: {
    readonly splashscreen?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14;
  };
  readonly wifi?: StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4;
};

export const StripeTerminalConfigurationPropsEntitySchema =
  annotateResourceSchema(
    Schema.Struct({
      bbpos_wisepad3: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            splashscreen: Schema.optionalKey(
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13,
              ]),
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
              StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14,
              ]),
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
