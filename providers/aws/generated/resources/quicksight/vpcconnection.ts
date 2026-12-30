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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-z]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\w\\-]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^eni-[0-9a-z]*$", "u"),
);

const VPCConnectionAvailabilityStatus = Schema.Literals([
  "AVAILABLE",
  "UNAVAILABLE",
  "PARTIALLY_AVAILABLE",
]).annotate({ identifier: "VPCConnectionAvailabilityStatus" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(VPCConnectionAvailabilityStatus),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_1,
    ),
  ),
  DnsResolvers: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  RoleArn: Schema.optionalKey(Schema.String),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(2), Schema.isMaxLength(15)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
  VPCConnectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_4,
    ),
  ),
});

const NetworkInterfaceStatus = Schema.Literals([
  "CREATING",
  "AVAILABLE",
  "CREATION_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "DELETING",
  "DELETED",
  "DELETION_FAILED",
  "DELETION_SCHEDULED",
  "ATTACHMENT_FAILED_ROLLBACK_FAILED",
]).annotate({ identifier: "NetworkInterfaceStatus" });

const NetworkInterface = Schema.Struct({
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The subnet ID associated with the network interface.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The availability zone that the network interface resides in.</p>",
    }),
  ),
  ErrorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>An error message.</p>" }),
  ),
  Status: Schema.optionalKey(NetworkInterfaceStatus),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The network interface ID.</p>",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_5),
  ),
}).annotate({
  description:
    "<p>The structure that contains information about a network interface.</p>",
  identifier: "NetworkInterface",
});

const VPCConnectionResourceStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "CREATION_SUCCESSFUL",
  "CREATION_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_FAILED",
  "DELETION_IN_PROGRESS",
  "DELETION_FAILED",
  "DELETED",
]).annotate({ identifier: "VPCConnectionResourceStatus" });

export type AWSVPCConnectionProps = typeof AWSVPCConnectionPropsSchema.Type;

export const AWSVPCConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "quicksight",
    resource: "vpcconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AwsAccountId"], ["VPCConnectionId"]],
    },
    primaryIdentifier: [
      "/properties/AwsAccountId",
      "/properties/VPCConnectionId",
    ],
  });

export const AWSVPCConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPCConnectionResourceSchema,
);

export type AWSVPCConnectionOutputs = typeof AWSVPCConnectionOutputsSchema.Type;

export const AWSVPCConnectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the VPC connection.</p>",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that the VPC connection was created.</p>",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that the VPC connection was last updated.</p>",
      format: "date-time",
    }),
  ),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterface)
      .annotate({ description: "<p>A list of network interfaces.</p>" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(15)),
  ),
  Status: Schema.optionalKey(VPCConnectionResourceStatus),
  VPCId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon EC2 VPC ID associated with the VPC connection.</p>",
    }),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_1,
    ),
  ),
  VPCConnectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_4,
    ),
  ),
});

export type AWSVPCConnectionRequest = typeof AWSVPCConnectionRequestSchema.Type;

export const AWSVPCConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSVPCConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("vpcconnection"),
});

/**
 * The AWSVPCConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCConnectionResource<
  Props = AWSVPCConnectionProps,
> extends ResourceDeclaration<
  typeof AWSVPCConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The NetworkInterfaces getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaces() {
    return this.readOutput(
      "NetworkInterfaces",
      Schema.requiredKey(
        AWSVPCConnectionOutputsSchema.fields.NetworkInterfaces,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.Status),
    );
  }
  /**
   * The VPCId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VPCId() {
    return this.readOutput(
      "VPCId",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.VPCId),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The VPCConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VPCConnectionId() {
    return this.readOutput(
      "VPCConnectionId",
      Schema.requiredKey(AWSVPCConnectionOutputsSchema.fields.VPCConnectionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVPCConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPCConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCConnectionResource(fields);
}

/**
 * The AWSVPCConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCConnection = Effect.fn("AWSVPCConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPCConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVPCConnectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPCConnectionResourceTypeSchema,
      {
        propsSchema: AWSVPCConnectionPropsSchema,
        requestSchema: AWSVPCConnectionRequestSchema,
        outputsSchema: AWSVPCConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPCConnectionResource =
      createAWSVPCConnectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
