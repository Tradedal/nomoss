// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties =
  {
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
    readonly expand?: globalThis.ReadonlyArray<string>;
    readonly is_default?: boolean;
    readonly name: string;
  };

export const StripeTerminalDeviceDeployGroupPropsSchemaInputResourceInputProperties =
  Schema.Struct({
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
      description:
        "List of compatible device types for this device deploy group.",
    }),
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
    is_default: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether or not this is the default device deploy group.",
      }),
    ),
    name: Schema.String.annotate({
      description: "Name of the device deploy group.",
    }).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  });
