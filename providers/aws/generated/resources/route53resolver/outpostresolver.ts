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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The OutpostResolver name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  OutpostArn: Schema.String.annotate({ description: "The Outpost ARN." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  PreferredInstanceType: Schema.String.annotate({
    description: "The OutpostResolver instance type.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  InstanceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of OutpostResolvers.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(256),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSOutpostResolverProps = typeof AWSOutpostResolverPropsSchema.Type;

export const AWSOutpostResolverResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "outpostresolver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["OutpostArn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOutpostResolverPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOutpostResolverResourceSchema,
);

export type AWSOutpostResolverOutputs =
  typeof AWSOutpostResolverOutputsSchema.Type;

export const AWSOutpostResolverOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The OutpostResolver ARN." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "OPERATIONAL",
      "DELETING",
      "UPDATING",
      "ACTION_NEEDED",
      "FAILED_CREATION",
      "FAILED_DELETION",
    ]).annotate({
      description:
        "The OutpostResolver status, possible values are CREATING, OPERATIONAL, UPDATING, DELETING, ACTION_NEEDED, FAILED_CREATION and FAILED_DELETION.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OutpostResolver status message.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OutpostResolver creation time",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(40)),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OutpostResolver last modified time",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(40)),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the creator request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSOutpostResolverRequest =
  typeof AWSOutpostResolverRequestSchema.Type;

export const AWSOutpostResolverRequestSchema = ResourceInputProperties;

/**
 * The AWSOutpostResolverResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOutpostResolverResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("outpostresolver"),
});

/**
 * The AWSOutpostResolverResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOutpostResolverResource<
  Props = AWSOutpostResolverProps,
> extends ResourceDeclaration<
  typeof AWSOutpostResolverResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOutpostResolverOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOutpostResolverOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSOutpostResolverOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSOutpostResolverOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSOutpostResolverOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModificationTime() {
    return this.readOutput(
      "ModificationTime",
      Schema.requiredKey(
        AWSOutpostResolverOutputsSchema.fields.ModificationTime,
      ),
    );
  }
  /**
   * The CreatorRequestId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatorRequestId() {
    return this.readOutput(
      "CreatorRequestId",
      Schema.requiredKey(
        AWSOutpostResolverOutputsSchema.fields.CreatorRequestId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOutpostResolverOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOutpostResolverOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOutpostResolverDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOutpostResolverDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOutpostResolverResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOutpostResolverResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOutpostResolverResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOutpostResolverResource(fields);
}

/**
 * The AWSOutpostResolver function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOutpostResolver = Effect.fn("AWSOutpostResolver")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOutpostResolverProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOutpostResolverPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOutpostResolverResourceTypeSchema,
      {
        propsSchema: AWSOutpostResolverPropsSchema,
        requestSchema: AWSOutpostResolverRequestSchema,
        outputsSchema: AWSOutpostResolverOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOutpostResolverResource =
      createAWSOutpostResolverDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
