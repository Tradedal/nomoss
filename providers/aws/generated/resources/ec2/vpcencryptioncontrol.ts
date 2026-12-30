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
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to assign to the VPC encryption control.",
    }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The VPC on which this VPC encryption control is applied.",
    }),
  ),
  Mode: Schema.optionalKey(
    Schema.Literals(["monitor", "enforce"]).annotate({
      description:
        "The VPC encryption control mode, either monitor or enforce.",
    }),
  ),
  InternetGatewayExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable IGW exclusion",
    }),
  ),
  EgressOnlyInternetGatewayExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable EIGW exclusion",
    }),
  ),
  NatGatewayExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable Nat gateway exclusion",
    }),
  ),
  VirtualPrivateGatewayExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable VGW exclusion",
    }),
  ),
  VpcPeeringExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable VPC peering exclusion",
    }),
  ),
  VpcLatticeExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable Vpc Lattice exclusion",
    }),
  ),
  ElasticFileSystemExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable EFS exclusion",
    }),
  ),
  LambdaExclusionInput: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Used to enable or disable Lambda exclusion",
    }),
  ),
});

const VpcEncryptionControlExclusion = Schema.Struct({
  State: Schema.optionalKey(Schema.String),
  StateMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VpcEncryptionControlExclusion" });

const ResourceExclusions = Schema.Struct({
  InternetGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
  EgressOnlyInternetGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
  NatGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
  VirtualPrivateGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
  VpcPeering: Schema.optionalKey(VpcEncryptionControlExclusion),
  VpcLattice: Schema.optionalKey(VpcEncryptionControlExclusion),
  ElasticFileSystem: Schema.optionalKey(VpcEncryptionControlExclusion),
  Lambda: Schema.optionalKey(VpcEncryptionControlExclusion),
}).annotate({ identifier: "ResourceExclusions" });

export type AWSVPCEncryptionControlProps =
  typeof AWSVPCEncryptionControlPropsSchema.Type;

export const AWSVPCEncryptionControlResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcencryptioncontrol",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VpcId"]],
    },
    primaryIdentifier: ["/properties/VpcEncryptionControlId"],
  });

export const AWSVPCEncryptionControlPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPCEncryptionControlResourceSchema,
);

export type AWSVPCEncryptionControlOutputs =
  typeof AWSVPCEncryptionControlOutputsSchema.Type;

export const AWSVPCEncryptionControlOutputsSchema = Schema.Struct({
  VpcEncryptionControlId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The VPC encryption control resource id.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "creating",
      "available",
      "monitor-in-progress",
      "enforce-in-progress",
      "monitor-failed",
      "enforce-failed",
      "deleting",
      "deleted",
      "delete-failed",
    ]).annotate({
      description: "The current state of the VPC encryption control.",
    }),
  ),
  StateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provides additional context on the state of the VPC encryption control.",
    }),
  ),
  ResourceExclusions: Schema.optionalKey(ResourceExclusions),
});

export type AWSVPCEncryptionControlRequest =
  typeof AWSVPCEncryptionControlRequestSchema.Type;

export const AWSVPCEncryptionControlRequestSchema = ResourceInputProperties;

/**
 * The AWSVPCEncryptionControlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCEncryptionControlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcencryptioncontrol"),
});

/**
 * The AWSVPCEncryptionControlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCEncryptionControlResource<
  Props = AWSVPCEncryptionControlProps,
> extends ResourceDeclaration<
  typeof AWSVPCEncryptionControlResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpcEncryptionControlId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEncryptionControlId() {
    return this.readOutput(
      "VpcEncryptionControlId",
      Schema.requiredKey(
        AWSVPCEncryptionControlOutputsSchema.fields.VpcEncryptionControlId,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSVPCEncryptionControlOutputsSchema.fields.State),
    );
  }
  /**
   * The StateMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateMessage() {
    return this.readOutput(
      "StateMessage",
      Schema.requiredKey(
        AWSVPCEncryptionControlOutputsSchema.fields.StateMessage,
      ),
    );
  }
  /**
   * The ResourceExclusions getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceExclusions() {
    return this.readOutput(
      "ResourceExclusions",
      Schema.requiredKey(
        AWSVPCEncryptionControlOutputsSchema.fields.ResourceExclusions,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCEncryptionControlOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVPCEncryptionControlOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCEncryptionControlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCEncryptionControlDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCEncryptionControlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCEncryptionControlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCEncryptionControlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCEncryptionControlResource(fields);
}

/**
 * The AWSVPCEncryptionControl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCEncryptionControl = Effect.fn("AWSVPCEncryptionControl")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPCEncryptionControlProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVPCEncryptionControlPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPCEncryptionControlResourceTypeSchema,
      {
        propsSchema: AWSVPCEncryptionControlPropsSchema,
        requestSchema: AWSVPCEncryptionControlRequestSchema,
        outputsSchema: AWSVPCEncryptionControlOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPCEncryptionControlResource =
      createAWSVPCEncryptionControlDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
