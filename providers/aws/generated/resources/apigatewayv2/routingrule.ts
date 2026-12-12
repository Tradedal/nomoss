// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const MatchHeaderValue = Schema.StructWithRest(
  Schema.Struct({
    Header: Schema.String.annotate({
      description:
        "The case insensitive header name to be matched. The header name must be less than 40 characters and the only allowed characters are ``a-z``, ``A-Z``, ``0-9``, and the following special characters: ``*?-!#$%&'.^_`|~.``.",
    }),
    ValueGlob: Schema.String.annotate({
      description:
        "The case sensitive header glob value to be matched against entire header value. The header glob value must be less than 128 characters and the only allowed characters are ``a-z``, ``A-Z``, ``0-9``, and the following special characters: ``*?-!#$%&'.^_`|~``. Wildcard matching is supported for header glob values but must be for ``*prefix-match``, ``suffix-match*``, or ``*infix*-match``.",
    }),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Represents a ``MatchHeaderValue``.",
  identifier: "MatchHeaderValue",
});

const MatchHeaders = Schema.StructWithRest(
  Schema.Struct({
    AnyOf: Schema.Array(MatchHeaderValue).annotate({
      description:
        "The header name and header value glob to be matched. The matchHeaders condition is matched if any of the header name and header value globs are matched.",
    }),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Represents a ``MatchHeaders`` condition.",
  identifier: "MatchHeaders",
});

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "The string of the case sensitive base path to be matched.",
});

const MatchBasePaths = Schema.StructWithRest(
  Schema.Struct({ AnyOf: ResourceInputItems }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Represents a ``MatchBasePaths`` condition.",
  identifier: "MatchBasePaths",
});

const Condition = Schema.StructWithRest(
  Schema.Struct({
    MatchHeaders: Schema.optionalKey(MatchHeaders),
    MatchBasePaths: Schema.optionalKey(MatchBasePaths),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Represents a condition. Conditions can contain up to two ``matchHeaders`` conditions and one ``matchBasePaths`` conditions. API Gateway evaluates header conditions and base path conditions together. You can only use AND between header and base path conditions.",
  identifier: "Condition",
});

const ActionInvokeApi = Schema.StructWithRest(
  Schema.Struct({
    ApiId: Schema.String.annotate({
      description: "The API identifier of the target API.",
    }),
    Stage: Schema.String.annotate({
      description: "The name of the target stage.",
    }),
    StripBasePath: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The strip base path setting. When true, API Gateway strips the incoming matched base path when forwarding the request to the target API.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Represents an InvokeApi action.",
  identifier: "ActionInvokeApi",
});

const Action = Schema.StructWithRest(
  Schema.Struct({ InvokeApi: ActionInvokeApi }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Represents a routing rule action. The only supported action is ``invokeApi``.",
  identifier: "Action",
});

const MatchHeaderValue_1 = Schema.StructWithRest(
  Schema.Struct({
    Header: Schema.String.annotate({
      description:
        "The case insensitive header name to be matched. The header name must be less than 40 characters and the only allowed characters are ``a-z``, ``A-Z``, ``0-9``, and the following special characters: ``*?-!#$%&'.^_`|~.``.",
    }),
    ValueGlob: Schema.String.annotate({
      description:
        "The case sensitive header glob value to be matched against entire header value. The header glob value must be less than 128 characters and the only allowed characters are ``a-z``, ``A-Z``, ``0-9``, and the following special characters: ``*?-!#$%&'.^_`|~``. Wildcard matching is supported for header glob values but must be for ``*prefix-match``, ``suffix-match*``, or ``*infix*-match``.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a ``MatchHeaderValue``.",
  identifier: "MatchHeaderValue_1",
});

const MatchHeaders_1 = Schema.StructWithRest(
  Schema.Struct({
    AnyOf: Schema.Array(MatchHeaderValue_1).annotate({
      description:
        "The header name and header value glob to be matched. The matchHeaders condition is matched if any of the header name and header value globs are matched.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a ``MatchHeaders`` condition.",
  identifier: "MatchHeaders_1",
});

const MatchBasePaths_1 = Schema.StructWithRest(
  Schema.Struct({ AnyOf: ResourceInputItems }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Represents a ``MatchBasePaths`` condition.",
  identifier: "MatchBasePaths_1",
});

const Condition_1 = Schema.StructWithRest(
  Schema.Struct({
    MatchHeaders: Schema.optionalKey(MatchHeaders_1),
    MatchBasePaths: Schema.optionalKey(MatchBasePaths_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Represents a condition. Conditions can contain up to two ``matchHeaders`` conditions and one ``matchBasePaths`` conditions. API Gateway evaluates header conditions and base path conditions together. You can only use AND between header and base path conditions.",
  identifier: "Condition_1",
});

const ActionInvokeApi_1 = Schema.StructWithRest(
  Schema.Struct({
    ApiId: Schema.String.annotate({
      description: "The API identifier of the target API.",
    }),
    Stage: Schema.String.annotate({
      description: "The name of the target stage.",
    }),
    StripBasePath: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The strip base path setting. When true, API Gateway strips the incoming matched base path when forwarding the request to the target API.",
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
  description: "Represents an InvokeApi action.",
  identifier: "ActionInvokeApi_1",
});

const Action_1 = Schema.StructWithRest(
  Schema.Struct({ InvokeApi: ActionInvokeApi_1 }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Represents a routing rule action. The only supported action is ``invokeApi``.",
  identifier: "Action_1",
});

export type AWSRoutingRuleProps = typeof AWSRoutingRulePropsSchema.Type;

export const AWSRoutingRuleResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "apigatewayv2",
    resource: "routingrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainNameArn"]],
    },
    primaryIdentifier: ["/properties/RoutingRuleArn"],
  },
);

export const AWSRoutingRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainNameArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainNameArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ARN of the domain name." }),
    ]),
    Priority: Schema.Number.annotate({
      description:
        "The order in which API Gateway evaluates a rule. Priority is evaluated from the lowest value to the highest value. Rules can't have the same priority. Priority values 1-1,000,000 are supported.",
    }).check(Schema.isInt()),
    Conditions: Schema.Array(Condition).annotate({
      description: "The conditions of the routing rule.",
    }),
    Actions: Schema.Array(Action).annotate({
      description:
        "The resulting action based on matching a routing rules condition. Only InvokeApi is supported.",
    }),
  }),
  AWSRoutingRuleResourceSchema,
);

export type AWSRoutingRuleOutputs = typeof AWSRoutingRuleOutputsSchema.Type;

export const AWSRoutingRuleOutputsSchema = Schema.Struct({
  RoutingRuleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RoutingRuleId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DomainNameArn: Schema.String.annotate({
    description: "The ARN of the domain name.",
  }),
});

export type AWSRoutingRuleRequest = typeof AWSRoutingRuleRequestSchema.Type;

export const AWSRoutingRuleRequestSchema = Schema.Struct({
  DomainNameArn: Schema.String.annotate({
    description: "The ARN of the domain name.",
  }),
  Priority: Schema.Number.annotate({
    description:
      "The order in which API Gateway evaluates a rule. Priority is evaluated from the lowest value to the highest value. Rules can't have the same priority. Priority values 1-1,000,000 are supported.",
  }).check(Schema.isInt()),
  Conditions: Schema.Array(Condition_1).annotate({
    description: "The conditions of the routing rule.",
  }),
  Actions: Schema.Array(Action_1).annotate({
    description:
      "The resulting action based on matching a routing rules condition. Only InvokeApi is supported.",
  }),
});

export const AWSRoutingRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("routingrule"),
});

