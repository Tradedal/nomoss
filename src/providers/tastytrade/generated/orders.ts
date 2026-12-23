import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type ComplexOrder = {
  readonly id?: string;
  readonly "account-number"?: string;
  readonly "ratio-price-comparator"?: string;
  readonly "ratio-price-is-threshold-based-on-notional"?: boolean;
  readonly "ratio-price-threshold"?: string;
  readonly "terminal-at"?: string;
  readonly type?: string;
  readonly "related-orders"?: globalThis.ReadonlyArray<
    {
      readonly id?: string;
      readonly "complex-order-id"?: string;
      readonly "complex-order-tag"?: string;
      readonly "replaces-order-id"?: string;
      readonly "replacing-order-id"?: string;
      readonly status?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly orders?: globalThis.ReadonlyArray<
    {
      readonly id?: string;
      readonly "account-number"?: string;
      readonly "cancel-user-id"?: string;
      readonly "cancel-username"?: string;
      readonly cancellable?: boolean;
      readonly "cancelled-at"?: string;
      readonly "cancelled-size"?: string;
      readonly "complex-order-id"?: string;
      readonly "complex-order-tag"?: string;
      readonly "contingent-status"?: string;
      readonly editable?: boolean;
      readonly edited?: boolean;
      readonly "external-identifier"?: string;
      readonly "global-request-id"?: string;
      readonly "gtc-date"?: string;
      readonly "in-flight-at"?: string;
      readonly "leg-count"?: string;
      readonly "live-at"?: string;
      readonly "order-type"?: string;
      readonly "preflight-id"?: string;
      readonly price?: string;
      readonly "price-effect"?: string;
      readonly "received-at"?: string;
      readonly "reject-reason"?: string;
      readonly "replaces-order-id"?: string;
      readonly "replacing-order-id"?: string;
      readonly size?: string;
      readonly source?: string;
      readonly status?: string;
      readonly "stop-trigger"?: string;
      readonly "terminal-at"?: string;
      readonly "time-in-force"?: string;
      readonly "underlying-instrument-type"?: string;
      readonly "underlying-symbol"?: string;
      readonly "updated-at"?: string;
      readonly "user-id"?: string;
      readonly username?: string;
      readonly value?: string;
      readonly "value-effect"?: string;
      readonly legs?: globalThis.ReadonlyArray<
        {
          readonly action?: string;
          readonly "instrument-type"?: string;
          readonly quantity?: string;
          readonly "remaining-quantity"?: string;
          readonly symbol?: string;
          readonly fills?: globalThis.ReadonlyArray<
            {
              readonly "destination-venue"?: string;
              readonly "ext-exec-id"?: string;
              readonly "ext-group-fill-id"?: string;
              readonly "fill-id"?: string;
              readonly "fill-price"?: string;
              readonly "filled-at"?: string;
              readonly quantity?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly "order-rule"?: {
        readonly "cancel-at"?: string;
        readonly "cancelled-at"?: string;
        readonly "route-after"?: string;
        readonly "routed-at"?: string;
        readonly "order-conditions"?: globalThis.ReadonlyArray<
          {
            readonly id?: string;
            readonly action?: string;
            readonly comparator?: string;
            readonly indicator?: string;
            readonly "instrument-type"?: string;
            readonly "is-threshold-based-on-notional"?: boolean;
            readonly symbol?: string;
            readonly threshold?: string;
            readonly "triggered-at"?: string;
            readonly "triggered-value"?: string;
            readonly "price-components"?: globalThis.ReadonlyArray<
              {
                readonly "instrument-type"?: string;
                readonly quantity?: string;
                readonly "quantity-direction"?: string;
                readonly symbol?: string;
              } & { readonly [x: string]: Schema.Json }
            >;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "trigger-order"?: {
    readonly id?: string;
    readonly "account-number"?: string;
    readonly "cancel-user-id"?: string;
    readonly "cancel-username"?: string;
    readonly cancellable?: boolean;
    readonly "cancelled-at"?: string;
    readonly "cancelled-size"?: string;
    readonly "complex-order-id"?: string;
    readonly "complex-order-tag"?: string;
    readonly "contingent-status"?: string;
    readonly editable?: boolean;
    readonly edited?: boolean;
    readonly "external-identifier"?: string;
    readonly "global-request-id"?: string;
    readonly "gtc-date"?: string;
    readonly "in-flight-at"?: string;
    readonly "leg-count"?: string;
    readonly "live-at"?: string;
    readonly "order-type"?: string;
    readonly "preflight-id"?: string;
    readonly price?: string;
    readonly "price-effect"?: string;
    readonly "received-at"?: string;
    readonly "reject-reason"?: string;
    readonly "replaces-order-id"?: string;
    readonly "replacing-order-id"?: string;
    readonly size?: string;
    readonly source?: string;
    readonly status?: string;
    readonly "stop-trigger"?: string;
    readonly "terminal-at"?: string;
    readonly "time-in-force"?: string;
    readonly "underlying-instrument-type"?: string;
    readonly "underlying-symbol"?: string;
    readonly "updated-at"?: string;
    readonly "user-id"?: string;
    readonly username?: string;
    readonly value?: string;
    readonly "value-effect"?: string;
    readonly legs?: globalThis.ReadonlyArray<
      {
        readonly action?: string;
        readonly "instrument-type"?: string;
        readonly quantity?: string;
        readonly "remaining-quantity"?: string;
        readonly symbol?: string;
        readonly fills?: globalThis.ReadonlyArray<
          {
            readonly "destination-venue"?: string;
            readonly "ext-exec-id"?: string;
            readonly "ext-group-fill-id"?: string;
            readonly "fill-id"?: string;
            readonly "fill-price"?: string;
            readonly "filled-at"?: string;
            readonly quantity?: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "order-rule"?: {
      readonly "cancel-at"?: string;
      readonly "cancelled-at"?: string;
      readonly "route-after"?: string;
      readonly "routed-at"?: string;
      readonly "order-conditions"?: globalThis.ReadonlyArray<
        {
          readonly id?: string;
          readonly action?: string;
          readonly comparator?: string;
          readonly indicator?: string;
          readonly "instrument-type"?: string;
          readonly "is-threshold-based-on-notional"?: boolean;
          readonly symbol?: string;
          readonly threshold?: string;
          readonly "triggered-at"?: string;
          readonly "triggered-value"?: string;
          readonly "price-components"?: globalThis.ReadonlyArray<
            {
              readonly "instrument-type"?: string;
              readonly quantity?: string;
              readonly "quantity-direction"?: string;
              readonly symbol?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const ComplexOrder = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unique identifier of the complex order. Use it (not a component or trigger order id) to fetch or cancel the complex order.",
        examples: ["2000010530"],
      }),
    ),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number the complex order belongs to.",
        examples: ["5WX01234"],
      }),
    ),
    "ratio-price-comparator": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For PAIRS orders, how the ratio price is compared against the threshold: `gte` or `lte`.",
        examples: ["lte"],
      }),
    ),
    "ratio-price-is-threshold-based-on-notional": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "For PAIRS orders, whether the threshold comparison is in notional value rather than price.",
        examples: [false],
      }),
    ),
    "ratio-price-threshold": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For PAIRS orders, the ratio price threshold that triggers the trade. Serialized as a JSON string decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.25"],
        format: "decimal",
      }),
    ),
    "terminal-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Timestamp when the complex order reached a terminal state, if applicable.",
        examples: ["2024-07-31T16:50:23.417+00:00"],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The complex order strategy: `OTOCO`, `OCO`, `OTO`, or `PAIRS`.",
        examples: ["OTOCO"],
      }),
    ),
    "related-orders": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
            "complex-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "complex-order-tag": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "replaces-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "replacing-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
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
            "Non-current orders. This includes replaced orders, unfilled orders, and terminal orders.",
        }),
      ),
    ),
    orders: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
            "account-number": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "cancel-user-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "cancel-username": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            cancellable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: "" }),
            ),
            "cancelled-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "cancelled-size": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "complex-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "complex-order-tag": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "contingent-status": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            editable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: "" }),
            ),
            edited: Schema.optionalKey(
              Schema.Boolean.annotate({ description: "" }),
            ),
            "external-identifier": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "global-request-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "gtc-date": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date" }),
            ),
            "in-flight-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "leg-count": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "live-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "order-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            price: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "price-effect": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "received-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "reject-reason": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "replaces-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "replacing-order-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            size: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            source: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "stop-trigger": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "terminal-at": Schema.optionalKey(
              Schema.String.annotate({ description: "", format: "date-time" }),
            ),
            "time-in-force": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "underlying-instrument-type": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "underlying-symbol": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "updated-at": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "user-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "value-effect": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            legs: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    action: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "instrument-type": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    quantity: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    "remaining-quantity": Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    symbol: Schema.optionalKey(
                      Schema.String.annotate({ description: "" }),
                    ),
                    fills: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            "destination-venue": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "ext-exec-id": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "ext-group-fill-id": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "fill-id": Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                            "fill-price": Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Decimal value serialized as a JSON string (e.g. "150.25").',
                                format: "decimal",
                              }),
                            ),
                            "filled-at": Schema.optionalKey(
                              Schema.String.annotate({
                                description: "",
                                format: "date-time",
                              }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.String.annotate({ description: "" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ description: "" }),
                      ),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "" }),
              ),
            ),
            "order-rule": Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  "cancel-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "cancelled-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "route-after": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "routed-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "order-conditions": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          action: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          comparator: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          indicator: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "instrument-type": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "is-threshold-based-on-notional": Schema.optionalKey(
                            Schema.Boolean.annotate({ description: "" }),
                          ),
                          symbol: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          threshold: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Decimal value serialized as a JSON string (e.g. "150.25").',
                              format: "decimal",
                            }),
                          ),
                          "triggered-at": Schema.optionalKey(
                            Schema.String.annotate({
                              description: "",
                              format: "date-time",
                            }),
                          ),
                          "triggered-value": Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Decimal value serialized as a JSON string (e.g. "150.25").',
                              format: "decimal",
                            }),
                          ),
                          "price-components": Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  "instrument-type": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  quantity: Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  "quantity-direction": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  symbol: Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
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
                              ).annotate({ description: "" }),
                            ),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ description: "" }),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ description: "" }),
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
            "Orders with complex-order-tag: '<type>::order'. For example, 'OTO::order' for OTO complex orders.",
        }),
      ),
    ),
    "trigger-order": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "account-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "cancel-user-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "cancel-username": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          cancellable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "cancelled-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "cancelled-size": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "complex-order-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "complex-order-tag": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "contingent-status": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          editable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          edited: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "external-identifier": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "global-request-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "gtc-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "in-flight-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "leg-count": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "live-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "order-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "preflight-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "price-effect": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "received-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "reject-reason": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "replaces-order-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "replacing-order-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          size: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "stop-trigger": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "terminal-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "time-in-force": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "underlying-instrument-type": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "underlying-symbol": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "updated-at": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "user-id": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "value-effect": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          legs: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "instrument-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  quantity: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "remaining-quantity": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  fills: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "destination-venue": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "ext-exec-id": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "ext-group-fill-id": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "fill-id": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "fill-price": Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Decimal value serialized as a JSON string (e.g. "150.25").',
                              format: "decimal",
                            }),
                          ),
                          "filled-at": Schema.optionalKey(
                            Schema.String.annotate({
                              description: "",
                              format: "date-time",
                            }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ description: "" }),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ description: "" }),
            ),
          ),
          "order-rule": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                "cancel-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "cancelled-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "route-after": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "routed-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "order-conditions": Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        action: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        comparator: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        indicator: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "instrument-type": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "is-threshold-based-on-notional": Schema.optionalKey(
                          Schema.Boolean.annotate({ description: "" }),
                        ),
                        symbol: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        threshold: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                        ),
                        "triggered-at": Schema.optionalKey(
                          Schema.String.annotate({
                            description: "",
                            format: "date-time",
                          }),
                        ),
                        "triggered-value": Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                        ),
                        "price-components": Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                "instrument-type": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                quantity: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "quantity-direction": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                symbol: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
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
                            ).annotate({ description: "" }),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "" }),
                  ),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ description: "" }),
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
          "Order with complex-order-tag: '<type>::trigger-order'. For example, 'OTO::trigger-order for OTO complex orders.",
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
    "A complex (bracket) order that groups one or more component orders, and optionally a trigger order, into a single strategy. The strategy `type` is one of `OTOCO`, `OCO`, `OTO`, or `PAIRS` (`BLAST` is deprecated). For OTOCO and OTO orders the trigger order routes immediately and the remaining orders stay `Contingent` until it fills.",
  identifier: "ComplexOrder",
});

