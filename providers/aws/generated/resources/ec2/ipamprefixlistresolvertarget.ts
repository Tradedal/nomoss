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
  IpamPrefixListResolverId: Schema.String.annotate({
    description:
      "The Id of the IPAM Prefix List Resolver associated with this Target.",
  }),
  PrefixListId: Schema.String.annotate({
    description: "The Id of the Managed Prefix List.",
  }),
  PrefixListRegion: Schema.String.annotate({
    description: "The region that the Managed Prefix List is located in.",
  }),
  DesiredVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired version of the Prefix List Resolver that this Target should synchronize with.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  TrackLatestVersion: Schema.Boolean.annotate({
    description:
      "Indicates whether this Target automatically tracks the latest version of the Prefix List Resolver.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIPAMPrefixListResolverTargetProps =
  typeof AWSIPAMPrefixListResolverTargetPropsSchema.Type;

export const AWSIPAMPrefixListResolverTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipamprefixlistresolvertarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["IpamPrefixListResolverId"],
        ["PrefixListId"],
        ["PrefixListRegion"],
      ],
    },
    primaryIdentifier: ["/properties/IpamPrefixListResolverTargetId"],
  });

export const AWSIPAMPrefixListResolverTargetPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSIPAMPrefixListResolverTargetResourceSchema,
  );

export type AWSIPAMPrefixListResolverTargetOutputs =
  typeof AWSIPAMPrefixListResolverTargetOutputsSchema.Type;

export const AWSIPAMPrefixListResolverTargetOutputsSchema = Schema.Struct({
  IpamPrefixListResolverTargetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id of the IPAM Prefix List Resolver Target.",
    }),
  ),
  IpamPrefixListResolverTargetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id of the IPAM Prefix List Resolver Target.",
    }),
  ),
});

export type AWSIPAMPrefixListResolverTargetRequest =
  typeof AWSIPAMPrefixListResolverTargetRequestSchema.Type;

export const AWSIPAMPrefixListResolverTargetRequestSchema =
  ResourceInputProperties;

/**
 * The AWSIPAMPrefixListResolverTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMPrefixListResolverTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipamprefixlistresolvertarget"),
});

/**
 * The AWSIPAMPrefixListResolverTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMPrefixListResolverTargetResource<
  Props = AWSIPAMPrefixListResolverTargetProps,
> extends ResourceDeclaration<
  typeof AWSIPAMPrefixListResolverTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamPrefixListResolverTargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPrefixListResolverTargetId() {
    return this.readOutput(
      "IpamPrefixListResolverTargetId",
      Schema.requiredKey(
        AWSIPAMPrefixListResolverTargetOutputsSchema.fields
          .IpamPrefixListResolverTargetId,
      ),
    );
  }
  /**
   * The IpamPrefixListResolverTargetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPrefixListResolverTargetArn() {
    return this.readOutput(
      "IpamPrefixListResolverTargetArn",
      Schema.requiredKey(
        AWSIPAMPrefixListResolverTargetOutputsSchema.fields
          .IpamPrefixListResolverTargetArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSIPAMPrefixListResolverTargetOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIPAMPrefixListResolverTargetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIPAMPrefixListResolverTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMPrefixListResolverTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIPAMPrefixListResolverTargetResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMPrefixListResolverTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMPrefixListResolverTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMPrefixListResolverTargetResource(fields);
}

/**
 * The AWSIPAMPrefixListResolverTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMPrefixListResolverTarget = Effect.fn(
  "AWSIPAMPrefixListResolverTarget",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMPrefixListResolverTargetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIPAMPrefixListResolverTargetPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIPAMPrefixListResolverTargetResourceTypeSchema,
    {
      propsSchema: AWSIPAMPrefixListResolverTargetPropsSchema,
      requestSchema: AWSIPAMPrefixListResolverTargetRequestSchema,
      outputsSchema: AWSIPAMPrefixListResolverTargetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIPAMPrefixListResolverTargetResource =
    createAWSIPAMPrefixListResolverTargetDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
