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
    "arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ApplicationArn: Schema.String.annotate({
    description: "The ARN of the application.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_1,
  ),
  PrincipalType: Schema.Literals(["USER", "GROUP"]).annotate({
    description: "The entity type for which the assignment will be created.",
  }),
  PrincipalId: Schema.String.annotate({
    description:
      "An identifier for an object in IAM Identity Center, such as a user or group",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_2,
  ),
});

export type AWSApplicationAssignmentProps =
  typeof AWSApplicationAssignmentPropsSchema.Type;

export const AWSApplicationAssignmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sso",
    resource: "applicationassignment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationArn"], ["PrincipalType"], ["PrincipalId"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationArn",
      "/properties/PrincipalType",
      "/properties/PrincipalId",
    ],
  });

export const AWSApplicationAssignmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationAssignmentResourceSchema,
);

export type AWSApplicationAssignmentOutputs =
  typeof AWSApplicationAssignmentOutputsSchema.Type;

export const AWSApplicationAssignmentOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.String.annotate({
    description: "The ARN of the application.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_1,
  ),
  PrincipalType: Schema.Literals(["USER", "GROUP"]).annotate({
    description: "The entity type for which the assignment will be created.",
  }),
  PrincipalId: Schema.String.annotate({
    description:
      "An identifier for an object in IAM Identity Center, such as a user or group",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_2,
  ),
});

export type AWSApplicationAssignmentRequest =
  typeof AWSApplicationAssignmentRequestSchema.Type;

export const AWSApplicationAssignmentRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationAssignmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationAssignmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sso"),
  resource: Schema.tag("applicationassignment"),
});

/**
 * The AWSApplicationAssignmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationAssignmentResource<
  Props = AWSApplicationAssignmentProps,
> extends ResourceDeclaration<
  typeof AWSApplicationAssignmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      AWSApplicationAssignmentOutputsSchema.fields.ApplicationArn,
    );
  }
  /**
   * The PrincipalType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalType() {
    return this.readOutput(
      "PrincipalType",
      AWSApplicationAssignmentOutputsSchema.fields.PrincipalType,
    );
  }
  /**
   * The PrincipalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalId() {
    return this.readOutput(
      "PrincipalId",
      AWSApplicationAssignmentOutputsSchema.fields.PrincipalId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSApplicationAssignmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationAssignmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationAssignmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationAssignmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationAssignmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationAssignmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationAssignmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationAssignmentResource(fields);
}

/**
 * The AWSApplicationAssignment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationAssignment = Effect.fn("AWSApplicationAssignment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApplicationAssignmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSApplicationAssignmentPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApplicationAssignmentResourceTypeSchema,
      {
        propsSchema: AWSApplicationAssignmentPropsSchema,
        requestSchema: AWSApplicationAssignmentRequestSchema,
        outputsSchema: AWSApplicationAssignmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApplicationAssignmentResource =
      createAWSApplicationAssignmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