export type PostAccountsAccountNumberComplexOrders = {
  readonly orders: globalThis.ReadonlyArray<
    {
      readonly "gtc-date"?: string;
      readonly "order-type":
        | "Limit"
        | "Market"
        | "Marketable Limit"
        | "Notional Market"
        | "Stop"
        | "Stop Limit";
      readonly "stop-trigger": string;
      readonly "time-in-force":
        | "Day"
        | "Ext"
        | "Ext Overnight"
        | "GTC"
        | "GTC Ext"
        | "GTC Ext Overnight"
        | "GTD"
        | "IOC";
      readonly price?: string;
      readonly "price-effect": "Credit" | "Debit";
      readonly value?: string;
      readonly "value-effect": "Credit" | "Debit";
      readonly "automated-source"?: boolean;
      readonly "external-identifier"?: string;
      readonly "partition-key"?: string;
      readonly "preflight-id"?: string;
      readonly source?: string;
      readonly legs: globalThis.ReadonlyArray<
        {
          readonly action:
            | "Allocate"
            | "Buy"
            | "Buy to Close"
            | "Buy to Open"
            | "Sell"
            | "Sell to Close"
            | "Sell to Open";
          readonly "instrument-type":
            | "Cryptocurrency"
            | "Equity"
            | "Equity Option"
            | "Event Contract"
            | "Fixed Income Security"
            | "Future"
            | "Future Option"
            | "Liquidity Pool";
          readonly quantity?: string;
          readonly symbol: string;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly rules?: {
        readonly "cancel-at"?: string;
        readonly conditions?: globalThis.ReadonlyArray<
          {
            readonly action: "cancel" | "route";
            readonly "instrument-type"?:
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly symbol?: string;
            readonly comparator: "gte" | "lte";
            readonly indicator: "last" | "nat";
            readonly threshold: string;
            readonly "price-components"?: globalThis.ReadonlyArray<
              {
                readonly "instrument-type":
                  | "Bond"
                  | "Cryptocurrency"
                  | "Currency Pair"
                  | "Equity"
                  | "Equity Offering"
                  | "Equity Option"
                  | "Event Contract"
                  | "Fixed Income Security"
                  | "Future"
                  | "Future Option"
                  | "Index"
                  | "Liquidity Pool"
                  | "Unknown"
                  | "Warrant";
                readonly quantity: string;
                readonly "quantity-direction": "Long" | "Short";
                readonly symbol: string;
              } & { readonly [x: string]: Schema.Json }
            >;
          } & { readonly [x: string]: Schema.Json }
        >;
        readonly "route-after"?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly "advanced-instructions"?: {
        readonly "strict-position-effect-validation"?: boolean;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly type: "BLAST" | "OCO" | "OTO" | "OTOCO" | "PAIRS";
  readonly "trigger-order"?: {
    readonly "gtc-date"?: string;
    readonly "order-type":
      | "Limit"
      | "Market"
      | "Marketable Limit"
      | "Notional Market"
      | "Stop"
      | "Stop Limit";
    readonly "stop-trigger": string;
    readonly "time-in-force":
      | "Day"
      | "Ext"
      | "Ext Overnight"
      | "GTC"
      | "GTC Ext"
      | "GTC Ext Overnight"
      | "GTD"
      | "IOC";
    readonly price?: string;
    readonly "price-effect": "Credit" | "Debit";
    readonly value?: string;
    readonly "value-effect": "Credit" | "Debit";
    readonly "automated-source"?: boolean;
    readonly "external-identifier"?: string;
    readonly "partition-key"?: string;
    readonly "preflight-id"?: string;
    readonly source?: string;
    readonly legs: globalThis.ReadonlyArray<
      {
        readonly action:
          | "Allocate"
          | "Buy"
          | "Buy to Close"
          | "Buy to Open"
          | "Sell"
          | "Sell to Close"
          | "Sell to Open";
        readonly "instrument-type":
          | "Cryptocurrency"
          | "Equity"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Liquidity Pool";
        readonly quantity?: string;
        readonly symbol: string;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly rules?: {
      readonly "cancel-at"?: string;
      readonly conditions?: globalThis.ReadonlyArray<
        {
          readonly action: "cancel" | "route";
          readonly "instrument-type"?:
            | "Bond"
            | "Cryptocurrency"
            | "Currency Pair"
            | "Equity"
            | "Equity Offering"
            | "Equity Option"
            | "Event Contract"
            | "Fixed Income Security"
            | "Future"
            | "Future Option"
            | "Index"
            | "Liquidity Pool"
            | "Unknown"
            | "Warrant";
          readonly symbol?: string;
          readonly comparator: "gte" | "lte";
          readonly indicator: "last" | "nat";
          readonly threshold: string;
          readonly "price-components"?: globalThis.ReadonlyArray<
            {
              readonly "instrument-type":
                | "Bond"
                | "Cryptocurrency"
                | "Currency Pair"
                | "Equity"
                | "Equity Offering"
                | "Equity Option"
                | "Event Contract"
                | "Fixed Income Security"
                | "Future"
                | "Future Option"
                | "Index"
                | "Liquidity Pool"
                | "Unknown"
                | "Warrant";
              readonly quantity: string;
              readonly "quantity-direction": "Long" | "Short";
              readonly symbol: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly "route-after"?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly "advanced-instructions"?: {
      readonly "strict-position-effect-validation"?: boolean;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly "ratio-price-comparator"?: "gte" | "lte";
  readonly "ratio-price-is-threshold-based-on-notional"?: boolean;
  readonly "ratio-price-threshold"?: string;
  readonly source?: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders = Schema.StructWithRest(
  Schema.Struct({
    orders: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          "gtc-date": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
              format: "date",
            }),
          ),
          "order-type": Schema.Literals([
            "Limit",
            "Market",
            "Marketable Limit",
            "Notional Market",
            "Stop",
            "Stop Limit",
          ]).annotate({
            description:
              "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
          }),
          "stop-trigger": Schema.String.annotate({
            description:
              'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
            format: "decimal",
          }),
          "time-in-force": Schema.Literals([
            "Day",
            "Ext",
            "Ext Overnight",
            "GTC",
            "GTC Ext",
            "GTC Ext Overnight",
            "GTD",
            "IOC",
          ]).annotate({
            description:
              "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
          }),
          price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "price-effect": Schema.Literals(["Credit", "Debit"]).annotate({
            description:
              "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
          }),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "value-effect": Schema.Literals(["Credit", "Debit"]).annotate({
            description:
              "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
          }),
          "automated-source": Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If the order was placed from an automated source",
              default: false,
            }),
          ),
          "external-identifier": Schema.optionalKey(
            Schema.String.annotate({
              description: "External identifier for the order",
            }),
          ),
          "partition-key": Schema.optionalKey(
            Schema.String.annotate({ description: "Account partition key" }),
          ),
          "preflight-id": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Transient order identifier used for matching preflight errors to an individual order",
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source the order is coming from",
            }),
          ),
          legs: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                action: Schema.Literals([
                  "Allocate",
                  "Buy",
                  "Buy to Close",
                  "Buy to Open",
                  "Sell",
                  "Sell to Close",
                  "Sell to Open",
                ]).annotate({
                  description:
                    "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
                }),
                "instrument-type": Schema.Literals([
                  "Cryptocurrency",
                  "Equity",
                  "Equity Option",
                  "Event Contract",
                  "Fixed Income Security",
                  "Future",
                  "Future Option",
                  "Liquidity Pool",
                ]).annotate({
                  description:
                    "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
                }),
                quantity: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                ),
                symbol: Schema.String.annotate({
                  description:
                    "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ),
          rules: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                "cancel-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Latest time an order should be canceled at",
                    format: "date-time",
                  }),
                ),
                conditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        action: Schema.Literals(["cancel", "route"]).annotate({
                          description:
                            "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                        }),
                        "instrument-type": Schema.optionalKey(
                          Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                          }),
                        ),
                        symbol: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        ),
                        comparator: Schema.Literals(["gte", "lte"]).annotate({
                          description:
                            "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                        }),
                        indicator: Schema.Literals(["last", "nat"]).annotate({
                          description:
                            "The indicator for the trigger, currently only supports `last`",
                        }),
                        threshold: Schema.String.annotate({
                          description:
                            'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                          format: "decimal",
                        }),
                        "price-components": Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                "instrument-type": Schema.Literals([
                                  "Bond",
                                  "Cryptocurrency",
                                  "Currency Pair",
                                  "Equity",
                                  "Equity Offering",
                                  "Equity Option",
                                  "Event Contract",
                                  "Fixed Income Security",
                                  "Future",
                                  "Future Option",
                                  "Index",
                                  "Liquidity Pool",
                                  "Unknown",
                                  "Warrant",
                                ]).annotate({
                                  description:
                                    "The instrument's type in relation to the symbol.",
                                }),
                                quantity: Schema.String.annotate({
                                  description:
                                    'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                                  format: "decimal",
                                }),
                                "quantity-direction": Schema.Literals([
                                  "Long",
                                  "Short",
                                ]).annotate({
                                  description:
                                    "The quantity direction(ie Long or Short) in relation to the symbol",
                                }),
                                symbol: Schema.String.annotate({
                                  description:
                                    "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                                }),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ),
                  ),
                ),
                "route-after": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Earliest time an order should route at",
                    format: "date-time",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ),
          "advanced-instructions": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                "strict-position-effect-validation": Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
                    default: false,
                    examples: [true],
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
                "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ).annotate({ description: "Array of orders for OCO/BLAST orders" }),
    type: Schema.Literals(["BLAST", "OCO", "OTO", "OTOCO", "PAIRS"]).annotate({
      description:
        "The type of stragegy for the complex order i.e.\n                              `BLAST`, `OCO`, `OTO`, `OTOCO` or `PAIRS`",
      examples: ["OTOCO"],
    }),
    "trigger-order": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "gtc-date": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
              format: "date",
            }),
          ),
          "order-type": Schema.Literals([
            "Limit",
            "Market",
            "Marketable Limit",
            "Notional Market",
            "Stop",
            "Stop Limit",
          ]).annotate({
            description:
              "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
          }),
          "stop-trigger": Schema.String.annotate({
            description:
              'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
            format: "decimal",
          }),
          "time-in-force": Schema.Literals([
            "Day",
            "Ext",
            "Ext Overnight",
            "GTC",
            "GTC Ext",
            "GTC Ext Overnight",
            "GTD",
            "IOC",
          ]).annotate({
            description:
              "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
          }),
          price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "price-effect": Schema.Literals(["Credit", "Debit"]).annotate({
            description:
              "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
          }),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "value-effect": Schema.Literals(["Credit", "Debit"]).annotate({
            description:
              "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
          }),
          "automated-source": Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If the order was placed from an automated source",
              default: false,
            }),
          ),
          "external-identifier": Schema.optionalKey(
            Schema.String.annotate({
              description: "External identifier for the order",
            }),
          ),
          "partition-key": Schema.optionalKey(
            Schema.String.annotate({ description: "Account partition key" }),
          ),
          "preflight-id": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Transient order identifier used for matching preflight errors to an individual order",
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source the order is coming from",
            }),
          ),
          legs: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                action: Schema.Literals([
                  "Allocate",
                  "Buy",
                  "Buy to Close",
                  "Buy to Open",
                  "Sell",
                  "Sell to Close",
                  "Sell to Open",
                ]).annotate({
                  description:
                    "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
                }),
                "instrument-type": Schema.Literals([
                  "Cryptocurrency",
                  "Equity",
                  "Equity Option",
                  "Event Contract",
                  "Fixed Income Security",
                  "Future",
                  "Future Option",
                  "Liquidity Pool",
                ]).annotate({
                  description:
                    "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
                }),
                quantity: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                ),
                symbol: Schema.String.annotate({
                  description:
                    "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
                }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ),
          rules: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                "cancel-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Latest time an order should be canceled at",
                    format: "date-time",
                  }),
                ),
                conditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        action: Schema.Literals(["cancel", "route"]).annotate({
                          description:
                            "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                        }),
                        "instrument-type": Schema.optionalKey(
                          Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                          }),
                        ),
                        symbol: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        ),
                        comparator: Schema.Literals(["gte", "lte"]).annotate({
                          description:
                            "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                        }),
                        indicator: Schema.Literals(["last", "nat"]).annotate({
                          description:
                            "The indicator for the trigger, currently only supports `last`",
                        }),
                        threshold: Schema.String.annotate({
                          description:
                            'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                          format: "decimal",
                        }),
                        "price-components": Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                "instrument-type": Schema.Literals([
                                  "Bond",
                                  "Cryptocurrency",
                                  "Currency Pair",
                                  "Equity",
                                  "Equity Offering",
                                  "Equity Option",
                                  "Event Contract",
                                  "Fixed Income Security",
                                  "Future",
                                  "Future Option",
                                  "Index",
                                  "Liquidity Pool",
                                  "Unknown",
                                  "Warrant",
                                ]).annotate({
                                  description:
                                    "The instrument's type in relation to the symbol.",
                                }),
                                quantity: Schema.String.annotate({
                                  description:
                                    'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                                  format: "decimal",
                                }),
                                "quantity-direction": Schema.Literals([
                                  "Long",
                                  "Short",
                                ]).annotate({
                                  description:
                                    "The quantity direction(ie Long or Short) in relation to the symbol",
                                }),
                                symbol: Schema.String.annotate({
                                  description:
                                    "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                                }),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ),
                  ),
                ),
                "route-after": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Earliest time an order should route at",
                    format: "date-time",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ),
          "advanced-instructions": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                "strict-position-effect-validation": Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
                    default: false,
                    examples: [true],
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
                "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Initial live order for OTO based orders" }),
    ),
    "ratio-price-comparator": Schema.optionalKey(
      Schema.Literals(["gte", "lte"]).annotate({
        description:
          "How to compare against the ratio price. \\\n                                            Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
        examples: ["lte"],
      }),
    ),
    "ratio-price-is-threshold-based-on-notional": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If comparison is in notional value instead of price.",
      }),
    ),
    "ratio-price-threshold": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ratio price for a PAIRS trade Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.25"],
        format: "decimal",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
        examples: ["my-api-code"],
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
    "Request body for submitting a complex (bracket) order. Requires `type`, an `orders` array, and the ratio-price fields for PAIRS strategies. OTOCO and OTO strategies also include a `trigger-order` that routes immediately while the `orders` wait in `Contingent` status. `ratio-price-comparator` and `ratio-price-threshold` apply to PAIRS trades only (upstream marks them always-required; attested OTO/OCO/OTOCO bodies contain neither).",
  identifier: "postAccountsAccountNumberComplexOrders",
});

export type Order = {
  readonly id?: number;
  readonly "account-number"?: string;
  readonly "cancel-user-id"?: string;
  readonly "cancel-username"?: string;
  readonly cancellable?: boolean;
  readonly "cancelled-at"?: string;
  readonly "cancelled-size"?: string;
  readonly "complex-order-id"?: string;
  readonly "complex-order-tag"?: string;
  readonly "contingent-status"?: string;
  readonly editable?: boolean;
  readonly edited?: boolean;
  readonly "external-identifier"?: string;
  readonly "global-request-id"?: string;
  readonly "gtc-date"?: string;
  readonly "in-flight-at"?: string;
  readonly "leg-count"?: number;
  readonly "live-at"?: string;
  readonly "order-type"?: string;
  readonly "preflight-id"?: string;
  readonly price?: string;
  readonly "price-effect"?: string;
  readonly "received-at"?: string;
  readonly "reject-reason"?: string;
  readonly "replaces-order-id"?: number;
  readonly "replacing-order-id"?: number;
  readonly size?: number;
  readonly source?: string;
  readonly status?: string;
  readonly "stop-trigger"?: string;
  readonly "terminal-at"?: string;
  readonly "time-in-force"?: string;
  readonly "underlying-instrument-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly "updated-at"?: number;
  readonly "user-id"?: string;
  readonly username?: string;
  readonly value?: string;
  readonly "value-effect"?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly action?: string;
      readonly "instrument-type"?: string;
      readonly quantity?: number;
      readonly "remaining-quantity"?: number;
      readonly symbol?: string;
      readonly fills?: globalThis.ReadonlyArray<
        {
          readonly "destination-venue"?: string;
          readonly "ext-exec-id"?: string;
          readonly "ext-group-fill-id"?: string;
          readonly "fill-id"?: string;
          readonly "fill-price"?: string;
          readonly "filled-at"?: string;
          readonly quantity?: number;
        } & { readonly [x: string]: Schema.Json }
      >;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "order-rule"?: {
    readonly "cancel-at"?: string;
    readonly "cancelled-at"?: string;
    readonly "route-after"?: string;
    readonly "routed-at"?: string;
    readonly "order-conditions"?: globalThis.ReadonlyArray<
      {
        readonly id?: string;
        readonly action?: string;
        readonly comparator?: string;
        readonly indicator?: string;
        readonly "instrument-type"?: string;
        readonly "is-threshold-based-on-notional"?: boolean;
        readonly symbol?: string;
        readonly threshold?: string;
        readonly "triggered-at"?: string;
        readonly "triggered-value"?: string;
        readonly "price-components"?: globalThis.ReadonlyArray<
          {
            readonly "instrument-type"?: string;
            readonly quantity?: string;
            readonly "quantity-direction"?: string;
            readonly symbol?: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const Order = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Finite),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number the order belongs to.",
        examples: ["5WX01234"],
      }),
    ),
    "cancel-user-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "cancel-username": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    cancellable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the order can currently be cancelled. True while the order is in a working status, false once it is terminal or a cancel has been requested.",
        examples: [true],
      }),
    ),
    "cancelled-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when the order was cancelled, if applicable.",
        examples: ["2024-07-31T16:50:23.417+00:00"],
        format: "date-time",
      }),
    ),
    "cancelled-size": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "complex-order-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The id of the parent complex order, if this order is a component of one.",
        examples: ["2000010530"],
      }),
    ),
    "complex-order-tag": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The role of this order within its complex order, for example `OTOCO::trigger-order` or `OCO::order`.",
        examples: ["OTOCO::order"],
      }),
    ),
    "contingent-status": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The contingency state of a complex-order component awaiting its trigger, for example `Pending Order`.",
        examples: ["Pending Order"],
      }),
    ),
    editable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the order can currently be edited or replaced.",
        examples: [true],
      }),
    ),
    edited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether this order is the result of an edit/replacement of a prior order.",
        examples: [false],
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "global-request-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date" }),
    ),
    "in-flight-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "leg-count": Schema.optionalKey(Schema.Finite),
    "live-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    "order-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The order type with respect to pricing: `Limit`, `Market`, `Stop`, `Stop Limit`, `Notional Market`, `Marketable Limit`, or `Liquidity Allocation`.",
        examples: ["Limit"],
      }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The limit price of the order, applicable to Limit and Stop Limit orders. Serialized as a JSON string decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["150.25"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of the price relative to the account: `Debit` (paying) or `Credit` (receiving).",
        examples: ["Debit"],
      }),
    ),
    "received-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when tastytrade received the order.",
        examples: ["2024-10-01T18:26:52.513+00:00"],
        format: "date-time",
      }),
    ),
    "reject-reason": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The reason the order was rejected, if its status is `Rejected`.",
        examples: ["You cannot buy for a credit."],
      }),
    ),
    "replaces-order-id": Schema.optionalKey(Schema.Finite),
    "replacing-order-id": Schema.optionalKey(Schema.Finite),
    size: Schema.optionalKey(Schema.Finite),
    source: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The current order status, for example `Received`, `Routed`, `Live`, `Cancel Requested`, `Filled`, `Cancelled`, `Expired`, or `Rejected`.",
        examples: ["Live"],
      }),
    ),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The trigger price at which a Stop or Stop Limit order activates, as a string.",
        examples: ["150.0"],
      }),
    ),
    "terminal-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when the order reached a terminal status.",
        examples: ["2024-07-31T16:50:23.417+00:00"],
        format: "date-time",
      }),
    ),
    "time-in-force": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "How long the order remains working before it expires: `Day`, `GTC`, `GTD`, `Ext`, `IOC`, and related values.",
        examples: ["Day"],
      }),
    ),
    "underlying-instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument type of the underlying, for example `Equity` or `Future`.",
        examples: ["Equity"],
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The underlying symbol the order trades, for example `AAPL`.",
        examples: ["AAPL"],
      }),
    ),
    "updated-at": Schema.optionalKey(Schema.Finite),
    "user-id": Schema.optionalKey(Schema.String.annotate({ description: "" })),
    username: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional dollar value of the order, applicable to Notional Market orders. Serialized as a JSON string decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["10.0"],
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of the notional value relative to the account: `Debit` or `Credit`.",
        examples: ["Debit"],
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            action: Schema.optionalKey(Schema.String),
            "instrument-type": Schema.optionalKey(Schema.String),
            quantity: Schema.optionalKey(Schema.Finite),
            "remaining-quantity": Schema.optionalKey(Schema.Finite),
            symbol: Schema.optionalKey(Schema.String),
            fills: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    "destination-venue": Schema.optionalKey(Schema.String),
                    "ext-exec-id": Schema.optionalKey(Schema.String),
                    "ext-group-fill-id": Schema.optionalKey(Schema.String),
                    "fill-id": Schema.optionalKey(Schema.String),
                    "fill-price": Schema.optionalKey(Schema.String),
                    "filled-at": Schema.optionalKey(
                      Schema.String.annotate({ format: "date-time" }),
                    ),
                    quantity: Schema.optionalKey(Schema.Finite),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ),
    ),
    "order-rule": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cancel-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "cancelled-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "route-after": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "routed-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "order-conditions": Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  action: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  comparator: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  indicator: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "instrument-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "is-threshold-based-on-notional": Schema.optionalKey(
                    Schema.Boolean.annotate({ description: "" }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  threshold: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  "triggered-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "triggered-value": Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  "price-components": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "instrument-type": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "quantity-direction": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          symbol: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ description: "" }),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ description: "" }),
            ),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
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
    "A single order in the tastytrade system. Submission-time fields such as `order-type`, `time-in-force`, `price`, and `legs` describe the order, while post-submission fields such as `status`, `cancellable`, `editable`, and `legs.fills` track its progress through the submission, working, and terminal phases.",
  identifier: "Order",
});

