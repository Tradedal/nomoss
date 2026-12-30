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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const Ec2ConfigurationObject = Schema.Struct({
  ImageIdOverride: Schema.optionalKey(Schema.String),
  ImageType: Schema.String,
  ImageKubernetesVersion: Schema.optionalKey(Schema.String),
  BatchImageStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Ec2ConfigurationObject" });

const ResourceInputItems = Schema.Array(Ec2ConfigurationObject);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ResourceInputAlternatives = Schema.Literals([
  "EKS_BOOTSTRAP_SH",
  "EKS_NODEADM",
]);

const LaunchTemplateSpecificationOverride = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(Schema.String),
  LaunchTemplateName: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
  UserdataType: Schema.optionalKey(
    Schema.Literals(["EKS_BOOTSTRAP_SH", "EKS_NODEADM"]),
  ),
  TargetInstanceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "LaunchTemplateSpecificationOverride" });

const ResourceInputItems_2 = Schema.Array(LaunchTemplateSpecificationOverride);

const LaunchTemplateSpecification = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("launchtemplate"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LaunchTemplateId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  LaunchTemplateName: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
  UserdataType: Schema.optionalKey(ResourceInputAlternatives),
  Overrides: Schema.optionalKey(ResourceInputItems_2),
}).annotate({ identifier: "LaunchTemplateSpecification" });

const ComputeScalingPolicy = Schema.Struct({
  MinScaleDownDelayMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ComputeScalingPolicy" });

const ComputeResources = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  BidPercentage: Schema.optionalKey(Schema.Int),
  DesiredvCpus: Schema.optionalKey(Schema.Int),
  Ec2Configuration: Schema.optionalKey(ResourceInputItems),
  Ec2KeyPair: Schema.optionalKey(Schema.String),
  ImageId: Schema.optionalKey(Schema.String),
  InstanceRole: Schema.optionalKey(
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
                source: ["RoleName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  InstanceTypes: Schema.optionalKey(ResourceInputItems_1),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
  MaxvCpus: Schema.Int,
  MinvCpus: Schema.optionalKey(Schema.Int),
  PlacementGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("placementgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["GroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  ScalingPolicy: Schema.optionalKey(ComputeScalingPolicy),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        Schema.String,
      ]),
    ),
  ),
  SpotIamFleetRole: Schema.optionalKey(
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
                source: ["RoleName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Subnets: Schema.Array(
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
      Schema.String,
    ]),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  Type: Schema.String,
  UpdateToLatestImageVersion: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ComputeResources" });

const UpdatePolicy = Schema.Struct({
  TerminateJobsOnUpdate: Schema.optionalKey(Schema.Boolean),
  JobExecutionTimeoutMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "UpdatePolicy" });

const EksConfiguration = Schema.Struct({
  EksClusterArn: Schema.String,
  KubernetesNamespace: Schema.String,
}).annotate({ identifier: "EksConfiguration" });

const LaunchTemplateSpecification_1 = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(Schema.String),
  LaunchTemplateName: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
  UserdataType: Schema.optionalKey(ResourceInputAlternatives),
  Overrides: Schema.optionalKey(ResourceInputItems_2),
}).annotate({ identifier: "LaunchTemplateSpecification_1" });

const ComputeResources_1 = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  BidPercentage: Schema.optionalKey(Schema.Int),
  DesiredvCpus: Schema.optionalKey(Schema.Int),
  Ec2Configuration: Schema.optionalKey(ResourceInputItems),
  Ec2KeyPair: Schema.optionalKey(Schema.String),
  ImageId: Schema.optionalKey(Schema.String),
  InstanceRole: Schema.optionalKey(Schema.String),
  InstanceTypes: Schema.optionalKey(ResourceInputItems_1),
  LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification_1),
  MaxvCpus: Schema.Int,
  MinvCpus: Schema.optionalKey(Schema.Int),
  PlacementGroup: Schema.optionalKey(Schema.String),
  ScalingPolicy: Schema.optionalKey(ComputeScalingPolicy),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SpotIamFleetRole: Schema.optionalKey(Schema.String),
  Subnets: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  Type: Schema.String,
  UpdateToLatestImageVersion: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ComputeResources_1" });