/**
 * The AWSRoutingRuleResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRoutingRuleResource<
  Props = AWSRoutingRuleProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "routingrule";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "apigatewayv2",
        resource: "routingrule",
      },
    });
  }
  /**
   * The RoutingRuleArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RoutingRuleArn(): Required<AWSRoutingRuleOutputs>["RoutingRuleArn"] {
    const value: Required<AWSRoutingRuleOutputs>["RoutingRuleArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RoutingRuleArn",
        Schema.requiredKey(AWSRoutingRuleOutputsSchema.fields.RoutingRuleArn),
      );
    return value;
  }
  /**
   * The RoutingRuleId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RoutingRuleId(): Required<AWSRoutingRuleOutputs>["RoutingRuleId"] {
    const value: Required<AWSRoutingRuleOutputs>["RoutingRuleId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RoutingRuleId",
        Schema.requiredKey(AWSRoutingRuleOutputsSchema.fields.RoutingRuleId),
      );
    return value;
  }
  /**
   * The DomainNameArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainNameArn(): Required<AWSRoutingRuleOutputs>["DomainNameArn"] {
    const value: Required<AWSRoutingRuleOutputs>["DomainNameArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainNameArn",
        AWSRoutingRuleOutputsSchema.fields.DomainNameArn,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRoutingRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRoutingRuleOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRoutingRuleDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRoutingRuleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRoutingRuleResource<Props> {
  const resource: AWSRoutingRuleResource<Props> =
    new AWSRoutingRuleResource<Props>(key, props, binding);
  return resource;
}

export const AWSRoutingRule = Effect.fn("AWSRoutingRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRoutingRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRoutingRulePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSRoutingRuleResourceTypeSchema, {
    propsSchema: AWSRoutingRulePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRoutingRuleRequestSchema,
    outputsSchema: AWSRoutingRuleOutputsSchema,
    props,
  });
  const resource: AWSRoutingRuleResource = createAWSRoutingRuleDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