export type PlacedOrderResponse = {
  readonly "buying-power-effect"?: {
    readonly "change-in-margin-requirement"?: string;
    readonly "change-in-margin-requirement-effect"?: string;
    readonly "change-in-buying-power"?: string;
    readonly "change-in-buying-power-effect"?: string;
    readonly "current-buying-power"?: string;
    readonly "current-buying-power-effect"?: string;
    readonly "new-buying-power"?: string;
    readonly "new-buying-power-effect"?: string;
    readonly "isolated-order-margin-requirement"?: string;
    readonly "isolated-order-margin-requirement-effect"?: string;
    readonly "is-spread"?: boolean;
    readonly impact?: string;
    readonly effect?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "closing-fee-calculation"?: string;
  readonly "complex-order"?: {
    readonly id?: string;
    readonly "account-number"?: string;
    readonly "ratio-price-comparator"?: string;
    readonly "ratio-price-is-threshold-based-on-notional"?: boolean;
    readonly "ratio-price-threshold"?: string;
    readonly "terminal-at"?: string;
    readonly type?: string;
    readonly "related-orders"?: globalThis.ReadonlyArray<
      {
        readonly id?: string;
        readonly "complex-order-id"?: string;
        readonly "complex-order-tag"?: string;
        readonly "replaces-order-id"?: string;
        readonly "replacing-order-id"?: string;
        readonly status?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly orders?: globalThis.ReadonlyArray<
      {
        readonly id?: string;
        readonly "account-number"?: string;
        readonly "cancel-user-id"?: string;
        readonly "cancel-username"?: string;
        readonly cancellable?: boolean;
        readonly "cancelled-at"?: string;
        readonly "cancelled-size"?: string;
        readonly "complex-order-id"?: string;
        readonly "complex-order-tag"?: string;
        readonly "contingent-status"?: string;
        readonly editable?: boolean;
        readonly edited?: boolean;
        readonly "external-identifier"?: string;
        readonly "global-request-id"?: string;
        readonly "gtc-date"?: string;
        readonly "in-flight-at"?: string;
        readonly "leg-count"?: string;
        readonly "live-at"?: string;
        readonly "order-type"?: string;
        readonly "preflight-id"?: string;
        readonly price?: string;
        readonly "price-effect"?: string;
        readonly "received-at"?: string;
        readonly "reject-reason"?: string;
        readonly "replaces-order-id"?: string;
        readonly "replacing-order-id"?: string;
        readonly size?: string;
        readonly source?: string;
        readonly status?: string;
        readonly "stop-trigger"?: string;
        readonly "terminal-at"?: string;
        readonly "time-in-force"?: string;
        readonly "underlying-instrument-type"?: string;
        readonly "underlying-symbol"?: string;
        readonly "updated-at"?: string;
        readonly "user-id"?: string;
        readonly username?: string;
        readonly value?: string;
        readonly "value-effect"?: string;
        readonly legs?: globalThis.ReadonlyArray<
          {
            readonly action?: string;
            readonly "instrument-type"?: string;
            readonly quantity?: string;
            readonly "remaining-quantity"?: string;
            readonly symbol?: string;
            readonly fills?: globalThis.ReadonlyArray<
              {
                readonly "destination-venue"?: string;
                readonly "ext-exec-id"?: string;
                readonly "ext-group-fill-id"?: string;
                readonly "fill-id"?: string;
                readonly "fill-price"?: string;
                readonly "filled-at"?: string;
                readonly quantity?: string;
              } & { readonly [x: string]: Schema.Json }
            >;
          } & { readonly [x: string]: Schema.Json }
        >;
        readonly "order-rule"?: {
          readonly "cancel-at"?: string;
          readonly "cancelled-at"?: string;
          readonly "route-after"?: string;
          readonly "routed-at"?: string;
          readonly "order-conditions"?: globalThis.ReadonlyArray<
            {
              readonly id?: string;
              readonly action?: string;
              readonly comparator?: string;
              readonly indicator?: string;
              readonly "instrument-type"?: string;
              readonly "is-threshold-based-on-notional"?: boolean;
              readonly symbol?: string;
              readonly threshold?: string;
              readonly "triggered-at"?: string;
              readonly "triggered-value"?: string;
              readonly "price-components"?: globalThis.ReadonlyArray<
                {
                  readonly "instrument-type"?: string;
                  readonly quantity?: string;
                  readonly "quantity-direction"?: string;
                  readonly symbol?: string;
                } & { readonly [x: string]: Schema.Json }
              >;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "trigger-order"?: {
      readonly id?: string;
      readonly "account-number"?: string;
      readonly "cancel-user-id"?: string;
      readonly "cancel-username"?: string;
      readonly cancellable?: boolean;
      readonly "cancelled-at"?: string;
      readonly "cancelled-size"?: string;
      readonly "complex-order-id"?: string;
      readonly "complex-order-tag"?: string;
      readonly "contingent-status"?: string;
      readonly editable?: boolean;
      readonly edited?: boolean;
      readonly "external-identifier"?: string;
      readonly "global-request-id"?: string;
      readonly "gtc-date"?: string;
      readonly "in-flight-at"?: string;
      readonly "leg-count"?: string;
      readonly "live-at"?: string;
      readonly "order-type"?: string;
      readonly "preflight-id"?: string;
      readonly price?: string;
      readonly "price-effect"?: string;
      readonly "received-at"?: string;
      readonly "reject-reason"?: string;
      readonly "replaces-order-id"?: string;
      readonly "replacing-order-id"?: string;
      readonly size?: string;
      readonly source?: string;
      readonly status?: string;
      readonly "stop-trigger"?: string;
      readonly "terminal-at"?: string;
      readonly "time-in-force"?: string;
      readonly "underlying-instrument-type"?: string;
      readonly "underlying-symbol"?: string;
      readonly "updated-at"?: string;
      readonly "user-id"?: string;
      readonly username?: string;
      readonly value?: string;
      readonly "value-effect"?: string;
      readonly legs?: globalThis.ReadonlyArray<
        {
          readonly action?: string;
          readonly "instrument-type"?: string;
          readonly quantity?: string;
          readonly "remaining-quantity"?: string;
          readonly symbol?: string;
          readonly fills?: globalThis.ReadonlyArray<
            {
              readonly "destination-venue"?: string;
              readonly "ext-exec-id"?: string;
              readonly "ext-group-fill-id"?: string;
              readonly "fill-id"?: string;
              readonly "fill-price"?: string;
              readonly "filled-at"?: string;
              readonly quantity?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly "order-rule"?: {
        readonly "cancel-at"?: string;
        readonly "cancelled-at"?: string;
        readonly "route-after"?: string;
        readonly "routed-at"?: string;
        readonly "order-conditions"?: globalThis.ReadonlyArray<
          {
            readonly id?: string;
            readonly action?: string;
            readonly comparator?: string;
            readonly indicator?: string;
            readonly "instrument-type"?: string;
            readonly "is-threshold-based-on-notional"?: boolean;
            readonly symbol?: string;
            readonly threshold?: string;
            readonly "triggered-at"?: string;
            readonly "triggered-value"?: string;
            readonly "price-components"?: globalThis.ReadonlyArray<
              {
                readonly "instrument-type"?: string;
                readonly quantity?: string;
                readonly "quantity-direction"?: string;
                readonly symbol?: string;
              } & { readonly [x: string]: Schema.Json }
            >;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly errors?: globalThis.ReadonlyArray<
    {
      readonly code?: string;
      readonly message?: string;
      readonly "preflight-id"?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "fee-calculation"?: {
    readonly "regulatory-fees"?: string;
    readonly "regulatory-fees-effect"?: string;
    readonly "clearing-fees"?: string;
    readonly "clearing-fees-effect"?: string;
    readonly commission?: string;
    readonly "commission-effect"?: string;
    readonly "proprietary-index-option-fees"?: string;
    readonly "proprietary-index-option-fees-effect"?: string;
    readonly "total-fees"?: string;
    readonly "total-fees-effect"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly notes?: globalThis.ReadonlyArray<
    {
      readonly code?: string;
      readonly message?: string;
      readonly "preflight-id"?: string;
      readonly url?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly order?: Order;
  readonly "order-costs"?: {
    readonly "estimated-trade-cost"?: string;
    readonly "estimated-trade-cost-effect"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly warnings?: globalThis.ReadonlyArray<
    {
      readonly code?: string;
      readonly message?: string;
      readonly "preflight-id"?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const PlacedOrderResponse = Schema.StructWithRest(
  Schema.Struct({
    "buying-power-effect": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "change-in-margin-requirement": Schema.optionalKey(
            Schema.String.annotate({ examples: ["300.0"], format: "decimal" }),
          ),
          "change-in-margin-requirement-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "change-in-buying-power": Schema.optionalKey(
            Schema.String.annotate({
              examples: ["102.302"],
              format: "decimal",
            }),
          ),
          "change-in-buying-power-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "current-buying-power": Schema.optionalKey(
            Schema.String.annotate({
              examples: ["8995981.2613"],
              format: "decimal",
            }),
          ),
          "current-buying-power-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Credit"] }),
          ),
          "new-buying-power": Schema.optionalKey(
            Schema.String.annotate({
              examples: ["8995878.9593"],
              format: "decimal",
            }),
          ),
          "new-buying-power-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Credit"] }),
          ),
          "isolated-order-margin-requirement": Schema.optionalKey(
            Schema.String.annotate({ examples: ["300.0"], format: "decimal" }),
          ),
          "isolated-order-margin-requirement-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "is-spread": Schema.optionalKey(
            Schema.Boolean.annotate({ examples: [true] }),
          ),
          impact: Schema.optionalKey(
            Schema.String.annotate({
              examples: ["102.302"],
              format: "decimal",
            }),
          ),
          effect: Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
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
          "Details of the order's impact on the account's buying power, including the change in buying power and its direction. A JSON object (upstream types this field as a string; attested responses return this object, with decimal values serialized as JSON strings).",
      }),
    ),
    "closing-fee-calculation": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An estimate of the fees to expect when later closing the position this order would open. Provided as a convenience; not applied to this order.",
      }),
    ),
    "complex-order": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "account-number": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "ratio-price-comparator": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "ratio-price-is-threshold-based-on-notional": Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          "ratio-price-threshold": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "terminal-at": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "related-orders": Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "complex-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "complex-order-tag": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "replaces-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "replacing-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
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
                  "Non-current orders. This includes replaced orders, unfilled orders, and terminal orders.",
              }),
            ),
          ),
          orders: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "account-number": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "cancel-user-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "cancel-username": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  cancellable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: "" }),
                  ),
                  "cancelled-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "cancelled-size": Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  "complex-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "complex-order-tag": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "contingent-status": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  editable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: "" }),
                  ),
                  edited: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: "" }),
                  ),
                  "external-identifier": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "global-request-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "gtc-date": Schema.optionalKey(
                    Schema.String.annotate({ description: "", format: "date" }),
                  ),
                  "in-flight-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "leg-count": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "live-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "order-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "preflight-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  price: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  "price-effect": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "received-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "reject-reason": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "replaces-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "replacing-order-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  size: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  source: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "stop-trigger": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "terminal-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "",
                      format: "date-time",
                    }),
                  ),
                  "time-in-force": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "underlying-instrument-type": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "underlying-symbol": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "updated-at": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  "user-id": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  username: Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  "value-effect": Schema.optionalKey(
                    Schema.String.annotate({ description: "" }),
                  ),
                  legs: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          action: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "instrument-type": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          "remaining-quantity": Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          symbol: Schema.optionalKey(
                            Schema.String.annotate({ description: "" }),
                          ),
                          fills: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  "destination-venue": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  "ext-exec-id": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  "ext-group-fill-id": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  "fill-id": Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
                                  ),
                                  "fill-price": Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Decimal value serialized as a JSON string (e.g. "150.25").',
                                      format: "decimal",
                                    }),
                                  ),
                                  "filled-at": Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: "",
                                      format: "date-time",
                                    }),
                                  ),
                                  quantity: Schema.optionalKey(
                                    Schema.String.annotate({ description: "" }),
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
                              ).annotate({ description: "" }),
                            ),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ description: "" }),
                    ),
                  ),
                  "order-rule": Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        "cancel-at": Schema.optionalKey(
                          Schema.String.annotate({
                            description: "",
                            format: "date-time",
                          }),
                        ),
                        "cancelled-at": Schema.optionalKey(
                          Schema.String.annotate({
                            description: "",
                            format: "date-time",
                          }),
                        ),
                        "route-after": Schema.optionalKey(
                          Schema.String.annotate({
                            description: "",
                            format: "date-time",
                          }),
                        ),
                        "routed-at": Schema.optionalKey(
                          Schema.String.annotate({
                            description: "",
                            format: "date-time",
                          }),
                        ),
                        "order-conditions": Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                action: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                comparator: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                indicator: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "instrument-type": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "is-threshold-based-on-notional":
                                  Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: "",
                                    }),
                                  ),
                                symbol: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                threshold: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                                    format: "decimal",
                                  }),
                                ),
                                "triggered-at": Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: "",
                                    format: "date-time",
                                  }),
                                ),
                                "triggered-value": Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                                    format: "decimal",
                                  }),
                                ),
                                "price-components": Schema.optionalKey(
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        "instrument-type": Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: "",
                                          }),
                                        ),
                                        quantity: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: "",
                                          }),
                                        ),
                                        "quantity-direction":
                                          Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: "",
                                            }),
                                          ),
                                        symbol: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: "",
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
                                    ).annotate({ description: "" }),
                                  ),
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
                            ).annotate({ description: "" }),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "" }),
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
                  "Orders with complex-order-tag: '<type>::order'. For example, 'OTO::order' for OTO complex orders.",
              }),
            ),
          ),
          "trigger-order": Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "account-number": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "cancel-user-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "cancel-username": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                cancellable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "" }),
                ),
                "cancelled-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "cancelled-size": Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                ),
                "complex-order-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "complex-order-tag": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "contingent-status": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                editable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "" }),
                ),
                edited: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "" }),
                ),
                "external-identifier": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "global-request-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "gtc-date": Schema.optionalKey(
                  Schema.String.annotate({ description: "", format: "date" }),
                ),
                "in-flight-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "leg-count": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "live-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "order-type": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "preflight-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                price: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                ),
                "price-effect": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "received-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "reject-reason": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "replaces-order-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "replacing-order-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                size: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                source: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "stop-trigger": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "terminal-at": Schema.optionalKey(
                  Schema.String.annotate({
                    description: "",
                    format: "date-time",
                  }),
                ),
                "time-in-force": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "underlying-instrument-type": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "underlying-symbol": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "updated-at": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                "user-id": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                username: Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                ),
                "value-effect": Schema.optionalKey(
                  Schema.String.annotate({ description: "" }),
                ),
                legs: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        action: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "instrument-type": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        "remaining-quantity": Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        symbol: Schema.optionalKey(
                          Schema.String.annotate({ description: "" }),
                        ),
                        fills: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                "destination-venue": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "ext-exec-id": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "ext-group-fill-id": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "fill-id": Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
                                ),
                                "fill-price": Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Decimal value serialized as a JSON string (e.g. "150.25").',
                                    format: "decimal",
                                  }),
                                ),
                                "filled-at": Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: "",
                                    format: "date-time",
                                  }),
                                ),
                                quantity: Schema.optionalKey(
                                  Schema.String.annotate({ description: "" }),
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
                            ).annotate({ description: "" }),
                          ),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ description: "" }),
                  ),
                ),
                "order-rule": Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      "cancel-at": Schema.optionalKey(
                        Schema.String.annotate({
                          description: "",
                          format: "date-time",
                        }),
                      ),
                      "cancelled-at": Schema.optionalKey(
                        Schema.String.annotate({
                          description: "",
                          format: "date-time",
                        }),
                      ),
                      "route-after": Schema.optionalKey(
                        Schema.String.annotate({
                          description: "",
                          format: "date-time",
                        }),
                      ),
                      "routed-at": Schema.optionalKey(
                        Schema.String.annotate({
                          description: "",
                          format: "date-time",
                        }),
                      ),
                      "order-conditions": Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              action: Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              comparator: Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              indicator: Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              "instrument-type": Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              "is-threshold-based-on-notional":
                                Schema.optionalKey(
                                  Schema.Boolean.annotate({ description: "" }),
                                ),
                              symbol: Schema.optionalKey(
                                Schema.String.annotate({ description: "" }),
                              ),
                              threshold: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Decimal value serialized as a JSON string (e.g. "150.25").',
                                  format: "decimal",
                                }),
                              ),
                              "triggered-at": Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "",
                                  format: "date-time",
                                }),
                              ),
                              "triggered-value": Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Decimal value serialized as a JSON string (e.g. "150.25").',
                                  format: "decimal",
                                }),
                              ),
                              "price-components": Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      "instrument-type": Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: "",
                                        }),
                                      ),
                                      quantity: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: "",
                                        }),
                                      ),
                                      "quantity-direction": Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: "",
                                        }),
                                      ),
                                      symbol: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: "",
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
                                  ).annotate({ description: "" }),
                                ),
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
                          ).annotate({ description: "" }),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ description: "" }),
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
                "Order with complex-order-tag: '<type>::trigger-order'. For example, 'OTO::trigger-order for OTO complex orders.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "" }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "" }),
      ).annotate({
        description:
          "Preflight errors explaining why the order failed validation, each with a `code`, `message`, and `preflight-id`.",
      }),
    ),
    "fee-calculation": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "regulatory-fees": Schema.optionalKey(
            Schema.String.annotate({ examples: ["0.102"], format: "decimal" }),
          ),
          "regulatory-fees-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "clearing-fees": Schema.optionalKey(
            Schema.String.annotate({ examples: ["0.2"], format: "decimal" }),
          ),
          "clearing-fees-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          commission: Schema.optionalKey(
            Schema.String.annotate({ examples: ["2.0"], format: "decimal" }),
          ),
          "commission-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "proprietary-index-option-fees": Schema.optionalKey(
            Schema.String.annotate({ examples: ["0.0"], format: "decimal" }),
          ),
          "proprietary-index-option-fees-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
          ),
          "total-fees": Schema.optionalKey(
            Schema.String.annotate({ examples: ["2.302"], format: "decimal" }),
          ),
          "total-fees-effect": Schema.optionalKey(
            Schema.String.annotate({ examples: ["Debit"] }),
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
          "An estimate of the fees the order would incur if filled, broken into regulatory, clearing, commission, and other categories and totaled at the end. A JSON object (upstream types this field as a string; attested responses return this object, with decimal values serialized as JSON strings).",
      }),
    ),
    notes: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "" }),
      ).annotate({
        description:
          "Informational notes about the order, each optionally including a `url` for more detail.",
      }),
    ),
    order: Schema.optionalKey(Order),
    "order-costs": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "estimated-trade-cost": Schema.optionalKey(Schema.String),
          "estimated-trade-cost-effect": Schema.optionalKey(Schema.String),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({ description: "" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "" }),
      ).annotate({
        description:
          "Informational warnings produced by a dry-run or submission. A warning may indicate the order would be rejected if routed, or that the market is closed.",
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
    "The response returned when placing, editing, or dry-running an order or complex order. Contains the resulting `order` (or `complex-order`), the `buying-power-effect`, the `fee-calculation`, and any `warnings`, `errors`, or `notes` produced by the preflight checks.",
  identifier: "PlacedOrderResponse",
});

