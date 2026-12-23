// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeAccountEvaluationPropsSchemaInputResourceInputProperties = {
  readonly account_activity_details?: {
    readonly account_activity?: string;
    readonly data?: {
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
      readonly type: "login_attempt" | "registration_attempt";
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly account_details: {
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
      readonly identity?: {
        readonly business_details: { readonly registered_name?: string } & {
          readonly [x: string]: Schema.Json;
        };
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly requested_signals: globalThis.ReadonlyArray<
    "fraudulent_website" | "user_account_sharing" | "user_multi_accounting"
  >;
} & { readonly [x: string]: Schema.Json };

export const StripeAccountEvaluationPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      account_activity_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_activity: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The ID of an existing account activity to associate with the evaluation.",
              }),
            ),
            data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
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
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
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
                          description:
                            "Client details captured for the attempt.",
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
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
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
                          description:
                            "Client details captured for the attempt.",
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
                  type: Schema.Literals([
                    "login_attempt",
                    "registration_attempt",
                  ]).annotate({
                    description: "The type of activity reported inline.",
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
                  "Inline activity data used to create a new account activity for the evaluation.",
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
          description: "Account activity to record alongside this evaluation.",
        }),
      ),
      account_details: Schema.StructWithRest(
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
                identity: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      business_details: Schema.StructWithRest(
                        Schema.Struct({
                          registered_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Registered business name.",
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
                        description: "Business details for identity data.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ description: "Identity data." }),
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
                "Inline account data to evaluate without creating a v2 account.",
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
          "The account, customer, or inline account data to evaluate.",
      }),
      requested_signals: Schema.Array(
        Schema.Literals([
          "fraudulent_website",
          "user_account_sharing",
          "user_multi_accounting",
        ]),
      ).annotate({ description: "List of signals to evaluate." }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );
