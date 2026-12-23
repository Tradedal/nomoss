// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties =
  {
    readonly app_review?: { readonly instructions?: string | "" } & {
      readonly [x: string]: Schema.Json;
    };
    readonly compatible_device_types: globalThis.ReadonlyArray<
      | "stripe_s700"
      | "stripe_s700_devkit"
      | "stripe_s710"
      | "stripe_s710_devkit"
      | "stripe_t600"
      | "stripe_t600_devkit"
      | "verifone_ux700"
      | "verifone_ux700_devkit"
      | "verifone_v660p"
      | "verifone_v660p_devkit"
    >;
    readonly device_asset: string;
    readonly expand?: globalThis.ReadonlyArray<string>;
    readonly file: string;
  };

export const StripeTerminalDeviceAssetVersionPropsSchemaInputResourceInputProperties =
  Schema.Struct({
    app_review: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          instructions: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isMaxCodePoints(2000).annotate({
                  expected: "a string with at most 2000 code points",
                }),
              ),
              Schema.Literal(""),
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "app_review",
        description: "Field that contains app review related data",
      }),
    ),
    compatible_device_types: Schema.Array(
      Schema.Literals([
        "stripe_s700",
        "stripe_s700_devkit",
        "stripe_s710",
        "stripe_s710_devkit",
        "stripe_t600",
        "stripe_t600_devkit",
        "verifone_ux700",
        "verifone_ux700_devkit",
        "verifone_v660p",
        "verifone_v660p_devkit",
      ]),
    ).annotate({
      description: "List of compatible device types for this object",
    }),
    device_asset: Schema.String.annotate({
      description: "ID of this object's DeviceAsset",
    }).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    file: Schema.String.annotate({
      description: "ID of File object used to create this object",
    }),
  });
