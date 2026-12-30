// Generated from the CloudFormation Registry resource schema. Do not edit.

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

export type AWSResolverQueryLoggingConfigAssociationProps =
  typeof AWSResolverQueryLoggingConfigAssociationPropsSchema.Type;

export const AWSResolverQueryLoggingConfigAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverqueryloggingconfigassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResolverQueryLogConfigId"], ["ResourceId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResolverQueryLoggingConfigAssociationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      ResolverQueryLogConfigId: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("route53resolver"),
                resource: Schema.Literal("resolverqueryloggingconfig"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.annotate({
            description: "ResolverQueryLogConfigId",
          }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
        ]),
      ),
      ResourceId: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("vpc"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["VpcId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.annotate({ description: "ResourceId" }).check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(64),
          ),
        ]),
      ),
    }),
    AWSResolverQueryLoggingConfigAssociationResourceSchema,
  );

export type AWSResolverQueryLoggingConfigAssociationOutputs =
  typeof AWSResolverQueryLoggingConfigAssociationOutputsSchema.Type;

export const AWSResolverQueryLoggingConfigAssociationOutputsSchema =
  Schema.Struct({
    Status: Schema.optionalKey(
      Schema.Literals([
        "CREATING",
        "ACTIVE",
        "ACTION_NEEDED",
        "DELETING",
        "FAILED",
        "OVERRIDDEN",
      ]).annotate({ description: "ResolverQueryLogConfigAssociationStatus" }),
    ),
    Error: Schema.optionalKey(
      Schema.Literals([
        "NONE",
        "DESTINATION_NOT_FOUND",
        "ACCESS_DENIED",
      ]).annotate({ description: "ResolverQueryLogConfigAssociationError" }),
    ),
    ErrorMessage: Schema.optionalKey(
      Schema.String.annotate({
        description: "ResolverQueryLogConfigAssociationErrorMessage",
      }),
    ),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(40),
      ),
    ),
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: "Id" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
      ),
    ),
  });

export type AWSResolverQueryLoggingConfigAssociationRequest =
  typeof AWSResolverQueryLoggingConfigAssociationRequestSchema.Type;

export const AWSResolverQueryLoggingConfigAssociationRequestSchema =
  Schema.Struct({
    ResolverQueryLogConfigId: Schema.optionalKey(
      Schema.String.annotate({ description: "ResolverQueryLogConfigId" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
      ),
    ),
    ResourceId: Schema.optionalKey(
      Schema.String.annotate({ description: "ResourceId" }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
      ),
    ),
  });

/**
 * The AWSResolverQueryLoggingConfigAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverQueryLoggingConfigAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("route53resolver"),
    resource: Schema.tag("resolverqueryloggingconfigassociation"),
  });

/**
 * The AWSResolverQueryLoggingConfigAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverQueryLoggingConfigAssociationResource<
  Props = AWSResolverQueryLoggingConfigAssociationProps,
> extends ResourceDeclaration<
  typeof AWSResolverQueryLoggingConfigAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The Error getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Error() {
    return this.readOutput(
      "Error",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields.Error,
      ),
    );
  }
  /**
   * The ErrorMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorMessage() {
    return this.readOutput(
      "ErrorMessage",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields
          .ErrorMessage,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields
          .CreationTime,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResolverQueryLoggingConfigAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResolverQueryLoggingConfigAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverQueryLoggingConfigAssociationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSResolverQueryLoggingConfigAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverQueryLoggingConfigAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverQueryLoggingConfigAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverQueryLoggingConfigAssociationResource(fields);
}

/**
 * The AWSResolverQueryLoggingConfigAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverQueryLoggingConfigAssociation = Effect.fn(
  "AWSResolverQueryLoggingConfigAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResolverQueryLoggingConfigAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResolverQueryLoggingConfigAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResolverQueryLoggingConfigAssociationResourceTypeSchema,
    {
      propsSchema: AWSResolverQueryLoggingConfigAssociationPropsSchema,
      requestSchema: AWSResolverQueryLoggingConfigAssociationRequestSchema,
      outputsSchema: AWSResolverQueryLoggingConfigAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResolverQueryLoggingConfigAssociationResource =
    createAWSResolverQueryLoggingConfigAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
