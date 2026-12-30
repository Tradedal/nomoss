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
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:detective:(([a-z]+-)+[0-9]+):[0-9]{12}:graph:[0-9a-f]{32}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".*@.*", "u"));

const ResourceInputProperties = Schema.Struct({
  GraphArn: Schema.String.annotate({
    description:
      "The ARN of the graph to which the member account will be invited",
  }).check(resourcePattern_1),
  MemberId: Schema.String.annotate({
    description:
      "The AWS account ID to be invited to join the graph as a member",
  }).check(resourcePattern_2),
  MemberEmailAddress: Schema.String.annotate({
    description:
      "The root email address for the account to be invited, for validation. Updating this field has no effect.",
  }).check(resourcePattern_3),
  DisableEmailNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, invitation emails are not sent to the member accounts. Member accounts must still accept the invitation before they are added to the behavior graph. Updating this field has no effect.",
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A message to be included in the email invitation sent to the invited account. Updating this field has no effect.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
});

export type AWSMemberInvitationProps =
  typeof AWSMemberInvitationPropsSchema.Type;

export const AWSMemberInvitationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "detective",
    resource: "memberinvitation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GraphArn"], ["MemberId"]],
    },
    primaryIdentifier: ["/properties/GraphArn", "/properties/MemberId"],
  });

export const AWSMemberInvitationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMemberInvitationResourceSchema,
);

export type AWSMemberInvitationOutputs =
  typeof AWSMemberInvitationOutputsSchema.Type;

export const AWSMemberInvitationOutputsSchema = Schema.Struct({
  GraphArn: Schema.String.annotate({
    description:
      "The ARN of the graph to which the member account will be invited",
  }).check(resourcePattern_1),
  MemberId: Schema.String.annotate({
    description:
      "The AWS account ID to be invited to join the graph as a member",
  }).check(resourcePattern_2),
});

export type AWSMemberInvitationRequest =
  typeof AWSMemberInvitationRequestSchema.Type;

export const AWSMemberInvitationRequestSchema = ResourceInputProperties;

/**
 * The AWSMemberInvitationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMemberInvitationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("detective"),
  resource: Schema.tag("memberinvitation"),
});

/**
 * The AWSMemberInvitationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMemberInvitationResource<
  Props = AWSMemberInvitationProps,
> extends ResourceDeclaration<
  typeof AWSMemberInvitationResourceTypeSchema.Type,
  Props
> {
  /**
   * The GraphArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GraphArn() {
    return this.readOutput(
      "GraphArn",
      AWSMemberInvitationOutputsSchema.fields.GraphArn,
    );
  }
  /**
   * The MemberId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberId() {
    return this.readOutput(
      "MemberId",
      AWSMemberInvitationOutputsSchema.fields.MemberId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMemberInvitationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMemberInvitationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMemberInvitationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMemberInvitationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMemberInvitationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMemberInvitationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMemberInvitationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMemberInvitationResource(fields);
}

/**
 * The AWSMemberInvitation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMemberInvitation = Effect.fn("AWSMemberInvitation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMemberInvitationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMemberInvitationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMemberInvitationResourceTypeSchema,
      {
        propsSchema: AWSMemberInvitationPropsSchema,
        requestSchema: AWSMemberInvitationRequestSchema,
        outputsSchema: AWSMemberInvitationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMemberInvitationResource =
      createAWSMemberInvitationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
