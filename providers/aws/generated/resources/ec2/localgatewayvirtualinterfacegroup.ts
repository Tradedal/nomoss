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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  LocalGatewayId: Schema.String.annotate({
    description: "The ID of the local gateway",
  }),
  LocalBgpAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP)",
    }).check(Schema.isInt()),
  ),
  LocalBgpAsnExtended: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The extended 32-bit ASN for the local BGP configuration",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags assigned to the virtual interface group",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSLocalGatewayVirtualInterfaceGroupProps =
  typeof AWSLocalGatewayVirtualInterfaceGroupPropsSchema.Type;

export const AWSLocalGatewayVirtualInterfaceGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "localgatewayvirtualinterfacegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["LocalGatewayId"],
        ["LocalBgpAsn"],
        ["LocalBgpAsnExtended"],
      ],
    },
    primaryIdentifier: ["/properties/LocalGatewayVirtualInterfaceGroupId"],
  });

export const AWSLocalGatewayVirtualInterfaceGroupPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSLocalGatewayVirtualInterfaceGroupResourceSchema,
  );

export type AWSLocalGatewayVirtualInterfaceGroupOutputs =
  typeof AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.Type;

export const AWSLocalGatewayVirtualInterfaceGroupOutputsSchema = Schema.Struct({
  LocalGatewayVirtualInterfaceGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Number (ARN) of the local gateway virtual interface group",
    }),
  ),
  LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the virtual interface group",
    }),
  ),
  LocalGatewayVirtualInterfaceIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "The IDs of the virtual interfaces" })
      .check(Schema.isUnique()),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Web Services account that owns the local gateway virtual interface group",
    }),
  ),
  ConfigurationState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current state of the local gateway virtual interface group",
    }),
  ),
});

export type AWSLocalGatewayVirtualInterfaceGroupRequest =
  typeof AWSLocalGatewayVirtualInterfaceGroupRequestSchema.Type;

export const AWSLocalGatewayVirtualInterfaceGroupRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("localgatewayvirtualinterfacegroup"),
  });

/**
 * The AWSLocalGatewayVirtualInterfaceGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocalGatewayVirtualInterfaceGroupResource<
  Props = AWSLocalGatewayVirtualInterfaceGroupProps,
> extends ResourceDeclaration<
  typeof AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocalGatewayVirtualInterfaceGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayVirtualInterfaceGroupArn() {
    return this.readOutput(
      "LocalGatewayVirtualInterfaceGroupArn",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields
          .LocalGatewayVirtualInterfaceGroupArn,
      ),
    );
  }
  /**
   * The LocalGatewayVirtualInterfaceGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayVirtualInterfaceGroupId() {
    return this.readOutput(
      "LocalGatewayVirtualInterfaceGroupId",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields
          .LocalGatewayVirtualInterfaceGroupId,
      ),
    );
  }
  /**
   * The LocalGatewayVirtualInterfaceIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocalGatewayVirtualInterfaceIds() {
    return this.readOutput(
      "LocalGatewayVirtualInterfaceIds",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields
          .LocalGatewayVirtualInterfaceIds,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields.OwnerId,
      ),
    );
  }
  /**
   * The ConfigurationState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationState() {
    return this.readOutput(
      "ConfigurationState",
      Schema.requiredKey(
        AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields
          .ConfigurationState,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLocalGatewayVirtualInterfaceGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocalGatewayVirtualInterfaceGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocalGatewayVirtualInterfaceGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocalGatewayVirtualInterfaceGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocalGatewayVirtualInterfaceGroupResource(fields);
}

/**
 * The AWSLocalGatewayVirtualInterfaceGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocalGatewayVirtualInterfaceGroup = Effect.fn(
  "AWSLocalGatewayVirtualInterfaceGroup",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocalGatewayVirtualInterfaceGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLocalGatewayVirtualInterfaceGroupPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocalGatewayVirtualInterfaceGroupResourceTypeSchema,
    {
      propsSchema: AWSLocalGatewayVirtualInterfaceGroupPropsSchema,
      requestSchema: AWSLocalGatewayVirtualInterfaceGroupRequestSchema,
      outputsSchema: AWSLocalGatewayVirtualInterfaceGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocalGatewayVirtualInterfaceGroupResource =
    createAWSLocalGatewayVirtualInterfaceGroupDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