export type PostAccountsAccountNumberComplexOrdersDryRun = {
  readonly orders: globalThis.ReadonlyArray<
    {
      readonly "gtc-date"?: string;
      readonly "order-type":
        | "Limit"
        | "Market"
        | "Marketable Limit"
        | "Notional Market"
        | "Stop"
        | "Stop Limit";
      readonly "stop-trigger": string;
      readonly "time-in-force":
        | "Day"
        | "Ext"
        | "Ext Overnight"
        | "GTC"
        | "GTC Ext"
        | "GTC Ext Overnight"
        | "GTD"
        | "IOC";
      readonly price?: string;
      readonly "price-effect": "Credit" | "Debit";
      readonly value?: string;
      readonly "value-effect": "Credit" | "Debit";
      readonly "automated-source"?: boolean;
      readonly "external-identifier"?: string;
      readonly "partition-key"?: string;
      readonly "preflight-id"?: string;
      readonly source?: string;
      readonly legs: globalThis.ReadonlyArray<
        {
          readonly action:
            | "Allocate"
            | "Buy"
            | "Buy to Close"
            | "Buy to Open"
            | "Sell"
            | "Sell to Close"
            | "Sell to Open";
          readonly "instrument-type":
            | "Cryptocurrency"
            | "Equity"
            | "Equity Option"
            | "Event Contract"
            | "Fixed Income Security"
            | "Future"
            | "Future Option"
            | "Liquidity Pool";
          readonly quantity?: string;
          readonly symbol: string;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly rules?: {
        readonly "cancel-at"?: string;
        readonly conditions?: globalThis.ReadonlyArray<
          {
            readonly action: "cancel" | "route";
            readonly "instrument-type"?:
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly symbol?: string;
            readonly comparator: "gte" | "lte";
            readonly indicator: "last" | "nat";
            readonly threshold: string;
            readonly "price-components"?: globalThis.ReadonlyArray<
              {
                readonly "instrument-type":
                  | "Bond"
                  | "Cryptocurrency"
                  | "Currency Pair"
                  | "Equity"
                  | "Equity Offering"
                  | "Equity Option"
                  | "Event Contract"
                  | "Fixed Income Security"
                  | "Future"
                  | "Future Option"
                  | "Index"
                  | "Liquidity Pool"
                  | "Unknown"
                  | "Warrant";
                readonly quantity: string;
                readonly "quantity-direction": "Long" | "Short";
                readonly symbol: string;
              } & { readonly [x: string]: Schema.Json }
            >;
          } & { readonly [x: string]: Schema.Json }
        >;
        readonly "route-after"?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly "advanced-instructions"?: {
        readonly "strict-position-effect-validation"?: boolean;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly type: "BLAST" | "OCO" | "OTO" | "OTOCO" | "PAIRS";
  readonly "trigger-order"?: {
    readonly "gtc-date"?: string;
    readonly "order-type":
      | "Limit"
      | "Market"
      | "Marketable Limit"
      | "Notional Market"
      | "Stop"
      | "Stop Limit";
    readonly "stop-trigger": string;
    readonly "time-in-force":
      | "Day"
      | "Ext"
      | "Ext Overnight"
      | "GTC"
      | "GTC Ext"
      | "GTC Ext Overnight"
      | "GTD"
      | "IOC";
    readonly price?: string;
    readonly "price-effect": "Credit" | "Debit";
    readonly value?: string;
    readonly "value-effect": "Credit" | "Debit";
    readonly "automated-source"?: boolean;
    readonly "external-identifier"?: string;
    readonly "partition-key"?: string;
    readonly "preflight-id"?: string;
    readonly source?: string;
    readonly legs: globalThis.ReadonlyArray<
      {
        readonly action:
          | "Allocate"
          | "Buy"
          | "Buy to Close"
          | "Buy to Open"
          | "Sell"
          | "Sell to Close"
          | "Sell to Open";
        readonly "instrument-type":
          | "Cryptocurrency"
          | "Equity"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Liquidity Pool";
        readonly quantity?: string;
        readonly symbol: string;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly rules?: {
      readonly "cancel-at"?: string;
      readonly conditions?: globalThis.ReadonlyArray<
        {
          readonly action: "cancel" | "route";
          readonly "instrument-type"?:
            | "Bond"
            | "Cryptocurrency"
            | "Currency Pair"
            | "Equity"
            | "Equity Offering"
            | "Equity Option"
            | "Event Contract"
            | "Fixed Income Security"
            | "Future"
            | "Future Option"
            | "Index"
            | "Liquidity Pool"
            | "Unknown"
            | "Warrant";
          readonly symbol?: string;
          readonly comparator: "gte" | "lte";
          readonly indicator: "last" | "nat";
          readonly threshold: string;
          readonly "price-components"?: globalThis.ReadonlyArray<
            {
              readonly "instrument-type":
                | "Bond"
                | "Cryptocurrency"
                | "Currency Pair"
                | "Equity"
                | "Equity Offering"
                | "Equity Option"
                | "Event Contract"
                | "Fixed Income Security"
                | "Future"
                | "Future Option"
                | "Index"
                | "Liquidity Pool"
                | "Unknown"
                | "Warrant";
              readonly quantity: string;
              readonly "quantity-direction": "Long" | "Short";
              readonly symbol: string;
            } & { readonly [x: string]: Schema.Json }
          >;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly "route-after"?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly "advanced-instructions"?: {
      readonly "strict-position-effect-validation"?: boolean;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly "ratio-price-comparator"?: "gte" | "lte";
  readonly "ratio-price-is-threshold-based-on-notional"?: boolean;
  readonly "ratio-price-threshold"?: string;
  readonly source?: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun =
  Schema.StructWithRest(
    Schema.Struct({
      orders: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            "gtc-date": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
                format: "date",
              }),
            ),
            "order-type": Schema.Literals([
              "Limit",
              "Market",
              "Marketable Limit",
              "Notional Market",
              "Stop",
              "Stop Limit",
            ]).annotate({
              description:
                "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
            }),
            "stop-trigger": Schema.String.annotate({
              description:
                'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
            "time-in-force": Schema.Literals([
              "Day",
              "Ext",
              "Ext Overnight",
              "GTC",
              "GTC Ext",
              "GTC Ext Overnight",
              "GTD",
              "IOC",
            ]).annotate({
              description:
                "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
            }),
            price: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "price-effect": Schema.Literals(["Credit", "Debit"]).annotate({
              description:
                "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
            }),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "value-effect": Schema.Literals(["Credit", "Debit"]).annotate({
              description:
                "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
            }),
            "automated-source": Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "If the order was placed from an automated source",
                default: false,
              }),
            ),
            "external-identifier": Schema.optionalKey(
              Schema.String.annotate({
                description: "External identifier for the order",
              }),
            ),
            "partition-key": Schema.optionalKey(
              Schema.String.annotate({ description: "Account partition key" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Transient order identifier used for matching preflight errors to an individual order",
              }),
            ),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description: "The source the order is coming from",
              }),
            ),
            legs: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals([
                    "Allocate",
                    "Buy",
                    "Buy to Close",
                    "Buy to Open",
                    "Sell",
                    "Sell to Close",
                    "Sell to Open",
                  ]).annotate({
                    description:
                      "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
                  }),
                  "instrument-type": Schema.Literals([
                    "Cryptocurrency",
                    "Equity",
                    "Equity Option",
                    "Event Contract",
                    "Fixed Income Security",
                    "Future",
                    "Future Option",
                    "Liquidity Pool",
                  ]).annotate({
                    description:
                      "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
                  }),
                  quantity: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  symbol: Schema.String.annotate({
                    description:
                      "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
            rules: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  "cancel-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Latest time an order should be canceled at",
                      format: "date-time",
                    }),
                  ),
                  conditions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          action: Schema.Literals(["cancel", "route"]).annotate(
                            {
                              description:
                                "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                            },
                          ),
                          "instrument-type": Schema.optionalKey(
                            Schema.Literals([
                              "Bond",
                              "Cryptocurrency",
                              "Currency Pair",
                              "Equity",
                              "Equity Offering",
                              "Equity Option",
                              "Event Contract",
                              "Fixed Income Security",
                              "Future",
                              "Future Option",
                              "Index",
                              "Liquidity Pool",
                              "Unknown",
                              "Warrant",
                            ]).annotate({
                              description:
                                "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                            }),
                          ),
                          symbol: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                            }),
                          ),
                          comparator: Schema.Literals(["gte", "lte"]).annotate({
                            description:
                              "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                          }),
                          indicator: Schema.Literals(["last", "nat"]).annotate({
                            description:
                              "The indicator for the trigger, currently only supports `last`",
                          }),
                          threshold: Schema.String.annotate({
                            description:
                              'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "price-components": Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  "instrument-type": Schema.Literals([
                                    "Bond",
                                    "Cryptocurrency",
                                    "Currency Pair",
                                    "Equity",
                                    "Equity Offering",
                                    "Equity Option",
                                    "Event Contract",
                                    "Fixed Income Security",
                                    "Future",
                                    "Future Option",
                                    "Index",
                                    "Liquidity Pool",
                                    "Unknown",
                                    "Warrant",
                                  ]).annotate({
                                    description:
                                      "The instrument's type in relation to the symbol.",
                                  }),
                                  quantity: Schema.String.annotate({
                                    description:
                                      'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                                    format: "decimal",
                                  }),
                                  "quantity-direction": Schema.Literals([
                                    "Long",
                                    "Short",
                                  ]).annotate({
                                    description:
                                      "The quantity direction(ie Long or Short) in relation to the symbol",
                                  }),
                                  symbol: Schema.String.annotate({
                                    description:
                                      "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                                  }),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                  "route-after": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Earliest time an order should route at",
                      format: "date-time",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
            "advanced-instructions": Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  "strict-position-effect-validation": Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
                      default: false,
                      examples: [true],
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
                  "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ).annotate({ description: "Array of orders for OCO/BLAST orders" }),
      type: Schema.Literals(["BLAST", "OCO", "OTO", "OTOCO", "PAIRS"]).annotate(
        {
          description:
            "The type of stragegy for the complex order i.e.\n                              `BLAST`, `OCO`, `OTO`, `OTOCO` or `PAIRS`",
          examples: ["OCO"],
        },
      ),
      "trigger-order": Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            "gtc-date": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
                format: "date",
              }),
            ),
            "order-type": Schema.Literals([
              "Limit",
              "Market",
              "Marketable Limit",
              "Notional Market",
              "Stop",
              "Stop Limit",
            ]).annotate({
              description:
                "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
            }),
            "stop-trigger": Schema.String.annotate({
              description:
                'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
            "time-in-force": Schema.Literals([
              "Day",
              "Ext",
              "Ext Overnight",
              "GTC",
              "GTC Ext",
              "GTC Ext Overnight",
              "GTD",
              "IOC",
            ]).annotate({
              description:
                "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
            }),
            price: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "price-effect": Schema.Literals(["Credit", "Debit"]).annotate({
              description:
                "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
            }),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            "value-effect": Schema.Literals(["Credit", "Debit"]).annotate({
              description:
                "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
            }),
            "automated-source": Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "If the order was placed from an automated source",
                default: false,
              }),
            ),
            "external-identifier": Schema.optionalKey(
              Schema.String.annotate({
                description: "External identifier for the order",
              }),
            ),
            "partition-key": Schema.optionalKey(
              Schema.String.annotate({ description: "Account partition key" }),
            ),
            "preflight-id": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Transient order identifier used for matching preflight errors to an individual order",
              }),
            ),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description: "The source the order is coming from",
              }),
            ),
            legs: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals([
                    "Allocate",
                    "Buy",
                    "Buy to Close",
                    "Buy to Open",
                    "Sell",
                    "Sell to Close",
                    "Sell to Open",
                  ]).annotate({
                    description:
                      "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
                  }),
                  "instrument-type": Schema.Literals([
                    "Cryptocurrency",
                    "Equity",
                    "Equity Option",
                    "Event Contract",
                    "Fixed Income Security",
                    "Future",
                    "Future Option",
                    "Liquidity Pool",
                  ]).annotate({
                    description:
                      "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
                  }),
                  quantity: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
                      format: "decimal",
                    }),
                  ),
                  symbol: Schema.String.annotate({
                    description:
                      "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
            rules: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  "cancel-at": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Latest time an order should be canceled at",
                      format: "date-time",
                    }),
                  ),
                  conditions: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          action: Schema.Literals(["cancel", "route"]).annotate(
                            {
                              description:
                                "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                            },
                          ),
                          "instrument-type": Schema.optionalKey(
                            Schema.Literals([
                              "Bond",
                              "Cryptocurrency",
                              "Currency Pair",
                              "Equity",
                              "Equity Offering",
                              "Equity Option",
                              "Event Contract",
                              "Fixed Income Security",
                              "Future",
                              "Future Option",
                              "Index",
                              "Liquidity Pool",
                              "Unknown",
                              "Warrant",
                            ]).annotate({
                              description:
                                "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                            }),
                          ),
                          symbol: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                            }),
                          ),
                          comparator: Schema.Literals(["gte", "lte"]).annotate({
                            description:
                              "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                          }),
                          indicator: Schema.Literals(["last", "nat"]).annotate({
                            description:
                              "The indicator for the trigger, currently only supports `last`",
                          }),
                          threshold: Schema.String.annotate({
                            description:
                              'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "price-components": Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  "instrument-type": Schema.Literals([
                                    "Bond",
                                    "Cryptocurrency",
                                    "Currency Pair",
                                    "Equity",
                                    "Equity Offering",
                                    "Equity Option",
                                    "Event Contract",
                                    "Fixed Income Security",
                                    "Future",
                                    "Future Option",
                                    "Index",
                                    "Liquidity Pool",
                                    "Unknown",
                                    "Warrant",
                                  ]).annotate({
                                    description:
                                      "The instrument's type in relation to the symbol.",
                                  }),
                                  quantity: Schema.String.annotate({
                                    description:
                                      'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                                    format: "decimal",
                                  }),
                                  "quantity-direction": Schema.Literals([
                                    "Long",
                                    "Short",
                                  ]).annotate({
                                    description:
                                      "The quantity direction(ie Long or Short) in relation to the symbol",
                                  }),
                                  symbol: Schema.String.annotate({
                                    description:
                                      "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                                  }),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                  "route-after": Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Earliest time an order should route at",
                      format: "date-time",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
            "advanced-instructions": Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  "strict-position-effect-validation": Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
                      default: false,
                      examples: [true],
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
                  "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "Initial live order for OTO based orders" }),
      ),
      "ratio-price-comparator": Schema.optionalKey(
        Schema.Literals(["gte", "lte"]).annotate({
          description:
            "How to compare against the ratio price. \\\n                                            Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
          examples: ["gte"],
        }),
      ),
      "ratio-price-is-threshold-based-on-notional": Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "If comparison is in notional value instead of price.",
        }),
      ),
      "ratio-price-threshold": Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Ratio price for a PAIRS trade Decimal value serialized as a JSON string (e.g. "150.25").',
          examples: ["1.5"],
          format: "decimal",
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "The source the order is coming from",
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
      "Request body for dry-running a complex (bracket) order. Identical in shape to the complex order submission body; validated and priced but not routed. `ratio-price-comparator` and `ratio-price-threshold` apply to PAIRS trades only (upstream marks them always-required; attested OTO/OCO/OTOCO bodies contain neither).",
    identifier: "postAccountsAccountNumberComplexOrdersDryRun",
  });

