// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives =
  | ({ readonly enabled: boolean } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeTerminalConfigurationPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1 =
  | ({ readonly enabled: boolean } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2 =
  | ({ readonly admin_menu_passcode?: string | "" } & {
      readonly [x: string]: Schema.Json;
    })
  | "";
export type StripeTerminalConfigurationPropsSchemaInputResourceInputProperties =
  { readonly end_hour: number; readonly start_hour: number } & {
    readonly [x: string]: Schema.Json;
  };
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3 =
  | ({
      readonly aed?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly aud?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly cad?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly chf?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly czk?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly dkk?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly eur?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly gbp?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly gip?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly hkd?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly huf?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly jpy?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly mxn?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly myr?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly nok?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly nzd?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly pln?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly ron?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly sek?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly sgd?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly usd?: {
        readonly fixed_amounts?: globalThis.ReadonlyArray<number>;
        readonly percentages?: globalThis.ReadonlyArray<number>;
        readonly smart_tip_threshold?: number;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4 =
  | ({
      readonly enterprise_eap_peap?: {
        readonly ca_certificate_file?: string;
        readonly password: string;
        readonly ssid: string;
        readonly username: string;
      } & { readonly [x: string]: Schema.Json };
      readonly enterprise_eap_tls?: {
        readonly ca_certificate_file?: string;
        readonly client_certificate_file: string;
        readonly private_key_file: string;
        readonly private_key_file_password?: string;
        readonly ssid: string;
      } & { readonly [x: string]: Schema.Json };
      readonly personal_psk?: {
        readonly password: string;
        readonly ssid: string;
      } & { readonly [x: string]: Schema.Json };
      readonly type:
        | "enterprise_eap_peap"
        | "enterprise_eap_tls"
        | "personal_psk";
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;

export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({ title: "cellular" }),
    Schema.Literal(""),
  ]).annotate({ description: "Configuration for cellular connectivity." });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({ title: "offline" }),
    Schema.Literal(""),
  ]).annotate({
    description: "Configurations for collecting transactions offline.",
  });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        admin_menu_passcode: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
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
    ).annotate({ title: "reader_security" }),
    Schema.Literal(""),
  ]).annotate({ description: "Configurations for reader security settings." });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      end_hour: Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      start_hour: Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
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
    title: "reboot_window",
    description:
      "Reboot time settings for readers. that support customized reboot time configuration.",
  });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        aed: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        aud: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        cad: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        chf: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        czk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        dkk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        eur: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        gbp: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        gip: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        hkd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        huf: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        jpy: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        mxn: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        myr: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        nok: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        nzd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        pln: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        ron: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        sek: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        sgd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
        usd: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              fixed_amounts: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(99999999).annotate({
                      expected: "a value less than or equal to 99999999",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              percentages: Schema.optionalKey(
                Schema.Array(
                  Schema.Int.check(
                    Schema.isLessThanOrEqualTo(100).annotate({
                      expected: "a value less than or equal to 100",
                    }),
                  ),
                )
                  .check(
                    Schema.isMinLength(3).annotate({
                      expected: "a value with a length of at least 3",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(3).annotate({
                      expected: "a value with a length of at most 3",
                    }),
                  ),
              ),
              smart_tip_threshold: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999).annotate({
                    expected: "a value less than or equal to 99999999",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_specific_config" }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "tipping" }),
    Schema.Literal(""),
  ]).annotate({
    description:
      "Tipping configurations for readers that support on-reader tips.",
  });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        enterprise_eap_peap: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ca_certificate_file: Schema.optionalKey(Schema.String),
              password: Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
              ssid: Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
              username: Schema.String.check(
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
          ).annotate({ title: "enterprise_peap_config" }),
        ),
        enterprise_eap_tls: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              ca_certificate_file: Schema.optionalKey(Schema.String),
              client_certificate_file: Schema.String,
              private_key_file: Schema.String,
              private_key_file_password: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              ssid: Schema.String.check(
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
          ).annotate({ title: "enterprise_tls_config" }),
        ),
        personal_psk: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              password: Schema.String.check(
                Schema.isMinCodePoints(8).annotate({
                  expected: "a string with at least 8 code points",
                }),
              ).check(
                Schema.isMaxCodePoints(63).annotate({
                  expected: "a string with at most 63 code points",
                }),
              ),
              ssid: Schema.String.check(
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
          ).annotate({ title: "personal_psk_config" }),
        ),
        type: Schema.Literals([
          "enterprise_eap_peap",
          "enterprise_eap_tls",
          "personal_psk",
        ]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "wifi" }),
    Schema.Literal(""),
  ]).annotate({
    description: "Configurations for connecting to a WiFi network.",
  });
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_7 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_9 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_10 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_11 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_12 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_13 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeTerminalConfigurationPropsSchemaInputResourceInputAlternatives_14 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
