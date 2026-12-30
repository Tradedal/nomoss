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
    "^arn:aws(-(cn|us-gov|iso-f|iso-e))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(subnet-[a-f0-9]{13})|(subnet-[a-f0-9]{8})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/.*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^sg-[a-zA-Z0-9\\-._]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_-]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[0-9a-zA-Z]([-.\\w]*[0-9a-zA-Z])(:[0-9]*)*([?/#].*)?$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^es-[0-9A-Z]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["SSO", "IAM"]).annotate({
  description:
    "Specifies whether the Studio authenticates users using single sign-on (SSO) or IAM. Amazon EMR Studio currently only supports SSO authentication.",
});

const Arn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-(cn|us-gov|iso-f|iso-e))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    identifier: "Arn",
  }),
);

const SubnetId = Schema.String.annotate({
  description: "Identifier of a subnet",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(subnet-[a-f0-9]{13})|(subnet-[a-f0-9]{8})$",
    identifier: "SubnetId",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this EMR Studio.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

const ResourceInputAlternatives_1 = Schema.Literals([
  "REQUIRED",
  "OPTIONAL",
]).annotate({
  description:
    "Specifies whether IAM Identity Center user assignment is REQUIRED or OPTIONAL. If the value is set to REQUIRED, users must be explicitly assigned to the Studio application to access the Studio.",
});

export type AWSStudioProps = typeof AWSStudioPropsSchema.Type;

export const AWSStudioResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "emr",
  resource: "studio",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AuthMode"],
      ["EngineSecurityGroupId"],
      ["ServiceRole"],
      ["UserRole"],
      ["VpcId"],
      ["WorkspaceSecurityGroupId"],
      ["TrustedIdentityPropagationEnabled"],
      ["IdcUserAssignment"],
      ["IdcInstanceArn"],
      ["EncryptionKeyArn"],
    ],
  },
  primaryIdentifier: ["/properties/StudioId"],
});

export const AWSStudioPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AuthMode: ResourceInputAlternatives,
    DefaultS3Location: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The default Amazon S3 location to back up EMR Studio Workspaces and notebook files. A Studio user can select an alternative Amazon S3 location when creating a Workspace.",
      }).check(
        Schema.isMinCodePoints(6),
        Schema.isMaxCodePoints(10280),
        resourcePattern_5,
      ),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A detailed description of the Studio.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    EngineSecurityGroupId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
        description:
          "The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by VpcId.",
      }).check(
        Schema.isMinCodePoints(4),
        Schema.isMaxCodePoints(256),
        resourcePattern_6,
      ),
    ]),
    Name: Schema.String.annotate({
      description: "A descriptive name for the Amazon EMR Studio.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_7,
    ),
    ServiceRole: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        SubnetId,
      ]),
    )
      .annotate({
        description:
          "A list of up to 5 subnet IDs to associate with the Studio. The subnets must belong to the VPC specified by VpcId. Studio users can create a Workspace in any of the specified subnets.",
      })
      .check(Schema.isMinLength(1)),
    Tags: Schema.optionalKey(Tags),
    UserRole: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Arn,
      ]),
    ),
    VpcId: Schema.Union([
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
      Schema.String.annotate({
        description:
          "The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.",
      }).check(resourcePattern_8),
    ]),
    WorkspaceSecurityGroupId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
        description:
          "The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by VpcId.",
      }).check(resourcePattern_6),
    ]),
    IdpAuthUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
      }).check(Schema.isMaxCodePoints(4096), resourcePattern_9),
    ),
    IdpRelayStateParameterName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of relay state parameter for external Identity Provider.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    TrustedIdentityPropagationEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A Boolean indicating whether to enable Trusted identity propagation for the Studio. The default value is false.",
      }),
    ),
    IdcUserAssignment: Schema.optionalKey(ResourceInputAlternatives_1),
    IdcInstanceArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the IAM Identity Center instance to create the Studio application.",
      }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
    ),
    EncryptionKeyArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Arn,
      ]),
    ),
  }),
  AWSStudioResourceSchema,
);

export type AWSStudioOutputs = typeof AWSStudioOutputsSchema.Type;

export const AWSStudioOutputsSchema = Schema.Struct({
  StudioId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the EMR Studio." }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(256),
      resourcePattern_10,
    ),
  ),
  Arn: Schema.optionalKey(Arn),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique Studio access URL.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_9),
  ),
});

export type AWSStudioRequest = typeof AWSStudioRequestSchema.Type;

export const AWSStudioRequestSchema = Schema.Struct({
  AuthMode: ResourceInputAlternatives,
  DefaultS3Location: Schema.String.annotate({
    description:
      "The default Amazon S3 location to back up EMR Studio Workspaces and notebook files. A Studio user can select an alternative Amazon S3 location when creating a Workspace.",
  }).check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(10280),
    resourcePattern_5,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A detailed description of the Studio.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  EngineSecurityGroupId: Schema.String.annotate({
    description:
      "The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound network traffic from the Workspace security group, and it must be in the same VPC specified by VpcId.",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(256),
    resourcePattern_6,
  ),
  Name: Schema.String.annotate({
    description: "A descriptive name for the Amazon EMR Studio.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_7,
  ),
  ServiceRole: Arn,
  SubnetIds: Schema.Array(SubnetId)
    .annotate({
      description:
        "A list of up to 5 subnet IDs to associate with the Studio. The subnets must belong to the VPC specified by VpcId. Studio users can create a Workspace in any of the specified subnets.",
    })
    .check(Schema.isMinLength(1)),
  Tags: Schema.optionalKey(Tags),
  UserRole: Schema.optionalKey(Arn),
  VpcId: Schema.String.annotate({
    description:
      "The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio.",
  }).check(resourcePattern_8),
  WorkspaceSecurityGroupId: Schema.String.annotate({
    description:
      "The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows outbound network traffic to resources in the Engine security group, and it must be in the same VPC specified by VpcId.",
  }).check(resourcePattern_6),
  IdpAuthUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users to this endpoint for authentication when logging in to a Studio with the Studio URL.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_9),
  ),
  IdpRelayStateParameterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of relay state parameter for external Identity Provider.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  TrustedIdentityPropagationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean indicating whether to enable Trusted identity propagation for the Studio. The default value is false.",
    }),
  ),
  IdcUserAssignment: Schema.optionalKey(ResourceInputAlternatives_1),
  IdcInstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM Identity Center instance to create the Studio application.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  EncryptionKeyArn: Schema.optionalKey(Arn),
});

/**
 * The AWSStudioResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStudioResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("studio"),
});

/**
 * The AWSStudioResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStudioResource<
  Props = AWSStudioProps,
> extends ResourceDeclaration<typeof AWSStudioResourceTypeSchema.Type, Props> {
  /**
   * The StudioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StudioId() {
    return this.readOutput(
      "StudioId",
      Schema.requiredKey(AWSStudioOutputsSchema.fields.StudioId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStudioOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSStudioOutputsSchema.fields.Url),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStudioOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStudioOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStudioDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStudioDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStudioResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStudioResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStudioResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStudioResource(fields);
}

/**
 * The AWSStudio function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStudio = Effect.fn("AWSStudio")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStudioProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStudioPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStudioResourceTypeSchema,
    {
      propsSchema: AWSStudioPropsSchema,
      requestSchema: AWSStudioRequestSchema,
      outputsSchema: AWSStudioOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStudioResource = createAWSStudioDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
