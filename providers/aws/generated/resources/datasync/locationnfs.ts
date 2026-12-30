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
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(efs|nfs|s3|smb|fsxw):\\/\\/[a-zA-Z0-9./\\-]+$", "u"),
);

const MountOptions = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "NFS3", "NFS4_0", "NFS4_1"]).annotate({
      description:
        "The specific NFS version that you want DataSync to use to mount your NFS share.",
    }),
  ),
}).annotate({
  description:
    "The NFS mount options that DataSync can use to mount your NFS share.",
  identifier: "MountOptions",
});

const OnPremConfig = Schema.Struct({
  AgentArns: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("datasync"),
            resource: Schema.Literal("agent"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AgentArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
    ]),
  )
    .annotate({
      description: "ARN(s) of the agent(s) to use for an NFS location.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
}).annotate({
  description:
    "Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect an NFS server.",
  identifier: "OnPremConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const OnPremConfig_1 = Schema.Struct({
  AgentArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  )
    .annotate({
      description: "ARN(s) of the agent(s) to use for an NFS location.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(8)),
}).annotate({
  description:
    "Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect an NFS server.",
  identifier: "OnPremConfig_1",
});

export type AWSLocationNFSProps = typeof AWSLocationNFSPropsSchema.Type;

export const AWSLocationNFSResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datasync",
    resource: "locationnfs",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/LocationArn"],
  },
);

export const AWSLocationNFSPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MountOptions: Schema.optionalKey(MountOptions),
    OnPremConfig: OnPremConfig,
    ServerHostname: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("instance"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["PrivateIp"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the NFS server. This value is the IP address or DNS name of the NFS server.",
        }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
      ]),
    ),
    Subdirectory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination.",
      }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSLocationNFSResourceSchema,
);

export type AWSLocationNFSOutputs = typeof AWSLocationNFSOutputsSchema.Type;

export const AWSLocationNFSOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the NFS location.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the NFS location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_7),
  ),
});

export type AWSLocationNFSRequest = typeof AWSLocationNFSRequestSchema.Type;

export const AWSLocationNFSRequestSchema = Schema.Struct({
  MountOptions: Schema.optionalKey(MountOptions),
  OnPremConfig: OnPremConfig_1,
  ServerHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the NFS server. This value is the IP address or DNS name of the NFS server.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSLocationNFSResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationNFSResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationnfs"),
});

/**
 * The AWSLocationNFSResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationNFSResource<
  Props = AWSLocationNFSProps,
> extends ResourceDeclaration<
  typeof AWSLocationNFSResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationNFSOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationNFSOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationNFSOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationNFSOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationNFSDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationNFSDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationNFSResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationNFSResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationNFSResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationNFSResource(fields);
}

/**
 * The AWSLocationNFS function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationNFS = Effect.fn("AWSLocationNFS")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationNFSProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationNFSPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationNFSResourceTypeSchema,
    {
      propsSchema: AWSLocationNFSPropsSchema,
      requestSchema: AWSLocationNFSRequestSchema,
      outputsSchema: AWSLocationNFSOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationNFSResource = createAWSLocationNFSDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
