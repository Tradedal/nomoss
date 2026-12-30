// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
);

const LogGroup = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [\\.\\-_/#A-Za-z0-9]+",
    identifier: "LogGroup",
  }),
);

const ResourceInputAlternatives = Schema.Literals([
  "CWLI",
  "SQL",
  "PPL",
]).annotate({
  description:
    "Query language of the query string. Possible values are CWLI, SQL, PPL, with CWLI being the default.",
});

const QueryParameter = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the query parameter. A query parameter name must start with a letter or underscore, and contain only letters, digits, and underscores.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  DefaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The default value to use for this query parameter if no value is supplied at execution time.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the query parameter that explains its purpose or expected values.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
}).annotate({
  description:
    "This structure defines a query parameter for a saved CloudWatch Logs Insights query definition. Query parameters are supported only for Logs Insights QL queries. They are placeholder variables that you can reference in a query string using the {{parameterName}} syntax. Each parameter can include a default value and a description.",
  identifier: "QueryParameter",
});

const ResourceInputItems = Schema.Array(QueryParameter)
  .annotate({
    description:
      "Use this parameter to include specific query parameters as part of your query definition. Query parameters are supported only for Logs Insights QL queries. Query parameters allow you to use placeholder variables in your query string that are substituted with values at execution time. Use the {{parameterName}} syntax in your query string to reference a parameter.",
  })
  .check(Schema.isMaxLength(20));

export type AWSQueryDefinitionProps = typeof AWSQueryDefinitionPropsSchema.Type;

export const AWSQueryDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "querydefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/QueryDefinitionId"],
  });

export const AWSQueryDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "A name for the saved query definition",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    QueryString: Schema.String.annotate({
      description: "The query string to use for this definition",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10000)),
    LogGroupNames: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("logs"),
                resource: Schema.Literal("loggroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["LogGroupName"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          LogGroup,
        ]),
      ).annotate({
        description:
          "Optionally define specific log groups as part of your query definition",
      }),
    ),
    QueryLanguage: Schema.optionalKey(ResourceInputAlternatives),
    Parameters: Schema.optionalKey(ResourceInputItems),
  }),
  AWSQueryDefinitionResourceSchema,
);

export type AWSQueryDefinitionOutputs =
  typeof AWSQueryDefinitionOutputsSchema.Type;

export const AWSQueryDefinitionOutputsSchema = Schema.Struct({
  QueryDefinitionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of a query definition",
    }).check(Schema.isMaxCodePoints(256)),
  ),
});

export type AWSQueryDefinitionRequest =
  typeof AWSQueryDefinitionRequestSchema.Type;

export const AWSQueryDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A name for the saved query definition",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  QueryString: Schema.String.annotate({
    description: "The query string to use for this definition",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10000)),
  LogGroupNames: Schema.optionalKey(
    Schema.Array(LogGroup).annotate({
      description:
        "Optionally define specific log groups as part of your query definition",
    }),
  ),
  QueryLanguage: Schema.optionalKey(ResourceInputAlternatives),
  Parameters: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSQueryDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueryDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("querydefinition"),
});

/**
 * The AWSQueryDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueryDefinitionResource<
  Props = AWSQueryDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSQueryDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The QueryDefinitionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueryDefinitionId() {
    return this.readOutput(
      "QueryDefinitionId",
      Schema.requiredKey(
        AWSQueryDefinitionOutputsSchema.fields.QueryDefinitionId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueryDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQueryDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueryDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueryDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueryDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueryDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueryDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueryDefinitionResource(fields);
}

/**
 * The AWSQueryDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueryDefinition = Effect.fn("AWSQueryDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQueryDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSQueryDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQueryDefinitionResourceTypeSchema,
      {
        propsSchema: AWSQueryDefinitionPropsSchema,
        requestSchema: AWSQueryDefinitionRequestSchema,
        outputsSchema: AWSQueryDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQueryDefinitionResource =
      createAWSQueryDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
