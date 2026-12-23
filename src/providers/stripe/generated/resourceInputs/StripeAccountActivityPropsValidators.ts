// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeAccountActivityPropsSchemaInputResourceInputProperties = {
  readonly account_details?: {
    readonly account?: string;
    readonly customer?: string;
    readonly data?: {
      readonly contact_email?: string;
      readonly defaults?: {
        readonly profile: {
          readonly business_url: string;
          readonly doing_business_as?: string;
          readonly product_description?: string;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly account_evaluation?: string;
  readonly login_attempt?: {
    readonly client_details: {
      readonly data?: {
        readonly ip: string;
        readonly referrer?: string;
        readonly user_agent?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly radar_session?: string;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly login_decision?: {
    readonly status: "allowed" | "blocked" | "restricted";
  } & { readonly [x: string]: Schema.Json };
  readonly occurred_at?: string;
  readonly registration_attempt?: {
    readonly client_details: {
      readonly data?: {
        readonly ip: string;
        readonly referrer?: string;
        readonly user_agent?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly radar_session?: string;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly registration_decision?: {
    readonly status: "allowed" | "blocked" | "restricted";
  } & { readonly [x: string]: Schema.Json };
  readonly type:
    | "login_attempt"
    | "login_decision"
    | "registration_attempt"
    | "registration_decision";
} & { readonly [x: string]: Schema.Json };

export const StripeAccountActivityPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      account_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account: Schema.optionalKey(
              Schema.String.annotate({
                description: "The v2 account ID of the account.",
              }),
            ),
            customer: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The v1 customer ID of the account, for users not yet migrated to v2 accounts.",
              }),
            ),
            data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  contact_email: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The account's contact email.",
                    }),
                  ),
                  defaults: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        profile: Schema.StructWithRest(
                          Schema.Struct({
                            business_url: Schema.String.annotate({
                              description: "The business URL.",
                            }),
                            doing_business_as: Schema.optionalKey(
                              Schema.String.annotate({
                                description: "Doing business as (DBA) name.",
                              }),
                            ),
                            product_description: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "Description of the account's product or service.",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ description: "Account profile data." }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "Default account settings." }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Inline account data for the activity.",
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
          description:
            "The account, customer, or inline account data associated with the activity.",
        }),
      ),
      account_evaluation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The account evaluation this activity is associated with, when applicable.",
        }),
      ),
      login_attempt: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            client_details: Schema.StructWithRest(
              Schema.Struct({
                data: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ip: Schema.String.annotate({
                        description:
                          "The IP address associated with the activity.",
                      }),
                      referrer: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The referrer associated with the activity.",
                        }),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The user agent associated with the activity.",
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
                    description:
                      "Raw client details for the activity, when a Radar session is not available.",
                  }),
                ),
                radar_session: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The Radar session ID capturing client details for the activity.",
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
              description: "Client details captured for the attempt.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details for the login attempt. Provide only when type is login_attempt.",
        }),
      ),
      login_decision: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Literals([
              "allowed",
              "blocked",
              "restricted",
            ]).annotate({
              description:
                "The action the merchant took following the evaluation.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details for the login decision. Provide only when type is login_decision.",
        }),
      ),
      occurred_at: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Timestamp at which the activity occurred. Defaults to the created time if not provided.",
          format: "date-time",
        }),
      ),
      registration_attempt: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            client_details: Schema.StructWithRest(
              Schema.Struct({
                data: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ip: Schema.String.annotate({
                        description:
                          "The IP address associated with the activity.",
                      }),
                      referrer: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The referrer associated with the activity.",
                        }),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The user agent associated with the activity.",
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
                    description:
                      "Raw client details for the activity, when a Radar session is not available.",
                  }),
                ),
                radar_session: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The Radar session ID capturing client details for the activity.",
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
              description: "Client details captured for the attempt.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details for the registration attempt. Provide only when type is registration_attempt.",
        }),
      ),
      registration_decision: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Literals([
              "allowed",
              "blocked",
              "restricted",
            ]).annotate({
              description:
                "The action the merchant took following the evaluation.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details for the registration decision. Provide only when type is registration_decision.",
        }),
      ),
      type: Schema.Literals([
        "login_attempt",
        "login_decision",
        "registration_attempt",
        "registration_decision",
      ]).annotate({ description: "The type of activity." }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );
