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

const IpamScopeExternalAuthorityConfiguration = Schema.Struct({
  IpamScopeExternalAuthorityType: Schema.Literal("infoblox").annotate({
    description: "An external service connecting to your AWS IPAM scope.",
  }),
  ExternalResourceIdentifier: Schema.String.annotate({
    description:
      "Resource identifier of the scope in the external service connecting to your AWS IPAM scope.",
  }),
}).annotate({
  description: "External service configuration to connect your AWS IPAM scope.",
  identifier: "IpamScopeExternalAuthorityConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  IpamId: Schema.String.annotate({
    description: "The Id of the IPAM this scope is a part of.",
  }),
  Description: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  ExternalAuthorityConfiguration: Schema.optionalKey(
    IpamScopeExternalAuthorityConfiguration,
  ),
});

export type AWSIPAMScopeProps = typeof AWSIPAMScopePropsSchema.Type;

export const AWSIPAMScopeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "ipamscope",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["IpamId"]],
  },
  primaryIdentifier: ["/properties/IpamScopeId"],
});

export const AWSIPAMScopePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMScopeResourceSchema,
);

export type AWSIPAMScopeOutputs = typeof AWSIPAMScopeOutputsSchema.Type;

export const AWSIPAMScopeOutputsSchema = Schema.Struct({
  IpamScopeId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the IPAM scope." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the IPAM scope.",
    }),
  ),
  IpamArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IPAM this scope is a part of.",
    }),
  ),
  IsDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is this one of the default scopes created with the IPAM.",
    }),
  ),
  PoolCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of pools that currently exist in this scope.",
    }).check(Schema.isInt()),
  ),
  IpamScopeType: Schema.optionalKey(
    Schema.Literals(["public", "private"]).annotate({
      description:
        "Determines whether this scope contains publicly routable space or space for a private network",
    }),
  ),
});

export type AWSIPAMScopeRequest = typeof AWSIPAMScopeRequestSchema.Type;

export const AWSIPAMScopeRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMScopeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMScopeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipamscope"),
});

/**
 * The AWSIPAMScopeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMScopeResource<
  Props = AWSIPAMScopeProps,
> extends ResourceDeclaration<
  typeof AWSIPAMScopeResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamScopeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamScopeId() {
    return this.readOutput(
      "IpamScopeId",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.IpamScopeId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IpamArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamArn() {
    return this.readOutput(
      "IpamArn",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.IpamArn),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.IsDefault),
    );
  }
  /**
   * The PoolCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolCount() {
    return this.readOutput(
      "PoolCount",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.PoolCount),
    );
  }
  /**
   * The IpamScopeType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamScopeType() {
    return this.readOutput(
      "IpamScopeType",
      Schema.requiredKey(AWSIPAMScopeOutputsSchema.fields.IpamScopeType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPAMScopeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIPAMScopeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPAMScopeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMScopeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMScopeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMScopeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMScopeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMScopeResource(fields);
}

/**
 * The AWSIPAMScope function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMScope = Effect.fn("AWSIPAMScope")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMScopeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPAMScopePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIPAMScopeResourceTypeSchema,
    {
      propsSchema: AWSIPAMScopePropsSchema,
      requestSchema: AWSIPAMScopeRequestSchema,
      outputsSchema: AWSIPAMScopeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIPAMScopeResource = createAWSIPAMScopeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
