// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputProperties = Schema.Struct({
  BasePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base path name that callers of the API must provide in the URL after the domain name.",
    }),
  ),
  DomainNameArn: Schema.String.annotate({
    description: "The Arn of an AWS::ApiGateway::DomainNameV2 resource.",
  }),
  RestApiId: Schema.String.annotate({ description: "The ID of the API." }),
  Stage: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the API's stage." }),
  ),
});

export type AWSBasePathMappingV2Props =
  typeof AWSBasePathMappingV2PropsSchema.Type;

export const AWSBasePathMappingV2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "basepathmappingv2",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainNameArn"], ["BasePath"]],
    },
    primaryIdentifier: ["/properties/BasePathMappingArn"],
  });

export const AWSBasePathMappingV2PropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBasePathMappingV2ResourceSchema,
);

export type AWSBasePathMappingV2Outputs =
  typeof AWSBasePathMappingV2OutputsSchema.Type;

export const AWSBasePathMappingV2OutputsSchema = Schema.Struct({
  BasePathMappingArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the resource.",
    }),
  ),
});

export type AWSBasePathMappingV2Request =
  typeof AWSBasePathMappingV2RequestSchema.Type;

export const AWSBasePathMappingV2RequestSchema = ResourceInputProperties;

/**
 * The AWSBasePathMappingV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBasePathMappingV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("basepathmappingv2"),
});

/**
 * The AWSBasePathMappingV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBasePathMappingV2Resource<
  Props = AWSBasePathMappingV2Props,
> extends ResourceDeclaration<
  typeof AWSBasePathMappingV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The BasePathMappingArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BasePathMappingArn() {
    return this.readOutput(
      "BasePathMappingArn",
      Schema.requiredKey(
        AWSBasePathMappingV2OutputsSchema.fields.BasePathMappingArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBasePathMappingV2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBasePathMappingV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSBasePathMappingV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBasePathMappingV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBasePathMappingV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBasePathMappingV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBasePathMappingV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBasePathMappingV2Resource(fields);
}

/**
 * The AWSBasePathMappingV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBasePathMappingV2 = Effect.fn("AWSBasePathMappingV2")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBasePathMappingV2Props;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBasePathMappingV2PropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBasePathMappingV2ResourceTypeSchema,
      {
        propsSchema: AWSBasePathMappingV2PropsSchema,
        requestSchema: AWSBasePathMappingV2RequestSchema,
        outputsSchema: AWSBasePathMappingV2OutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBasePathMappingV2Resource =
      createAWSBasePathMappingV2Declaration(entity, props, declaration.outputs);
    return resource;
  },
);
