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

const MemberFabricConfiguration = Schema.Struct({
  AdminUsername: Schema.String,
  AdminPassword: Schema.String,
}).annotate({ identifier: "MemberFabricConfiguration" });

const MemberFrameworkConfiguration = Schema.Struct({
  MemberFabricConfiguration: Schema.optionalKey(MemberFabricConfiguration),
}).annotate({ identifier: "MemberFrameworkConfiguration" });

const MemberConfiguration = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  MemberFrameworkConfiguration: Schema.optionalKey(
    MemberFrameworkConfiguration,
  ),
  Name: Schema.String,
}).annotate({ identifier: "MemberConfiguration" });

const ApprovalThresholdPolicy = Schema.Struct({
  ThresholdComparator: Schema.optionalKey(Schema.String),
  ThresholdPercentage: Schema.optionalKey(Schema.Int),
  ProposalDurationInHours: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ApprovalThresholdPolicy" });

const VotingPolicy = Schema.Struct({
  ApprovalThresholdPolicy: Schema.optionalKey(ApprovalThresholdPolicy),
}).annotate({ identifier: "VotingPolicy" });

const NetworkFabricConfiguration = Schema.Struct({
  Edition: Schema.String,
}).annotate({ identifier: "NetworkFabricConfiguration" });

const NetworkFrameworkConfiguration = Schema.Struct({
  NetworkFabricConfiguration: Schema.optionalKey(NetworkFabricConfiguration),
}).annotate({ identifier: "NetworkFrameworkConfiguration" });

const NetworkConfiguration = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  FrameworkVersion: Schema.String,
  VotingPolicy: VotingPolicy,
  Framework: Schema.String,
  Name: Schema.String,
  NetworkFrameworkConfiguration: Schema.optionalKey(
    NetworkFrameworkConfiguration,
  ),
}).annotate({ identifier: "NetworkConfiguration" });

const ResourceInputProperties = Schema.Struct({
  NetworkId: Schema.optionalKey(Schema.String),
  MemberConfiguration: MemberConfiguration,
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  InvitationId: Schema.optionalKey(Schema.String),
});

export type AWSMemberProps = typeof AWSMemberPropsSchema.Type;

export const AWSMemberResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "managedblockchain",
  resource: "member",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/MemberId"],
});

export const AWSMemberPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMemberResourceSchema,
);

export type AWSMemberOutputs = typeof AWSMemberOutputsSchema.Type;

export const AWSMemberOutputsSchema = Schema.Struct({
  MemberId: Schema.optionalKey(Schema.String),
});

export type AWSMemberRequest = typeof AWSMemberRequestSchema.Type;

export const AWSMemberRequestSchema = ResourceInputProperties;

/**
 * The AWSMemberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMemberResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("managedblockchain"),
  resource: Schema.tag("member"),
});

/**
 * The AWSMemberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMemberResource<
  Props = AWSMemberProps,
> extends ResourceDeclaration<typeof AWSMemberResourceTypeSchema.Type, Props> {
  /**
   * The MemberId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberId() {
    return this.readOutput(
      "MemberId",
      Schema.requiredKey(AWSMemberOutputsSchema.fields.MemberId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMemberOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMemberOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMemberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMemberDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMemberResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMemberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMemberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMemberResource(fields);
}

/**
 * The AWSMember function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMember = Effect.fn("AWSMember")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMemberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMemberPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMemberResourceTypeSchema,
    {
      propsSchema: AWSMemberPropsSchema,
      requestSchema: AWSMemberRequestSchema,
      outputsSchema: AWSMemberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMemberResource = createAWSMemberDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