export type AWSComputeEnvironmentProps =
  typeof AWSComputeEnvironmentPropsSchema.Type;

export const AWSComputeEnvironmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "batch",
    resource: "computeenvironment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ComputeResources", "SpotIamFleetRole"],
        ["ComputeEnvironmentName"],
        ["Tags"],
        ["Type"],
        ["EksConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/ComputeEnvironmentArn"],
  });

export const AWSComputeEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ComputeEnvironmentName: Schema.optionalKey(Schema.String),
    ComputeResources: Schema.optionalKey(ComputeResources),
    ReplaceComputeEnvironment: Schema.optionalKey(Schema.Boolean),
    ServiceRole: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
    Type: Schema.String,
    UpdatePolicy: Schema.optionalKey(UpdatePolicy),
    UnmanagedvCpus: Schema.optionalKey(Schema.Int),
    EksConfiguration: Schema.optionalKey(EksConfiguration),
    Context: Schema.optionalKey(Schema.String),
  }),
  AWSComputeEnvironmentResourceSchema,
);

export type AWSComputeEnvironmentOutputs =
  typeof AWSComputeEnvironmentOutputsSchema.Type;

export const AWSComputeEnvironmentOutputsSchema = Schema.Struct({
  ComputeEnvironmentArn: Schema.optionalKey(Schema.String),
});

export type AWSComputeEnvironmentRequest =
  typeof AWSComputeEnvironmentRequestSchema.Type;

export const AWSComputeEnvironmentRequestSchema = Schema.Struct({
  ComputeEnvironmentName: Schema.optionalKey(Schema.String),
  ComputeResources: Schema.optionalKey(ComputeResources_1),
  ReplaceComputeEnvironment: Schema.optionalKey(Schema.Boolean),
  ServiceRole: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  Type: Schema.String,
  UpdatePolicy: Schema.optionalKey(UpdatePolicy),
  UnmanagedvCpus: Schema.optionalKey(Schema.Int),
  EksConfiguration: Schema.optionalKey(EksConfiguration),
  Context: Schema.optionalKey(Schema.String),
});

/**
 * The AWSComputeEnvironmentRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSComputeEnvironmentRelationshipIssues = [
  {
    propertyPath: ["ComputeResources", "InstanceRole"],
    sourceType: "AWS::IAM::InstanceProfile",
    sourceProperties: [["Arn"], ["InstanceProfileName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["ServiceRole"],
    sourceType: "AWS::IAM::Role",
    sourceProperties: [["Arn"], ["RoleName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSComputeEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComputeEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("computeenvironment"),
});

/**
 * The AWSComputeEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComputeEnvironmentResource<
  Props = AWSComputeEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSComputeEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The ComputeEnvironmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComputeEnvironmentArn() {
    return this.readOutput(
      "ComputeEnvironmentArn",
      Schema.requiredKey(
        AWSComputeEnvironmentOutputsSchema.fields.ComputeEnvironmentArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComputeEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSComputeEnvironmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSComputeEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComputeEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComputeEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComputeEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComputeEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComputeEnvironmentResource(fields);
}

/**
 * The AWSComputeEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComputeEnvironment = Effect.fn("AWSComputeEnvironment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSComputeEnvironmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSComputeEnvironmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSComputeEnvironmentResourceTypeSchema,
      {
        propsSchema: AWSComputeEnvironmentPropsSchema,
        requestSchema: AWSComputeEnvironmentRequestSchema,
        outputsSchema: AWSComputeEnvironmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSComputeEnvironmentResource =
      createAWSComputeEnvironmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
