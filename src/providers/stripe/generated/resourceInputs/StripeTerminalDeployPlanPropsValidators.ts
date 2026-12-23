// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties = {
  readonly description?: string;
  readonly device_asset_versions_to_install?: globalThis.ReadonlyArray<string>;
  readonly device_assets_to_uninstall?: globalThis.ReadonlyArray<string>;
  readonly device_deploy_group: string;
  readonly expand?: globalThis.ReadonlyArray<string>;
  readonly mandatory_update_configuration: {
    readonly deferred?: { readonly mandatory_at: number } & {
      readonly [x: string]: Schema.Json;
    };
    readonly immediate?: { readonly [x: string]: Schema.Json };
    readonly never?: { readonly [x: string]: Schema.Json };
    readonly type: "deferred" | "immediate" | "never";
  } & { readonly [x: string]: Schema.Json };
  readonly name?: string;
  readonly preferred_device_assets?: {
    readonly android_apk: { readonly default_launch_app?: string } & {
      readonly [x: string]: Schema.Json;
    };
  } & { readonly [x: string]: Schema.Json };
  readonly rollout_percentages?: globalThis.ReadonlyArray<number>;
};

export const StripeTerminalDeployPlanPropsSchemaInputResourceInputProperties =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Detailed explanation about changes introduced in the deploy plan",
      }).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    device_asset_versions_to_install: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "A list of IDs of DeviceAssetVersion objects to install.",
      }),
    ),
    device_assets_to_uninstall: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "A list of IDs of DeviceAsset objects to uninstall. Any version of this asset will be uninstalled.",
      }),
    ),
    device_deploy_group: Schema.String.annotate({
      description: "The ID of DeviceDeployGroup to deploy asset versions to",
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
    mandatory_update_configuration: Schema.StructWithRest(
      Schema.Struct({
        deferred: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              mandatory_at: Schema.Number.annotate({ format: "unix-time" })
                .check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "deferred_param" }),
        ),
        immediate: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ).annotate({ title: "empty_param_struct" }),
        ),
        never: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ).annotate({ title: "empty_param_struct" }),
        ),
        type: Schema.Literals(["deferred", "immediate", "never"]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "mandatory_update_configuration_v2_param",
      description:
        "An object representing when updates should be enforced. Set `type` to `immediate`, `deferred`, or `never`.",
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Brief explanation about changes introduced in the deploy plan",
      }).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    preferred_device_assets: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          android_apk: Schema.StructWithRest(
            Schema.Struct({
              default_launch_app: Schema.optionalKey(Schema.String),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "android_apk_param" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "preferred_device_assets_v2_param",
        description: "Preferred device assets to use for the deployment",
      }),
    ),
    rollout_percentages: Schema.optionalKey(
      Schema.Array(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ).annotate({
        description:
          "Percentages that deploy plan should go through during rollout",
      }),
    ),
  });
