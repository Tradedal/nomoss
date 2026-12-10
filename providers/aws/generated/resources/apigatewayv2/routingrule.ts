// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

type MatchHeaderValue = {
  readonly Header: string;
  readonly ValueGlob: string;
} & {
  readonly [x: string]: ResourceInputJson;
};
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
type MatchHeaders = {
  readonly AnyOf: globalThis.ReadonlyArray<MatchHeaderValue>;
} & {
  readonly [x: string]: ResourceInputJson;
};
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
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "The string of the case sensitive base path to be matched.",
});
type MatchBasePaths = {
  readonly AnyOf: ResourceInputItems;
} & {
  readonly [x: string]: ResourceInputJson;
};
const MatchBasePaths = Schema.StructWithRest(
  Schema.Struct({ AnyOf: ResourceInputItems }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Represents a ``MatchBasePaths`` condition.",
  identifier: "MatchBasePaths",
});
type Condition = {
  readonly MatchHeaders?: MatchHeaders;
  readonly MatchBasePaths?: MatchBasePaths;
} & {
  readonly [x: string]: ResourceInputJson;
};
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
type ActionInvokeApi = {
  readonly ApiId: string;
  readonly Stage: string;
  readonly StripBasePath?: boolean;
} & {
  readonly [x: string]: ResourceInputJson;
};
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
type Action = {
  readonly InvokeApi: ActionInvokeApi;
} & {
  readonly [x: string]: ResourceInputJson;
};
const Action = Schema.StructWithRest(
  Schema.Struct({ InvokeApi: ActionInvokeApi }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Represents a routing rule action. The only supported action is ``invokeApi``.",
  identifier: "Action",
});
type MatchHeaderValue_1 = {
  readonly Header: string;
  readonly ValueGlob: string;
} & {
  readonly [x: string]: Schema.Json;
};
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
type MatchHeaders_1 = {
  readonly AnyOf: globalThis.ReadonlyArray<MatchHeaderValue_1>;
} & {
  readonly [x: string]: Schema.Json;
};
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
type MatchBasePaths_1 = {
  readonly AnyOf: ResourceInputItems;
} & {
  readonly [x: string]: Schema.Json;
};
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
type Condition_1 = {
  readonly MatchHeaders?: MatchHeaders_1;
  readonly MatchBasePaths?: MatchBasePaths_1;
} & {
  readonly [x: string]: Schema.Json;
};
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
type ActionInvokeApi_1 = {
  readonly ApiId: string;
  readonly Stage: string;
  readonly StripBasePath?: boolean;
} & {
  readonly [x: string]: Schema.Json;
};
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
type Action_1 = {
  readonly InvokeApi: ActionInvokeApi_1;
} & {
  readonly [x: string]: Schema.Json;
};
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
export interface AWSRoutingRuleProps {
  readonly DomainNameArn: string;
  readonly Priority: number;
  readonly Conditions: globalThis.ReadonlyArray<Condition>;
  readonly Actions: globalThis.ReadonlyArray<Action>;
}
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
    DomainNameArn: Schema.String.annotate({
      description: "The ARN of the domain name.",
    }),
    Priority: Schema.Number.annotate({
      description:
        "The order in which API Gateway evaluates a rule. Priority is evaluated from the lowest value to the highest value. Rules can't have the same priority. Priority values 1-1,000,000 are supported.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
export interface AWSRoutingRuleOutputs {
  readonly RoutingRuleArn?: string;
  readonly RoutingRuleId?: string;
}
export const AWSRoutingRuleOutputsSchema = Schema.Struct({
  RoutingRuleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RoutingRuleId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
export interface AWSRoutingRuleRequest {
  readonly DomainNameArn: string;
  readonly Priority: number;
  readonly Conditions: globalThis.ReadonlyArray<Condition_1>;
  readonly Actions: globalThis.ReadonlyArray<Action_1>;
}
export const AWSRoutingRuleRequestSchema = Schema.Struct({
  DomainNameArn: Schema.String.annotate({
    description: "The ARN of the domain name.",
  }),
  Priority: Schema.Number.annotate({
    description:
      "The order in which API Gateway evaluates a rule. Priority is evaluated from the lowest value to the highest value. Rules can't have the same priority. Priority values 1-1,000,000 are supported.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  Conditions: Schema.Array(Condition_1).annotate({
    description: "The conditions of the routing rule.",
  }),
  Actions: Schema.Array(Action_1).annotate({
    description:
      "The resulting action based on matching a routing rules condition. Only InvokeApi is supported.",
  }),
});
/**
 * The AWSRoutingRuleRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRoutingRuleRelationshipIssues = [];
export const AWSRoutingRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("routingrule"),
});
/**
 * The AWSRoutingRuleResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRoutingRule resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRoutingRule = Effect.fn("AWSRoutingRule")(function* (input: {
  logicalId: string;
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
