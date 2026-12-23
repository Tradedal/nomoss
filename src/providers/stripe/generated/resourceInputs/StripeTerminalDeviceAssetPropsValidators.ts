// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties = {
  readonly android_apk?: { readonly package_name: string } & {
    readonly [x: string]: Schema.Json;
  };
  readonly expand?: globalThis.ReadonlyArray<string>;
  readonly name: string;
  readonly type: "android_apk";
};

export const StripeTerminalDeviceAssetPropsSchemaInputResourceInputProperties =
  Schema.Struct({
    android_apk: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          package_name: Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "android_apk",
        description:
          "Metadata about the DeviceAsset if the type is android_apk",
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
    name: Schema.String.annotate({
      description: "Name of this DeviceAsset",
    }).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    type: Schema.Literal("android_apk").annotate({
      description: "Type of this DeviceAsset",
    }),
  });