export type PatchAccountsAccountNumberComplexOrdersId = {
  readonly "ratio-price-comparator"?: "gte" | "lte";
  readonly "ratio-price-threshold"?: string;
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId = Schema.StructWithRest(
  Schema.Struct({
    "ratio-price-comparator": Schema.optionalKey(
      Schema.Literals(["gte", "lte"]).annotate({
        description:
          "How to compare against the ratio price. \\\n                                                      Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
        examples: ["lte"],
      }),
    ),
    "ratio-price-threshold": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ratio price for a PAIRS trade Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.25"],
        format: "decimal",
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
    "Request body for editing a PAIRS complex order. Updates the ratio-price threshold and its comparator.",
  identifier: "patchAccountsAccountNumberComplexOrdersId",
});

export type PostAccountsAccountNumberComplexOrdersIdDryRun = {
  readonly "ratio-price-comparator"?: "gte" | "lte";
  readonly "ratio-price-threshold"?: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun =
  Schema.StructWithRest(
    Schema.Struct({
      "ratio-price-comparator": Schema.optionalKey(
        Schema.Literals(["gte", "lte"]).annotate({
          description:
            "How to compare against the ratio price. \\\n                                                      Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
          examples: ["lte"],
        }),
      ),
      "ratio-price-threshold": Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Ratio price for a PAIRS trade Decimal value serialized as a JSON string (e.g. "150.25").',
          examples: ["1.25"],
          format: "decimal",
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
      "Request body for dry-running an edit to a PAIRS complex order. Validates the new ratio-price threshold without routing the edit.",
    identifier: "postAccountsAccountNumberComplexOrdersIdDryRun",
  });

export type PostAccountsAccountNumberOrders = {
  readonly "gtc-date"?: string;
  readonly "order-type":
    | "Limit"
    | "Market"
    | "Marketable Limit"
    | "Notional Market"
    | "Stop"
    | "Stop Limit";
  readonly "stop-trigger"?: string;
  readonly "time-in-force":
    | "Day"
    | "Ext"
    | "Ext Overnight"
    | "GTC"
    | "GTC Ext"
    | "GTC Ext Overnight"
    | "GTD"
    | "IOC";
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly value?: string;
  readonly "value-effect"?: "Credit" | "Debit";
  readonly "automated-source"?: boolean;
  readonly "external-identifier"?: string;
  readonly "partition-key"?: string;
  readonly "preflight-id"?: string;
  readonly source?: string;
  readonly legs: globalThis.ReadonlyArray<
    {
      readonly action:
        | "Allocate"
        | "Buy"
        | "Buy to Close"
        | "Buy to Open"
        | "Sell"
        | "Sell to Close"
        | "Sell to Open";
      readonly "instrument-type":
        | "Cryptocurrency"
        | "Equity"
        | "Equity Option"
        | "Event Contract"
        | "Fixed Income Security"
        | "Future"
        | "Future Option"
        | "Liquidity Pool";
      readonly quantity?: string;
      readonly symbol: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly rules?: {
    readonly "cancel-at"?: string;
    readonly conditions?: globalThis.ReadonlyArray<
      {
        readonly action: "cancel" | "route";
        readonly "instrument-type"?:
          | "Bond"
          | "Cryptocurrency"
          | "Currency Pair"
          | "Equity"
          | "Equity Offering"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Index"
          | "Liquidity Pool"
          | "Unknown"
          | "Warrant";
        readonly symbol?: string;
        readonly comparator: "gte" | "lte";
        readonly indicator: "last" | "nat";
        readonly threshold: string;
        readonly "price-components"?: globalThis.ReadonlyArray<
          {
            readonly "instrument-type":
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly quantity: string;
            readonly "quantity-direction": "Long" | "Short";
            readonly symbol: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "route-after"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "advanced-instructions"?: {
    readonly "strict-position-effect-validation"?: boolean;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders = Schema.StructWithRest(
  Schema.Struct({
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
        examples: ["2025-12-01"],
        format: "date",
      }),
    ),
    "order-type": Schema.Literals([
      "Limit",
      "Market",
      "Marketable Limit",
      "Notional Market",
      "Stop",
      "Stop Limit",
    ]).annotate({
      description:
        "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
      examples: ["Limit"],
    }),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["145.0"],
        format: "decimal",
      }),
    ),
    "time-in-force": Schema.Literals([
      "Day",
      "Ext",
      "Ext Overnight",
      "GTC",
      "GTC Ext",
      "GTC Ext Overnight",
      "GTD",
      "IOC",
    ]).annotate({
      description:
        "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
      examples: ["Day"],
    }),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["150.25"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
        examples: ["Debit"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["10.0"],
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
        examples: ["Debit"],
      }),
    ),
    "automated-source": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If the order was placed from an automated source",
        default: false,
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier for the order",
      }),
    ),
    "partition-key": Schema.optionalKey(
      Schema.String.annotate({ description: "Account partition key" }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Transient order identifier used for matching preflight errors to an individual order",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
        examples: ["my-api-code"],
      }),
    ),
    legs: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literals([
            "Allocate",
            "Buy",
            "Buy to Close",
            "Buy to Open",
            "Sell",
            "Sell to Close",
            "Sell to Open",
          ]).annotate({
            description:
              "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
          }),
          "instrument-type": Schema.Literals([
            "Cryptocurrency",
            "Equity",
            "Equity Option",
            "Event Contract",
            "Fixed Income Security",
            "Future",
            "Future Option",
            "Liquidity Pool",
          ]).annotate({
            description:
              "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
          }),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          symbol: Schema.String.annotate({
            description:
              "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
    rules: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cancel-at": Schema.optionalKey(
            Schema.String.annotate({
              description: "Latest time an order should be canceled at",
              format: "date-time",
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals(["cancel", "route"]).annotate({
                    description:
                      "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                  }),
                  "instrument-type": Schema.optionalKey(
                    Schema.Literals([
                      "Bond",
                      "Cryptocurrency",
                      "Currency Pair",
                      "Equity",
                      "Equity Offering",
                      "Equity Option",
                      "Event Contract",
                      "Fixed Income Security",
                      "Future",
                      "Future Option",
                      "Index",
                      "Liquidity Pool",
                      "Unknown",
                      "Warrant",
                    ]).annotate({
                      description:
                        "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                    }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                    }),
                  ),
                  comparator: Schema.Literals(["gte", "lte"]).annotate({
                    description:
                      "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                  }),
                  indicator: Schema.Literals(["last", "nat"]).annotate({
                    description:
                      "The indicator for the trigger, currently only supports `last`",
                  }),
                  threshold: Schema.String.annotate({
                    description:
                      'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                  "price-components": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "instrument-type": Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the symbol.",
                          }),
                          quantity: Schema.String.annotate({
                            description:
                              'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "quantity-direction": Schema.Literals([
                            "Long",
                            "Short",
                          ]).annotate({
                            description:
                              "The quantity direction(ie Long or Short) in relation to the symbol",
                          }),
                          symbol: Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
          ),
          "route-after": Schema.optionalKey(
            Schema.String.annotate({
              description: "Earliest time an order should route at",
              format: "date-time",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
    "advanced-instructions": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "strict-position-effect-validation": Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
              default: false,
              examples: [true],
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
          "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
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
    "Request body for submitting an order. Must include `order-type`, `time-in-force`, and at least one leg. `price` and `price-effect` are required for Limit and Stop Limit orders; `stop-trigger` for Stop and Stop Limit orders; and `value` and `value-effect` for Notional Market orders. Conditionally required fields (upstream marks them always-required; the attested behavior differs): `price` + `price-effect` are required for Limit and Stop Limit orders and MUST be omitted on Market orders; `stop-trigger` only for Stop / Stop Limit orders; `value` + `value-effect` only for Notional Market orders. Including a price on a Market order gets the order rejected.",
  identifier: "postAccountsAccountNumberOrders",
});

export type PostAccountsAccountNumberOrdersDryRun = {
  readonly "gtc-date"?: string;
  readonly "order-type":
    | "Limit"
    | "Market"
    | "Marketable Limit"
    | "Notional Market"
    | "Stop"
    | "Stop Limit";
  readonly "stop-trigger"?: string;
  readonly "time-in-force":
    | "Day"
    | "Ext"
    | "Ext Overnight"
    | "GTC"
    | "GTC Ext"
    | "GTC Ext Overnight"
    | "GTD"
    | "IOC";
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly value?: string;
  readonly "value-effect"?: "Credit" | "Debit";
  readonly "automated-source"?: boolean;
  readonly "external-identifier"?: string;
  readonly "partition-key"?: string;
  readonly "preflight-id"?: string;
  readonly source?: string;
  readonly legs: globalThis.ReadonlyArray<
    {
      readonly action:
        | "Allocate"
        | "Buy"
        | "Buy to Close"
        | "Buy to Open"
        | "Sell"
        | "Sell to Close"
        | "Sell to Open";
      readonly "instrument-type":
        | "Cryptocurrency"
        | "Equity"
        | "Equity Option"
        | "Event Contract"
        | "Fixed Income Security"
        | "Future"
        | "Future Option"
        | "Liquidity Pool";
      readonly quantity?: string;
      readonly symbol: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly rules?: {
    readonly "cancel-at"?: string;
    readonly conditions?: globalThis.ReadonlyArray<
      {
        readonly action: "cancel" | "route";
        readonly "instrument-type"?:
          | "Bond"
          | "Cryptocurrency"
          | "Currency Pair"
          | "Equity"
          | "Equity Offering"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Index"
          | "Liquidity Pool"
          | "Unknown"
          | "Warrant";
        readonly symbol?: string;
        readonly comparator: "gte" | "lte";
        readonly indicator: "last" | "nat";
        readonly threshold: string;
        readonly "price-components"?: globalThis.ReadonlyArray<
          {
            readonly "instrument-type":
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly quantity: string;
            readonly "quantity-direction": "Long" | "Short";
            readonly symbol: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "route-after"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "advanced-instructions"?: {
    readonly "strict-position-effect-validation"?: boolean;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun = Schema.StructWithRest(
  Schema.Struct({
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
        format: "date",
      }),
    ),
    "order-type": Schema.Literals([
      "Limit",
      "Market",
      "Marketable Limit",
      "Notional Market",
      "Stop",
      "Stop Limit",
    ]).annotate({
      description:
        "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
      examples: ["Limit"],
    }),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "time-in-force": Schema.Literals([
      "Day",
      "Ext",
      "Ext Overnight",
      "GTC",
      "GTC Ext",
      "GTC Ext Overnight",
      "GTD",
      "IOC",
    ]).annotate({
      description:
        "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
      examples: ["Day"],
    }),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["150.25"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
        examples: ["Debit"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
      }),
    ),
    "automated-source": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If the order was placed from an automated source",
        default: false,
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier for the order",
      }),
    ),
    "partition-key": Schema.optionalKey(
      Schema.String.annotate({ description: "Account partition key" }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Transient order identifier used for matching preflight errors to an individual order",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
      }),
    ),
    legs: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literals([
            "Allocate",
            "Buy",
            "Buy to Close",
            "Buy to Open",
            "Sell",
            "Sell to Close",
            "Sell to Open",
          ]).annotate({
            description:
              "The directional action of the leg. i.e.\n                                  `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close` or `Sell to Open`.\n                                  Note: `Buy` and `Sell` are only applicable to Futures orders.",
          }),
          "instrument-type": Schema.Literals([
            "Cryptocurrency",
            "Equity",
            "Equity Option",
            "Event Contract",
            "Fixed Income Security",
            "Future",
            "Future Option",
            "Liquidity Pool",
          ]).annotate({
            description:
              "The type of Instrument. i.e.\n                                           `Cryptocurrency`, `Equity`, `Equity Option`, `Event Contract`, `Fixed Income Security`, `Future`, `Future Option` or `Liquidity Pool`",
          }),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The size of the contract. Required for all orders but notional market. Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          symbol: Schema.String.annotate({
            description:
              "The Stock Ticker Symbol `AAPL`, OCC Option Symbol `AAPL  191004P00275000`, \\\n                                    TW Future Symbol `/ESZ9`, or TW Future Option Symbol `./ESZ9 EW4U9 190927P2975`",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
    rules: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cancel-at": Schema.optionalKey(
            Schema.String.annotate({
              description: "Latest time an order should be canceled at",
              format: "date-time",
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals(["cancel", "route"]).annotate({
                    description:
                      "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                  }),
                  "instrument-type": Schema.optionalKey(
                    Schema.Literals([
                      "Bond",
                      "Cryptocurrency",
                      "Currency Pair",
                      "Equity",
                      "Equity Offering",
                      "Equity Option",
                      "Event Contract",
                      "Fixed Income Security",
                      "Future",
                      "Future Option",
                      "Index",
                      "Liquidity Pool",
                      "Unknown",
                      "Warrant",
                    ]).annotate({
                      description:
                        "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                    }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                    }),
                  ),
                  comparator: Schema.Literals(["gte", "lte"]).annotate({
                    description:
                      "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                  }),
                  indicator: Schema.Literals(["last", "nat"]).annotate({
                    description:
                      "The indicator for the trigger, currently only supports `last`",
                  }),
                  threshold: Schema.String.annotate({
                    description:
                      'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                  "price-components": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "instrument-type": Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the symbol.",
                          }),
                          quantity: Schema.String.annotate({
                            description:
                              'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "quantity-direction": Schema.Literals([
                            "Long",
                            "Short",
                          ]).annotate({
                            description:
                              "The quantity direction(ie Long or Short) in relation to the symbol",
                          }),
                          symbol: Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
          ),
          "route-after": Schema.optionalKey(
            Schema.String.annotate({
              description: "Earliest time an order should route at",
              format: "date-time",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    ),
    "advanced-instructions": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "strict-position-effect-validation": Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When `true`, the order is rejected if its Open/Close position effect does not match your positions (for example `Sell to Close` with no position to close), instead of being corrected to an opening order when routed. Defaults to `false`.",
              default: false,
              examples: [true],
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
          "Optional routing instructions. By default, a closing action with no position to close is corrected to the matching opening action when routed: `Buy to Close` with no position routes as `Buy to Open`, and `Sell to Close` routes as `Sell to Open`. Set `strict-position-effect-validation` to `true` to have the order rejected instead. See [Open/Close correction](/docs/concepts/orders-and-order-types#openclose-correction).",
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
    "Request body for dry-running an order. Identical in shape to the order submission body; the order is validated and priced but not routed. Conditionally required fields (upstream marks them always-required; the attested behavior differs): `price` + `price-effect` are required for Limit and Stop Limit orders and MUST be omitted on Market orders; `stop-trigger` only for Stop / Stop Limit orders; `value` + `value-effect` only for Notional Market orders. Including a price on a Market order gets the order rejected.",
  identifier: "postAccountsAccountNumberOrdersDryRun",
});

export type PutAccountsAccountNumberOrdersId = {
  readonly "gtc-date"?: string;
  readonly "order-type":
    | "Limit"
    | "Market"
    | "Marketable Limit"
    | "Notional Market"
    | "Stop"
    | "Stop Limit";
  readonly "stop-trigger"?: string;
  readonly "time-in-force":
    | "Day"
    | "Ext"
    | "Ext Overnight"
    | "GTC"
    | "GTC Ext"
    | "GTC Ext Overnight"
    | "GTD"
    | "IOC";
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly value?: string;
  readonly "value-effect"?: "Credit" | "Debit";
  readonly "automated-source"?: boolean;
  readonly "external-identifier"?: string;
  readonly "partition-key"?: string;
  readonly "preflight-id"?: string;
  readonly source?: string;
  readonly rules?: {
    readonly "cancel-at"?: string;
    readonly conditions?: globalThis.ReadonlyArray<
      {
        readonly action: "cancel" | "route";
        readonly "instrument-type"?:
          | "Bond"
          | "Cryptocurrency"
          | "Currency Pair"
          | "Equity"
          | "Equity Offering"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Index"
          | "Liquidity Pool"
          | "Unknown"
          | "Warrant";
        readonly symbol?: string;
        readonly comparator: "gte" | "lte";
        readonly indicator: "last" | "nat";
        readonly threshold: string;
        readonly "price-components"?: globalThis.ReadonlyArray<
          {
            readonly "instrument-type":
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly quantity: string;
            readonly "quantity-direction": "Long" | "Short";
            readonly symbol: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "route-after"?: string;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId = Schema.StructWithRest(
  Schema.Struct({
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
        format: "date",
      }),
    ),
    "order-type": Schema.Literals([
      "Limit",
      "Market",
      "Marketable Limit",
      "Notional Market",
      "Stop",
      "Stop Limit",
    ]).annotate({
      description:
        "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
      examples: ["Limit"],
    }),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "time-in-force": Schema.Literals([
      "Day",
      "Ext",
      "Ext Overnight",
      "GTC",
      "GTC Ext",
      "GTC Ext Overnight",
      "GTD",
      "IOC",
    ]).annotate({
      description:
        "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
      examples: ["Day"],
    }),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["3.0"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
        examples: ["Credit"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
      }),
    ),
    "automated-source": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If the order was placed from an automated source",
        default: false,
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier for the order",
      }),
    ),
    "partition-key": Schema.optionalKey(
      Schema.String.annotate({ description: "Account partition key" }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Transient order identifier used for matching preflight errors to an individual order",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
      }),
    ),
    rules: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cancel-at": Schema.optionalKey(
            Schema.String.annotate({
              description: "Latest time an order should be canceled at",
              format: "date-time",
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals(["cancel", "route"]).annotate({
                    description:
                      "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                  }),
                  "instrument-type": Schema.optionalKey(
                    Schema.Literals([
                      "Bond",
                      "Cryptocurrency",
                      "Currency Pair",
                      "Equity",
                      "Equity Offering",
                      "Equity Option",
                      "Event Contract",
                      "Fixed Income Security",
                      "Future",
                      "Future Option",
                      "Index",
                      "Liquidity Pool",
                      "Unknown",
                      "Warrant",
                    ]).annotate({
                      description:
                        "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                    }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                    }),
                  ),
                  comparator: Schema.Literals(["gte", "lte"]).annotate({
                    description:
                      "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                  }),
                  indicator: Schema.Literals(["last", "nat"]).annotate({
                    description:
                      "The indicator for the trigger, currently only supports `last`",
                  }),
                  threshold: Schema.String.annotate({
                    description:
                      'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                  "price-components": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "instrument-type": Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the symbol.",
                          }),
                          quantity: Schema.String.annotate({
                            description:
                              'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "quantity-direction": Schema.Literals([
                            "Long",
                            "Short",
                          ]).annotate({
                            description:
                              "The quantity direction(ie Long or Short) in relation to the symbol",
                          }),
                          symbol: Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
          ),
          "route-after": Schema.optionalKey(
            Schema.String.annotate({
              description: "Earliest time an order should route at",
              format: "date-time",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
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
    "Request body for replacing a live order. Only `price`, `order-type`, and `time-in-force` may differ from the original; the remaining fields must match the order being replaced. The attested replace request body includes the original order's full `legs` array even though the upstream schema does not list a `legs` property — send the complete original order body with only the permitted fields changed. Conditionally required fields (upstream marks them always-required; the attested behavior differs): `price` + `price-effect` are required for Limit and Stop Limit orders and MUST be omitted on Market orders; `stop-trigger` only for Stop / Stop Limit orders; `value` + `value-effect` only for Notional Market orders. Including a price on a Market order gets the order rejected.",
  identifier: "putAccountsAccountNumberOrdersId",
});

export type PatchAccountsAccountNumberOrdersId = {
  readonly "gtc-date"?: string;
  readonly "order-type":
    | "Limit"
    | "Market"
    | "Marketable Limit"
    | "Notional Market"
    | "Stop"
    | "Stop Limit";
  readonly "stop-trigger"?: string;
  readonly "time-in-force":
    | "Day"
    | "Ext"
    | "Ext Overnight"
    | "GTC"
    | "GTC Ext"
    | "GTC Ext Overnight"
    | "GTD"
    | "IOC";
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly value?: string;
  readonly "value-effect"?: "Credit" | "Debit";
  readonly "automated-source"?: boolean;
  readonly "external-identifier"?: string;
  readonly "partition-key"?: string;
  readonly "preflight-id"?: string;
  readonly source?: string;
  readonly rules?: {
    readonly "cancel-at"?: string;
    readonly conditions?: globalThis.ReadonlyArray<
      {
        readonly action: "cancel" | "route";
        readonly "instrument-type"?:
          | "Bond"
          | "Cryptocurrency"
          | "Currency Pair"
          | "Equity"
          | "Equity Offering"
          | "Equity Option"
          | "Event Contract"
          | "Fixed Income Security"
          | "Future"
          | "Future Option"
          | "Index"
          | "Liquidity Pool"
          | "Unknown"
          | "Warrant";
        readonly symbol?: string;
        readonly comparator: "gte" | "lte";
        readonly indicator: "last" | "nat";
        readonly threshold: string;
        readonly "price-components"?: globalThis.ReadonlyArray<
          {
            readonly "instrument-type":
              | "Bond"
              | "Cryptocurrency"
              | "Currency Pair"
              | "Equity"
              | "Equity Offering"
              | "Equity Option"
              | "Event Contract"
              | "Fixed Income Security"
              | "Future"
              | "Future Option"
              | "Index"
              | "Liquidity Pool"
              | "Unknown"
              | "Warrant";
            readonly quantity: string;
            readonly "quantity-direction": "Long" | "Short";
            readonly symbol: string;
          } & { readonly [x: string]: Schema.Json }
        >;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly "route-after"?: string;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId = Schema.StructWithRest(
  Schema.Struct({
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
        format: "date",
      }),
    ),
    "order-type": Schema.Literals([
      "Limit",
      "Market",
      "Marketable Limit",
      "Notional Market",
      "Stop",
      "Stop Limit",
    ]).annotate({
      description:
        "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
      examples: ["Limit"],
    }),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "time-in-force": Schema.Literals([
      "Day",
      "Ext",
      "Ext Overnight",
      "GTC",
      "GTC Ext",
      "GTC Ext Overnight",
      "GTD",
      "IOC",
    ]).annotate({
      description:
        "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
      examples: ["Day"],
    }),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["151.0"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
        examples: ["Debit"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
      }),
    ),
    "automated-source": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If the order was placed from an automated source",
        default: false,
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier for the order",
      }),
    ),
    "partition-key": Schema.optionalKey(
      Schema.String.annotate({ description: "Account partition key" }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Transient order identifier used for matching preflight errors to an individual order",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
      }),
    ),
    rules: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "cancel-at": Schema.optionalKey(
            Schema.String.annotate({
              description: "Latest time an order should be canceled at",
              format: "date-time",
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: Schema.Literals(["cancel", "route"]).annotate({
                    description:
                      "The action in which the trigger is enacted. i.e.\n                                    `cancel` and `route`",
                  }),
                  "instrument-type": Schema.optionalKey(
                    Schema.Literals([
                      "Bond",
                      "Cryptocurrency",
                      "Currency Pair",
                      "Equity",
                      "Equity Offering",
                      "Equity Option",
                      "Event Contract",
                      "Fixed Income Security",
                      "Future",
                      "Future Option",
                      "Index",
                      "Liquidity Pool",
                      "Unknown",
                      "Warrant",
                    ]).annotate({
                      description:
                        "The instrument's type in relation to the condition. e.g. \\\n                                              `Equity` or `Future`",
                    }),
                  ),
                  symbol: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The symbol to apply the condition to. \\\n                                      e.g Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                    }),
                  ),
                  comparator: Schema.Literals(["gte", "lte"]).annotate({
                    description:
                      "How to compare against the threshold. \\\n                                        Currently Supports `gte` (Greater than or Equal To) or `lte` (Less than or Equal to)",
                  }),
                  indicator: Schema.Literals(["last", "nat"]).annotate({
                    description:
                      "The indicator for the trigger, currently only supports `last`",
                  }),
                  threshold: Schema.String.annotate({
                    description:
                      'The price at which the condition triggers. Decimal value serialized as a JSON string (e.g. "150.25").',
                    format: "decimal",
                  }),
                  "price-components": Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          "instrument-type": Schema.Literals([
                            "Bond",
                            "Cryptocurrency",
                            "Currency Pair",
                            "Equity",
                            "Equity Offering",
                            "Equity Option",
                            "Event Contract",
                            "Fixed Income Security",
                            "Future",
                            "Future Option",
                            "Index",
                            "Liquidity Pool",
                            "Unknown",
                            "Warrant",
                          ]).annotate({
                            description:
                              "The instrument's type in relation to the symbol.",
                          }),
                          quantity: Schema.String.annotate({
                            description:
                              'The Ratio quantity in relation to the symbol Decimal value serialized as a JSON string (e.g. "150.25").',
                            format: "decimal",
                          }),
                          "quantity-direction": Schema.Literals([
                            "Long",
                            "Short",
                          ]).annotate({
                            description:
                              "The quantity direction(ie Long or Short) in relation to the symbol",
                          }),
                          symbol: Schema.String.annotate({
                            description:
                              "The symbol to apply the condition to. \\\n                                      e.g. Stock Ticker Symbol `AAPL` or the TW Future Symbol `/ESZ9`",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ),
          ),
          "route-after": Schema.optionalKey(
            Schema.String.annotate({
              description: "Earliest time an order should route at",
              format: "date-time",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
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
    "Request body for editing a live order's price and execution properties by replacement. Only `price`, `order-type`, and `time-in-force` may change. Conditionally required fields (upstream marks them always-required; the attested behavior differs): `price` + `price-effect` are required for Limit and Stop Limit orders and MUST be omitted on Market orders; `stop-trigger` only for Stop / Stop Limit orders; `value` + `value-effect` only for Notional Market orders. Including a price on a Market order gets the order rejected.",
  identifier: "patchAccountsAccountNumberOrdersId",
});

export type PostAccountsAccountNumberOrdersIdDryRun = {
  readonly "gtc-date"?: string;
  readonly "order-type":
    | "Limit"
    | "Market"
    | "Marketable Limit"
    | "Notional Market"
    | "Stop"
    | "Stop Limit";
  readonly "stop-trigger"?: string;
  readonly "time-in-force":
    | "Day"
    | "Ext"
    | "Ext Overnight"
    | "GTC"
    | "GTC Ext"
    | "GTC Ext Overnight"
    | "GTD"
    | "IOC";
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly value?: string;
  readonly "value-effect"?: "Credit" | "Debit";
  readonly "automated-source"?: boolean;
  readonly "external-identifier"?: string;
  readonly "partition-key"?: string;
  readonly "preflight-id"?: string;
  readonly source?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly action:
        | "Allocate"
        | "Buy"
        | "Buy to Close"
        | "Buy to Open"
        | "Sell"
        | "Sell to Close"
        | "Sell to Open";
      readonly "instrument-type":
        | "Cryptocurrency"
        | "Equity"
        | "Equity Option"
        | "Event Contract"
        | "Fixed Income Security"
        | "Future"
        | "Future Option"
        | "Liquidity Pool";
      readonly quantity?: string;
      readonly symbol: string;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun = Schema.StructWithRest(
  Schema.Struct({
    "gtc-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date in which a GTD order will expire. Can only be provided if time-in-force is GTD.",
        format: "date",
      }),
    ),
    "order-type": Schema.Literals([
      "Limit",
      "Market",
      "Marketable Limit",
      "Notional Market",
      "Stop",
      "Stop Limit",
    ]).annotate({
      description:
        "The type of order in regards to the price. i.e.\n                                    `Limit`, `Market`, `Marketable Limit`, `Notional Market`, `Stop` or `Stop Limit`",
      examples: ["Limit"],
    }),
    "stop-trigger": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price trigger at which a stop or stop-limit order becomes valid. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "time-in-force": Schema.Literals([
      "Day",
      "Ext",
      "Ext Overnight",
      "GTC",
      "GTC Ext",
      "GTC Ext Overnight",
      "GTD",
      "IOC",
    ]).annotate({
      description:
        "The length in time before the order expires. i.e.\n                                       `Day`, `Ext`, `Ext Overnight`, `GTC`, `GTC Ext`, `GTC Ext Overnight`, `GTD` or `IOC`",
      examples: ["Day"],
    }),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price of the Order. Required for limit and stop-limit orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["3.0"],
        format: "decimal",
      }),
    ),
    "price-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the order. i.e. `Credit` or `Debit`",
        examples: ["Credit"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The notional value of the Order, required for notional market orders. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.Literals(["Credit", "Debit"]).annotate({
        description:
          "If pay or receive payment for placing the notional market order. i.e. `Credit` or `Debit`",
      }),
    ),
    "automated-source": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If the order was placed from an automated source",
        default: false,
      }),
    ),
    "external-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier for the order",
      }),
    ),
    "partition-key": Schema.optionalKey(
      Schema.String.annotate({ description: "Account partition key" }),
    ),
    "preflight-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Transient order identifier used for matching preflight errors to an individual order",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description: "The source the order is coming from",
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            action: Schema.Literals([
              "Allocate",
              "Buy",
              "Buy to Close",
              "Buy to Open",
              "Sell",
              "Sell to Close",
              "Sell to Open",
            ]).annotate({ description: "TODO" }),
            "instrument-type": Schema.Literals([
              "Cryptocurrency",
              "Equity",
              "Equity Option",
              "Event Contract",
              "Fixed Income Security",
              "Future",
              "Future Option",
              "Liquidity Pool",
            ]).annotate({ description: "The type of Instrument." }),
            quantity: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'TODO Decimal value serialized as a JSON string (e.g. "150.25").',
                format: "decimal",
              }),
            ),
            symbol: Schema.String.annotate({
              description:
                'Symbol for stock, specific option symbol in the\n          OCC symbology or specific future symbol. e.g. "AAPL", "AAPL  150515C00120000", "/ESM5"',
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ),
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
    "Request body for dry-running a cancel-replace or edit of an existing order. Validated against the preflight checks without routing. Conditionally required fields (upstream marks them always-required; the attested behavior differs): `price` + `price-effect` are required for Limit and Stop Limit orders and MUST be omitted on Market orders; `stop-trigger` only for Stop / Stop Limit orders; `value` + `value-effect` only for Notional Market orders. Including a price on a Market order gets the order rejected.",
  identifier: "postAccountsAccountNumberOrdersIdDryRun",
});

export type GetAccountsAccountNumberComplexOrdersPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberComplexOrdersPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberComplexOrdersQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
};

export const GetAccountsAccountNumberComplexOrdersQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 10, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
});

export type GetAccountsAccountNumberComplexOrders200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<ComplexOrder> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrders200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(ComplexOrder) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/complex-orders"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberComplexOrders401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrders401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberComplexOrders403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrders403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberComplexOrders404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrders404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberComplexOrders429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrders429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberComplexOrdersPathParams = {
  readonly account_number: string;
};

export const PostAccountsAccountNumberComplexOrdersPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type PostAccountsAccountNumberComplexOrdersRequestJson =
  PostAccountsAccountNumberComplexOrders;

export const PostAccountsAccountNumberComplexOrdersRequestJson =
  PostAccountsAccountNumberComplexOrders;

export type PostAccountsAccountNumberComplexOrders201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders201 = Schema.StructWithRest(
  Schema.Struct({
    data: PlacedOrderResponse,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/complex-orders"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostAccountsAccountNumberComplexOrders401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PostAccountsAccountNumberComplexOrders403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PostAccountsAccountNumberComplexOrders404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberComplexOrders422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PostAccountsAccountNumberComplexOrders429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrders429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberComplexOrdersDryRunPathParams = {
  readonly account_number: string;
};

export const PostAccountsAccountNumberComplexOrdersDryRunPathParams =
  Schema.Struct({ account_number: Schema.String });

export type PostAccountsAccountNumberComplexOrdersDryRunRequestJson =
  PostAccountsAccountNumberComplexOrdersDryRun;

export const PostAccountsAccountNumberComplexOrdersDryRunRequestJson =
  PostAccountsAccountNumberComplexOrdersDryRun;

export type PostAccountsAccountNumberComplexOrdersDryRun201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun201 =
  Schema.StructWithRest(
    Schema.Struct({
      data: PlacedOrderResponse,
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/complex-orders/dry-run"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type PostAccountsAccountNumberComplexOrdersDryRun401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersDryRun403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersDryRun404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type PostAccountsAccountNumberComplexOrdersDryRun422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun422 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "preflight_check_failure",
          message: "One or more preflight checks failed",
          errors: [
            {
              code: "preflight_check_failure",
              message: "A specific validation failed for this order.",
            },
          ],
        },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersDryRun429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersDryRun429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberComplexOrdersLivePathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberComplexOrdersLivePathParams =
  Schema.Struct({ account_number: Schema.String });

export type GetAccountsAccountNumberComplexOrdersLive200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<ComplexOrder> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersLive200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.StructWithRest(
        Schema.Struct({ items: Schema.Array(ComplexOrder) }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/complex-orders/live"],
      }),
      pagination: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            "per-page": Schema.optionalKey(Schema.Int),
            "page-offset": Schema.optionalKey(Schema.Int),
            "item-offset": Schema.optionalKey(Schema.Int),
            "total-items": Schema.optionalKey(Schema.Int),
            "total-pages": Schema.optionalKey(Schema.Int),
            "current-item-count": Schema.optionalKey(Schema.Int),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "Paging metadata, present on paginated list responses.",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetAccountsAccountNumberComplexOrdersLive401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersLive401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type GetAccountsAccountNumberComplexOrdersLive403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersLive403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type GetAccountsAccountNumberComplexOrdersLive404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersLive404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberComplexOrdersLive429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersLive429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberComplexOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const GetAccountsAccountNumberComplexOrdersIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetAccountsAccountNumberComplexOrdersId200 = {
  readonly data: ComplexOrder;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersId200 = Schema.StructWithRest(
  Schema.Struct({
    data: ComplexOrder,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/complex-orders/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberComplexOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberComplexOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberComplexOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberComplexOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberComplexOrdersId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type DeleteAccountsAccountNumberComplexOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const DeleteAccountsAccountNumberComplexOrdersIdPathParams =
  Schema.Struct({
    account_number: Schema.String,
    id: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  });

export type DeleteAccountsAccountNumberComplexOrdersId200 = {
  readonly data: ComplexOrder;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: ComplexOrder,
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/complex-orders/{id}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type DeleteAccountsAccountNumberComplexOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type DeleteAccountsAccountNumberComplexOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type DeleteAccountsAccountNumberComplexOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type DeleteAccountsAccountNumberComplexOrdersId422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId422 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "preflight_check_failure",
          message: "One or more preflight checks failed",
          errors: [
            {
              code: "preflight_check_failure",
              message: "A specific validation failed for this order.",
            },
          ],
        },
      },
    ],
  });

export type DeleteAccountsAccountNumberComplexOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberComplexOrdersId429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type PatchAccountsAccountNumberComplexOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const PatchAccountsAccountNumberComplexOrdersIdPathParams =
  Schema.Struct({
    account_number: Schema.String,
    id: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  });

export type PatchAccountsAccountNumberComplexOrdersIdRequestJson =
  PatchAccountsAccountNumberComplexOrdersId;

export const PatchAccountsAccountNumberComplexOrdersIdRequestJson =
  PatchAccountsAccountNumberComplexOrdersId;

export type PatchAccountsAccountNumberComplexOrdersId200 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: PlacedOrderResponse,
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/complex-orders/{id}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type PatchAccountsAccountNumberComplexOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type PatchAccountsAccountNumberComplexOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type PatchAccountsAccountNumberComplexOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type PatchAccountsAccountNumberComplexOrdersId422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId422 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "preflight_check_failure",
          message: "One or more preflight checks failed",
          errors: [
            {
              code: "preflight_check_failure",
              message: "A specific validation failed for this order.",
            },
          ],
        },
      },
    ],
  });

export type PatchAccountsAccountNumberComplexOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberComplexOrdersId429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRunPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const PostAccountsAccountNumberComplexOrdersIdDryRunPathParams =
  Schema.Struct({
    account_number: Schema.String,
    id: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRunRequestJson =
  PostAccountsAccountNumberComplexOrdersIdDryRun;

export const PostAccountsAccountNumberComplexOrdersIdDryRunRequestJson =
  PostAccountsAccountNumberComplexOrdersIdDryRun;

export type PostAccountsAccountNumberComplexOrdersIdDryRun201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun201 =
  Schema.StructWithRest(
    Schema.Struct({
      data: PlacedOrderResponse,
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/complex-orders/{id}/dry-run"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type PostAccountsAccountNumberComplexOrdersIdDryRun401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRun403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRun404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRun422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun422 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "preflight_check_failure",
          message: "One or more preflight checks failed",
          errors: [
            {
              code: "preflight_check_failure",
              message: "A specific validation failed for this order.",
            },
          ],
        },
      },
    ],
  });

export type PostAccountsAccountNumberComplexOrdersIdDryRun429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberComplexOrdersIdDryRun429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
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
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberOrdersPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberOrdersPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberOrdersQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly "end-at"?: string;
  readonly "end-date"?: string;
  readonly "futures-symbol"?: string;
  readonly sort?: "Desc" | "Asc";
  readonly "start-at"?: string;
  readonly "start-date"?: string;
  readonly status?: globalThis.ReadonlyArray<string>;
  readonly "underlying-instrument-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly "without-count"?: boolean;
};

export const GetAccountsAccountNumberOrdersQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  "end-at": Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  "end-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "futures-symbol": Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(
    Schema.Literals(["Desc", "Asc"]).annotate({ default: "Desc" }),
  ),
  "start-at": Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  "start-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  status: Schema.optionalKey(Schema.Array(Schema.String)),
  "underlying-instrument-type": Schema.optionalKey(Schema.String),
  "underlying-symbol": Schema.optionalKey(Schema.String),
  "without-count": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetAccountsAccountNumberOrders200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Order> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(Schema.Struct({ items: Schema.Array(Order) }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]),
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberOrders400 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders400 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrders401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberOrders403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberOrders404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrders429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrders429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrdersPathParams = {
  readonly account_number: string;
};

export const PostAccountsAccountNumberOrdersPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type PostAccountsAccountNumberOrdersRequestJson =
  PostAccountsAccountNumberOrders;

export const PostAccountsAccountNumberOrdersRequestJson =
  PostAccountsAccountNumberOrders;

export type PostAccountsAccountNumberOrders201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders201 = Schema.StructWithRest(
  Schema.Struct({
    data: PlacedOrderResponse,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostAccountsAccountNumberOrders401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PostAccountsAccountNumberOrders403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PostAccountsAccountNumberOrders404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrders422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PostAccountsAccountNumberOrders429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrders429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrdersDryRunPathParams = {
  readonly account_number: string;
};

export const PostAccountsAccountNumberOrdersDryRunPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type PostAccountsAccountNumberOrdersDryRunRequestJson =
  PostAccountsAccountNumberOrdersDryRun;

export const PostAccountsAccountNumberOrdersDryRunRequestJson =
  PostAccountsAccountNumberOrdersDryRun;

export type PostAccountsAccountNumberOrdersDryRun201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun201 = Schema.StructWithRest(
  Schema.Struct({
    data: PlacedOrderResponse,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/dry-run"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostAccountsAccountNumberOrdersDryRun401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PostAccountsAccountNumberOrdersDryRun403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PostAccountsAccountNumberOrdersDryRun404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrdersDryRun422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PostAccountsAccountNumberOrdersDryRun429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersDryRun429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrdersLivePathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberOrdersLivePathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberOrdersLiveQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly status?: globalThis.ReadonlyArray<
    | "Cancelled"
    | "Cancel Requested"
    | "Contingent"
    | "Expired"
    | "Filled"
    | "In Flight"
    | "Live"
    | "Partially Removed"
    | "Received"
    | "Rejected"
    | "Removed"
    | "Replace Requested"
    | "Routed"
  >;
  readonly "underlying-symbol"?: string;
};

export const GetAccountsAccountNumberOrdersLiveQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "Cancelled",
        "Cancel Requested",
        "Contingent",
        "Expired",
        "Filled",
        "In Flight",
        "Live",
        "Partially Removed",
        "Received",
        "Rejected",
        "Removed",
        "Replace Requested",
        "Routed",
      ]),
    ),
  ),
  "underlying-symbol": Schema.optionalKey(Schema.String),
});

export type GetAccountsAccountNumberOrdersLive200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Order> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersLive200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(Schema.Struct({ items: Schema.Array(Order) }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]),
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/live"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberOrdersLive401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersLive401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberOrdersLive403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersLive403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberOrdersLive404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersLive404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrdersLive429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersLive429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const GetAccountsAccountNumberOrdersIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetAccountsAccountNumberOrdersId200 = {
  readonly data: Order;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Order,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberOrdersId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PutAccountsAccountNumberOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const PutAccountsAccountNumberOrdersIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type PutAccountsAccountNumberOrdersIdRequestJson =
  PutAccountsAccountNumberOrdersId;

export const PutAccountsAccountNumberOrdersIdRequestJson =
  PutAccountsAccountNumberOrdersId;

export type PutAccountsAccountNumberOrdersId200 = {
  readonly data: Order;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Order,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutAccountsAccountNumberOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PutAccountsAccountNumberOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PutAccountsAccountNumberOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PutAccountsAccountNumberOrdersId422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PutAccountsAccountNumberOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PutAccountsAccountNumberOrdersId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type DeleteAccountsAccountNumberOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const DeleteAccountsAccountNumberOrdersIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type DeleteAccountsAccountNumberOrdersId200 = {
  readonly data: Order;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Order,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteAccountsAccountNumberOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type DeleteAccountsAccountNumberOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type DeleteAccountsAccountNumberOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type DeleteAccountsAccountNumberOrdersId422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type DeleteAccountsAccountNumberOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DeleteAccountsAccountNumberOrdersId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PatchAccountsAccountNumberOrdersIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const PatchAccountsAccountNumberOrdersIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type PatchAccountsAccountNumberOrdersIdRequestJson =
  PatchAccountsAccountNumberOrdersId;

export const PatchAccountsAccountNumberOrdersIdRequestJson =
  PatchAccountsAccountNumberOrdersId;

export type PatchAccountsAccountNumberOrdersId200 = {
  readonly data: Order;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Order,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PatchAccountsAccountNumberOrdersId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PatchAccountsAccountNumberOrdersId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PatchAccountsAccountNumberOrdersId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PatchAccountsAccountNumberOrdersId422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PatchAccountsAccountNumberOrdersId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PatchAccountsAccountNumberOrdersId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrdersIdDryRunPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const PostAccountsAccountNumberOrdersIdDryRunPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type PostAccountsAccountNumberOrdersIdDryRunRequestJson =
  PostAccountsAccountNumberOrdersIdDryRun;

export const PostAccountsAccountNumberOrdersIdDryRunRequestJson =
  PostAccountsAccountNumberOrdersIdDryRun;

export type PostAccountsAccountNumberOrdersIdDryRun201 = {
  readonly data: PlacedOrderResponse;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun201 = Schema.StructWithRest(
  Schema.Struct({
    data: PlacedOrderResponse,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/orders/{id}/dry-run"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostAccountsAccountNumberOrdersIdDryRun401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type PostAccountsAccountNumberOrdersIdDryRun403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type PostAccountsAccountNumberOrdersIdDryRun404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type PostAccountsAccountNumberOrdersIdDryRun422 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun422 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "preflight_check_failure",
        message: "One or more preflight checks failed",
        errors: [
          {
            code: "preflight_check_failure",
            message: "A specific validation failed for this order.",
          },
        ],
      },
    },
  ],
});

export type PostAccountsAccountNumberOrdersIdDryRun429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const PostAccountsAccountNumberOrdersIdDryRun429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetCustomersCustomerIdOrdersPathParams = {
  readonly customer_id: number;
};

export const GetCustomersCustomerIdOrdersPathParams = Schema.Struct({
  customer_id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetCustomersCustomerIdOrdersQuery = {
  readonly "account-numbers": globalThis.ReadonlyArray<string>;
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly "end-at"?: string;
  readonly "end-date"?: string;
  readonly "futures-symbol"?: string;
  readonly sort?: "Desc" | "Asc";
  readonly "start-at"?: string;
  readonly "start-date"?: string;
  readonly status?: globalThis.ReadonlyArray<string>;
  readonly "underlying-instrument-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly "without-count"?: boolean;
};

export const GetCustomersCustomerIdOrdersQuery = Schema.Struct({
  "account-numbers": Schema.Array(Schema.String),
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  "end-at": Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  "end-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "futures-symbol": Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(
    Schema.Literals(["Desc", "Asc"]).annotate({ default: "Desc" }),
  ),
  "start-at": Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  "start-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  status: Schema.optionalKey(Schema.Array(Schema.String)),
  "underlying-instrument-type": Schema.optionalKey(Schema.String),
  "underlying-symbol": Schema.optionalKey(Schema.String),
  "without-count": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetCustomersCustomerIdOrders200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Order> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(Schema.Struct({ items: Schema.Array(Order) }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]),
    context: Schema.String.annotate({
      examples: ["/customers/{customer_id}/orders"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCustomersCustomerIdOrders400 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders400 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetCustomersCustomerIdOrders401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetCustomersCustomerIdOrders403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetCustomersCustomerIdOrders404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetCustomersCustomerIdOrders429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrders429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetCustomersCustomerIdOrdersLivePathParams = {
  readonly customer_id: number;
};

export const GetCustomersCustomerIdOrdersLivePathParams = Schema.Struct({
  customer_id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetCustomersCustomerIdOrdersLiveQuery = {
  readonly "account-numbers": globalThis.ReadonlyArray<string>;
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
};

export const GetCustomersCustomerIdOrdersLiveQuery = Schema.Struct({
  "account-numbers": Schema.Array(Schema.String),
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
});

export type GetCustomersCustomerIdOrdersLive200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Order> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrdersLive200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(Schema.Struct({ items: Schema.Array(Order) }), [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]),
    context: Schema.String.annotate({
      examples: ["/customers/{customer_id}/orders/live"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCustomersCustomerIdOrdersLive401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrdersLive401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetCustomersCustomerIdOrdersLive403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrdersLive403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetCustomersCustomerIdOrdersLive404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrdersLive404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetCustomersCustomerIdOrdersLive429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetCustomersCustomerIdOrdersLive429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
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
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

class ComplexOrdersGroup extends HttpApiGroup.make("complex-orders").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberComplexOrders",
    "/accounts/:account_number/complex-orders",
    {
      params: GetAccountsAccountNumberComplexOrdersPathParams,
      query: GetAccountsAccountNumberComplexOrdersQuery,
      success: GetAccountsAccountNumberComplexOrders200,
      error: [
        GetAccountsAccountNumberComplexOrders401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberComplexOrders403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberComplexOrders404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberComplexOrders429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberComplexOrders")
    .annotate(OpenApi.Summary, "List Complex Orders")
    .annotate(
      OpenApi.Description,
      "Returns a paginated list of all complex (bracket) orders for the account, such as OTOCO, OCO, OTO, and PAIRS strategies. Each complex order wraps one or more component orders and, where applicable, a trigger order. Use the `page-offset` and `per-page` query parameters to page through results.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberComplexOrders",
    "/accounts/:account_number/complex-orders",
    {
      params: PostAccountsAccountNumberComplexOrdersPathParams,
      payload: PostAccountsAccountNumberComplexOrdersRequestJson,
      success: PostAccountsAccountNumberComplexOrders201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberComplexOrders401.pipe(
          HttpApiSchema.status(401),
        ),
        PostAccountsAccountNumberComplexOrders403.pipe(
          HttpApiSchema.status(403),
        ),
        PostAccountsAccountNumberComplexOrders404.pipe(
          HttpApiSchema.status(404),
        ),
        PostAccountsAccountNumberComplexOrders422.pipe(
          HttpApiSchema.status(422),
        ),
        PostAccountsAccountNumberComplexOrders429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "postAccountsAccountNumberComplexOrders")
    .annotate(OpenApi.Summary, "Submit Complex Order")
    .annotate(
      OpenApi.Description,
      "Submits a new complex (bracket) order from the supplied parameters. Supported strategies are `OTOCO`, `OCO`, `OTO`, and `PAIRS` (`BLAST` is deprecated and unsupported). OTOCO and OTO orders include a `trigger-order` that routes immediately; the remaining `orders` stay in `Contingent` status until the trigger order fills. Run the dry-run endpoint first to validate the order.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberComplexOrdersDryRun",
    "/accounts/:account_number/complex-orders/dry-run",
    {
      params: PostAccountsAccountNumberComplexOrdersDryRunPathParams,
      payload: PostAccountsAccountNumberComplexOrdersDryRunRequestJson,
      success: PostAccountsAccountNumberComplexOrdersDryRun201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberComplexOrdersDryRun401.pipe(
          HttpApiSchema.status(401),
        ),
        PostAccountsAccountNumberComplexOrdersDryRun403.pipe(
          HttpApiSchema.status(403),
        ),
        PostAccountsAccountNumberComplexOrdersDryRun404.pipe(
          HttpApiSchema.status(404),
        ),
        PostAccountsAccountNumberComplexOrdersDryRun422.pipe(
          HttpApiSchema.status(422),
        ),
        PostAccountsAccountNumberComplexOrdersDryRun429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "postAccountsAccountNumberComplexOrdersDryRun",
    )
    .annotate(OpenApi.Summary, "Dry Run Complex Order")
    .annotate(
      OpenApi.Description,
      "Validates a new complex order without routing it, returning the same preflight checks, warnings, buying-power effect, and fee estimate as a live submission. Submit the identical body to `POST /accounts/{account_number}/complex-orders` once it passes.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberComplexOrdersLive",
    "/accounts/:account_number/complex-orders/live",
    {
      params: GetAccountsAccountNumberComplexOrdersLivePathParams,
      success: GetAccountsAccountNumberComplexOrdersLive200,
      error: [
        GetAccountsAccountNumberComplexOrdersLive401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberComplexOrdersLive403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberComplexOrdersLive404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberComplexOrdersLive429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberComplexOrdersLive")
    .annotate(OpenApi.Summary, "List Today's Complex Orders")
    .annotate(
      OpenApi.Description,
      "Returns all complex orders that had a component order placed today, regardless of current status. Despite the `live` name, the response includes orders that were cancelled, rejected, or filled today as well as still-working orders.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberComplexOrdersId",
    "/accounts/:account_number/complex-orders/:id",
    {
      params: GetAccountsAccountNumberComplexOrdersIdPathParams,
      success: GetAccountsAccountNumberComplexOrdersId200,
      error: [
        GetAccountsAccountNumberComplexOrdersId401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberComplexOrdersId403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberComplexOrdersId404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberComplexOrdersId429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberComplexOrdersId")
    .annotate(OpenApi.Summary, "Get Complex Order")
    .annotate(
      OpenApi.Description,
      "Returns the full representation of a single complex order by its id, including its trigger order (if any), all component orders, and any related (replaced or terminal) orders. The `id` must be the complex order id, not a component or trigger order id.",
    ),
  HttpApiEndpoint.delete(
    "deleteAccountsAccountNumberComplexOrdersId",
    "/accounts/:account_number/complex-orders/:id",
    {
      params: DeleteAccountsAccountNumberComplexOrdersIdPathParams,
      success: DeleteAccountsAccountNumberComplexOrdersId200,
      error: [
        DeleteAccountsAccountNumberComplexOrdersId401.pipe(
          HttpApiSchema.status(401),
        ),
        DeleteAccountsAccountNumberComplexOrdersId403.pipe(
          HttpApiSchema.status(403),
        ),
        DeleteAccountsAccountNumberComplexOrdersId404.pipe(
          HttpApiSchema.status(404),
        ),
        DeleteAccountsAccountNumberComplexOrdersId422.pipe(
          HttpApiSchema.status(422),
        ),
        DeleteAccountsAccountNumberComplexOrdersId429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "deleteAccountsAccountNumberComplexOrdersId")
    .annotate(OpenApi.Summary, "Cancel Complex Order")
    .annotate(
      OpenApi.Description,
      "Requests cancellation of all non-terminal component orders of a complex order. The `id` must be the complex order id, not its trigger order id or any nested order id. Successfully requested components transition to `Cancel Requested` and then `Cancelled` once the exchange confirms.",
    ),
  HttpApiEndpoint.patch(
    "patchAccountsAccountNumberComplexOrdersId",
    "/accounts/:account_number/complex-orders/:id",
    {
      params: PatchAccountsAccountNumberComplexOrdersIdPathParams,
      payload: PatchAccountsAccountNumberComplexOrdersIdRequestJson,
      success: PatchAccountsAccountNumberComplexOrdersId200,
      error: [
        PatchAccountsAccountNumberComplexOrdersId401.pipe(
          HttpApiSchema.status(401),
        ),
        PatchAccountsAccountNumberComplexOrdersId403.pipe(
          HttpApiSchema.status(403),
        ),
        PatchAccountsAccountNumberComplexOrdersId404.pipe(
          HttpApiSchema.status(404),
        ),
        PatchAccountsAccountNumberComplexOrdersId422.pipe(
          HttpApiSchema.status(422),
        ),
        PatchAccountsAccountNumberComplexOrdersId429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "patchAccountsAccountNumberComplexOrdersId")
    .annotate(OpenApi.Summary, "Edit PAIRS Complex Order")
    .annotate(
      OpenApi.Description,
      "Edits the ratio-price threshold (and its comparator) of a working PAIRS complex order. Only PAIRS orders can be edited through this endpoint.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberComplexOrdersIdDryRun",
    "/accounts/:account_number/complex-orders/:id/dry-run",
    {
      params: PostAccountsAccountNumberComplexOrdersIdDryRunPathParams,
      payload: PostAccountsAccountNumberComplexOrdersIdDryRunRequestJson,
      success: PostAccountsAccountNumberComplexOrdersIdDryRun201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberComplexOrdersIdDryRun401.pipe(
          HttpApiSchema.status(401),
        ),
        PostAccountsAccountNumberComplexOrdersIdDryRun403.pipe(
          HttpApiSchema.status(403),
        ),
        PostAccountsAccountNumberComplexOrdersIdDryRun404.pipe(
          HttpApiSchema.status(404),
        ),
        PostAccountsAccountNumberComplexOrdersIdDryRun422.pipe(
          HttpApiSchema.status(422),
        ),
        PostAccountsAccountNumberComplexOrdersIdDryRun429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "postAccountsAccountNumberComplexOrdersIdDryRun",
    )
    .annotate(OpenApi.Summary, "Dry Run Complex Order Edit")
    .annotate(
      OpenApi.Description,
      "Validates an edit to an existing complex order (the ratio-price threshold of a PAIRS order) without routing it. Returns the preflight checks, warnings, buying-power effect, and fee estimate for the proposed edit.",
    ),
) {}

class OrdersGroup extends HttpApiGroup.make("orders").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberOrders",
    "/accounts/:account_number/orders",
    {
      params: GetAccountsAccountNumberOrdersPathParams,
      query: GetAccountsAccountNumberOrdersQuery,
      success: GetAccountsAccountNumberOrders200,
      error: [
        GetAccountsAccountNumberOrders400.pipe(HttpApiSchema.status(400)),
        GetAccountsAccountNumberOrders401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberOrders403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberOrders404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberOrders429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberOrders")
    .annotate(OpenApi.Summary, "Search Orders")
    .annotate(
      OpenApi.Description,
      "Returns a paginated list of the account's orders, filterable by date range, underlying symbol, instrument type, and status. Results default to descending chronological order; pass `sort=Asc` to reverse. Use `page-offset` and `per-page` to page through results. At least one of `start-date` or `start-at` is required; a request that sends neither is rejected with a 400.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberOrders",
    "/accounts/:account_number/orders",
    {
      params: PostAccountsAccountNumberOrdersPathParams,
      payload: PostAccountsAccountNumberOrdersRequestJson,
      success: PostAccountsAccountNumberOrders201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberOrders401.pipe(HttpApiSchema.status(401)),
        PostAccountsAccountNumberOrders403.pipe(HttpApiSchema.status(403)),
        PostAccountsAccountNumberOrders404.pipe(HttpApiSchema.status(404)),
        PostAccountsAccountNumberOrders422.pipe(HttpApiSchema.status(422)),
        PostAccountsAccountNumberOrders429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "postAccountsAccountNumberOrders")
    .annotate(OpenApi.Summary, "Submit Order")
    .annotate(
      OpenApi.Description,
      "Submits an order for the account and routes it to an exchange. The response includes the new order id, its status (often `Routed`), and the buying-power and fee impact. Run the same body through the dry-run endpoint first to confirm it will be accepted.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberOrdersDryRun",
    "/accounts/:account_number/orders/dry-run",
    {
      params: PostAccountsAccountNumberOrdersDryRunPathParams,
      payload: PostAccountsAccountNumberOrdersDryRunRequestJson,
      success: PostAccountsAccountNumberOrdersDryRun201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberOrdersDryRun401.pipe(
          HttpApiSchema.status(401),
        ),
        PostAccountsAccountNumberOrdersDryRun403.pipe(
          HttpApiSchema.status(403),
        ),
        PostAccountsAccountNumberOrdersDryRun404.pipe(
          HttpApiSchema.status(404),
        ),
        PostAccountsAccountNumberOrdersDryRun422.pipe(
          HttpApiSchema.status(422),
        ),
        PostAccountsAccountNumberOrdersDryRun429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "postAccountsAccountNumberOrdersDryRun")
    .annotate(OpenApi.Summary, "Dry Run Order")
    .annotate(
      OpenApi.Description,
      "Runs the full preflight checks for an order without routing it, returning warnings, the buying-power effect, and an estimated fee calculation. A warning here means the order would be rejected if actually submitted. When ready, post the identical body to `POST /accounts/{account_number}/orders`.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberOrdersLive",
    "/accounts/:account_number/orders/live",
    {
      params: GetAccountsAccountNumberOrdersLivePathParams,
      query: GetAccountsAccountNumberOrdersLiveQuery,
      success: GetAccountsAccountNumberOrdersLive200,
      error: [
        GetAccountsAccountNumberOrdersLive401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberOrdersLive403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberOrdersLive404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberOrdersLive429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberOrdersLive")
    .annotate(OpenApi.Summary, "List Today's Orders")
    .annotate(
      OpenApi.Description,
      "Returns all orders that were created or updated during the current trading day, in any status. Despite the `live` name, the response also includes orders cancelled, rejected, filled, or expired today, plus older GTC orders that are still working.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberOrdersId",
    "/accounts/:account_number/orders/:id",
    {
      params: GetAccountsAccountNumberOrdersIdPathParams,
      success: GetAccountsAccountNumberOrdersId200,
      error: [
        GetAccountsAccountNumberOrdersId401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberOrdersId403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberOrdersId404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberOrdersId429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberOrdersId")
    .annotate(OpenApi.Summary, "Get Order")
    .annotate(
      OpenApi.Description,
      "Returns a single order by its id, including its legs, fills, current status, and tracking details. Use this to follow an order's progress through the submission, working, and terminal phases.",
    ),
  HttpApiEndpoint.put(
    "putAccountsAccountNumberOrdersId",
    "/accounts/:account_number/orders/:id",
    {
      params: PutAccountsAccountNumberOrdersIdPathParams,
      payload: PutAccountsAccountNumberOrdersIdRequestJson,
      success: PutAccountsAccountNumberOrdersId200,
      error: [
        PutAccountsAccountNumberOrdersId401.pipe(HttpApiSchema.status(401)),
        PutAccountsAccountNumberOrdersId403.pipe(HttpApiSchema.status(403)),
        PutAccountsAccountNumberOrdersId404.pipe(HttpApiSchema.status(404)),
        PutAccountsAccountNumberOrdersId422.pipe(HttpApiSchema.status(422)),
        PutAccountsAccountNumberOrdersId429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "putAccountsAccountNumberOrdersId")
    .annotate(OpenApi.Summary, "Replace Order")
    .annotate(
      OpenApi.Description,
      "Cancel-replaces a live order with a new one. Only `price`, `order-type`, and `time-in-force` may change; the rest of the body must match the original order. The replacement stays `Contingent` until the original is cancelled, and any fill of the original aborts the replacement.",
    ),
  HttpApiEndpoint.delete(
    "deleteAccountsAccountNumberOrdersId",
    "/accounts/:account_number/orders/:id",
    {
      params: DeleteAccountsAccountNumberOrdersIdPathParams,
      success: DeleteAccountsAccountNumberOrdersId200,
      error: [
        DeleteAccountsAccountNumberOrdersId401.pipe(HttpApiSchema.status(401)),
        DeleteAccountsAccountNumberOrdersId403.pipe(HttpApiSchema.status(403)),
        DeleteAccountsAccountNumberOrdersId404.pipe(HttpApiSchema.status(404)),
        DeleteAccountsAccountNumberOrdersId422.pipe(HttpApiSchema.status(422)),
        DeleteAccountsAccountNumberOrdersId429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "deleteAccountsAccountNumberOrdersId")
    .annotate(OpenApi.Summary, "Cancel Order")
    .annotate(
      OpenApi.Description,
      "Requests cancellation of a live order. On success the order transitions to `Cancel Requested` while tastytrade confirms with the exchange, then to `Cancelled`. Cancelling an order that is already in a terminal status returns 422.",
    ),
  HttpApiEndpoint.patch(
    "patchAccountsAccountNumberOrdersId",
    "/accounts/:account_number/orders/:id",
    {
      params: PatchAccountsAccountNumberOrdersIdPathParams,
      payload: PatchAccountsAccountNumberOrdersIdRequestJson,
      success: PatchAccountsAccountNumberOrdersId200,
      error: [
        PatchAccountsAccountNumberOrdersId401.pipe(HttpApiSchema.status(401)),
        PatchAccountsAccountNumberOrdersId403.pipe(HttpApiSchema.status(403)),
        PatchAccountsAccountNumberOrdersId404.pipe(HttpApiSchema.status(404)),
        PatchAccountsAccountNumberOrdersId422.pipe(HttpApiSchema.status(422)),
        PatchAccountsAccountNumberOrdersId429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "patchAccountsAccountNumberOrdersId")
    .annotate(OpenApi.Summary, "Edit Order")
    .annotate(
      OpenApi.Description,
      "Edits the price and execution properties of a live order by replacement. Only `price`, `order-type`, and `time-in-force` may change. As with a full replace, any fill of the original order aborts the edit.",
    ),
  HttpApiEndpoint.post(
    "postAccountsAccountNumberOrdersIdDryRun",
    "/accounts/:account_number/orders/:id/dry-run",
    {
      params: PostAccountsAccountNumberOrdersIdDryRunPathParams,
      payload: PostAccountsAccountNumberOrdersIdDryRunRequestJson,
      success: PostAccountsAccountNumberOrdersIdDryRun201.pipe(
        HttpApiSchema.status(201),
      ),
      error: [
        PostAccountsAccountNumberOrdersIdDryRun401.pipe(
          HttpApiSchema.status(401),
        ),
        PostAccountsAccountNumberOrdersIdDryRun403.pipe(
          HttpApiSchema.status(403),
        ),
        PostAccountsAccountNumberOrdersIdDryRun404.pipe(
          HttpApiSchema.status(404),
        ),
        PostAccountsAccountNumberOrdersIdDryRun422.pipe(
          HttpApiSchema.status(422),
        ),
        PostAccountsAccountNumberOrdersIdDryRun429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "postAccountsAccountNumberOrdersIdDryRun")
    .annotate(OpenApi.Summary, "Dry Run Order Edit")
    .annotate(
      OpenApi.Description,
      "Runs the preflight checks for a cancel-replace or edit of an existing order without routing it. Use this to confirm a replacement order will be accepted before calling the `PUT` or `PATCH` endpoint.",
    ),
  HttpApiEndpoint.get(
    "getCustomersCustomerIdOrders",
    "/customers/:customer_id/orders",
    {
      params: GetCustomersCustomerIdOrdersPathParams,
      query: GetCustomersCustomerIdOrdersQuery,
      success: GetCustomersCustomerIdOrders200,
      error: [
        GetCustomersCustomerIdOrders400.pipe(HttpApiSchema.status(400)),
        GetCustomersCustomerIdOrders401.pipe(HttpApiSchema.status(401)),
        GetCustomersCustomerIdOrders403.pipe(HttpApiSchema.status(403)),
        GetCustomersCustomerIdOrders404.pipe(HttpApiSchema.status(404)),
        GetCustomersCustomerIdOrders429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getCustomersCustomerIdOrders")
    .annotate(OpenApi.Summary, "Search Customer Orders")
    .annotate(
      OpenApi.Description,
      "Returns a paginated list of orders across all of the customer's accounts, filterable by date range, underlying symbol, instrument type, and status. Results default to descending chronological order; pass `sort=Asc` to reverse. Use `page-offset` and `per-page` to page through results. At least one of `start-date` or `start-at` is required; a request that sends neither is rejected with a 400.",
    ),
  HttpApiEndpoint.get(
    "getCustomersCustomerIdOrdersLive",
    "/customers/:customer_id/orders/live",
    {
      params: GetCustomersCustomerIdOrdersLivePathParams,
      query: GetCustomersCustomerIdOrdersLiveQuery,
      success: GetCustomersCustomerIdOrdersLive200,
      error: [
        GetCustomersCustomerIdOrdersLive401.pipe(HttpApiSchema.status(401)),
        GetCustomersCustomerIdOrdersLive403.pipe(HttpApiSchema.status(403)),
        GetCustomersCustomerIdOrdersLive404.pipe(HttpApiSchema.status(404)),
        GetCustomersCustomerIdOrdersLive429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getCustomersCustomerIdOrdersLive")
    .annotate(OpenApi.Summary, "List Customer's Today's Orders")
    .annotate(
      OpenApi.Description,
      "Returns a paginated list of orders from the current trading day for the given account numbers, in any status, not only `Live`. Use `page-offset` and `per-page` to page through results (default 100 per page, maximum 200); the response carries a top-level `pagination` block. In API version `20250813` this endpoint is not paginated and returns every order in a single response.",
    ),
) {}

export class TastytradeOrdersApi extends HttpApi.make("TastytradeOrdersApi")
  .annotate(OpenApi.Title, "Orders")
  .annotate(OpenApi.Version, "0.0.1")
  .annotate(OpenApi.Description, "tastytrade Orders API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(ComplexOrdersGroup, OrdersGroup) {}
