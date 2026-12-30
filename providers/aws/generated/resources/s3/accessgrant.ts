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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const Grantee = Schema.Struct({
  GranteeType: Schema.Literals([
    "IAM",
    "DIRECTORY_USER",
    "DIRECTORY_GROUP",
  ]).annotate({
    description:
      "Configures the transfer acceleration state for an Amazon S3 bucket.",
  }),
  GranteeIdentifier: Schema.String.annotate({
    description: "The unique identifier of the Grantee",
  }),
}).annotate({ identifier: "Grantee" });

const AccessGrantsLocationConfiguration = Schema.Struct({
  S3SubPrefix: Schema.String.annotate({
    description:
      "The S3 sub prefix of a registered location in your S3 Access Grants instance",
  }),
}).annotate({ identifier: "AccessGrantsLocationConfiguration" });

const ResourceInputProperties = Schema.Struct({
  AccessGrantsLocationId: Schema.String.annotate({
    description: "The custom S3 location to be accessed by the grantee",
    examples: ["125f332b-a499-4eb6-806f-8a6a1aa4cb96"],
  }),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  Permission: Schema.Literals(["READ", "WRITE", "READWRITE"]).annotate({
    description: "The level of access to be afforded to the grantee",
  }),
  ApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the application grantees will use to access the location",
    }),
  ),
  S3PrefixType: Schema.optionalKey(
    Schema.Literal("Object").annotate({
      description: "The type of S3SubPrefix.",
    }),
  ),
  Grantee: Grantee,
  AccessGrantsLocationConfiguration: Schema.optionalKey(
    AccessGrantsLocationConfiguration,
  ),
});

const AccessGrantArn = Schema.String.annotate({
  description: "the Amazon Resource Name (ARN) of the specified access grant.",
  identifier: "AccessGrantArn",
});

export type AWSAccessGrantProps = typeof AWSAccessGrantPropsSchema.Type;

export const AWSAccessGrantResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3",
    resource: "accessgrant",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["S3PrefixType"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/AccessGrantId"],
  },
);

export const AWSAccessGrantPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessGrantResourceSchema,
);

export type AWSAccessGrantOutputs = typeof AWSAccessGrantOutputsSchema.Type;

export const AWSAccessGrantOutputsSchema = Schema.Struct({
  AccessGrantId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID assigned to this access grant.",
      examples: ["7c89cbd1-0f4e-40e3-861d-afb906952b77"],
    }),
  ),
  AccessGrantArn: Schema.optionalKey(AccessGrantArn),
  GrantScope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 path of the data to which you are granting access. It is a combination of the S3 path of the registered location and the subprefix.",
    }),
  ),
});

export type AWSAccessGrantRequest = typeof AWSAccessGrantRequestSchema.Type;

export const AWSAccessGrantRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessGrantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessGrantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("accessgrant"),
});

/**
 * The AWSAccessGrantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessGrantResource<
  Props = AWSAccessGrantProps,
> extends ResourceDeclaration<
  typeof AWSAccessGrantResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessGrantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantId() {
    return this.readOutput(
      "AccessGrantId",
      Schema.requiredKey(AWSAccessGrantOutputsSchema.fields.AccessGrantId),
    );
  }
  /**
   * The AccessGrantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantArn() {
    return this.readOutput(
      "AccessGrantArn",
      Schema.requiredKey(AWSAccessGrantOutputsSchema.fields.AccessGrantArn),
    );
  }
  /**
   * The GrantScope getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GrantScope() {
    return this.readOutput(
      "GrantScope",
      Schema.requiredKey(AWSAccessGrantOutputsSchema.fields.GrantScope),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessGrantOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessGrantOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessGrantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessGrantDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessGrantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessGrantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessGrantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessGrantResource(fields);
}

/**
 * The AWSAccessGrant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessGrant = Effect.fn("AWSAccessGrant")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessGrantProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessGrantPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessGrantResourceTypeSchema,
    {
      propsSchema: AWSAccessGrantPropsSchema,
      requestSchema: AWSAccessGrantRequestSchema,
      outputsSchema: AWSAccessGrantOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessGrantResource = createAWSAccessGrantDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
