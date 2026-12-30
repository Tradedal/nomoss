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
    "arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("\\d{12}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals(["USER", "GROUP"]).annotate({
  description: "The assignee's type, user/group",
});

export type AWSAssignmentProps = typeof AWSAssignmentPropsSchema.Type;

export const AWSAssignmentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sso",
  resource: "assignment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["InstanceArn"],
      ["TargetId"],
      ["TargetType"],
      ["PermissionSetArn"],
      ["PrincipalType"],
      ["PrincipalId"],
    ],
  },
  primaryIdentifier: [
    "/properties/InstanceArn",
    "/properties/TargetId",
    "/properties/TargetType",
    "/properties/PermissionSetArn",
    "/properties/PrincipalType",
    "/properties/PrincipalId",
  ],
});

export const AWSAssignmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.String.annotate({
      description: "The sso instance that the permission set is owned.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_1,
    ),
    TargetId: Schema.String.annotate({
      description: "The account id to be provisioned.",
    }).check(resourcePattern_2),
    TargetType: Schema.Literal("AWS_ACCOUNT").annotate({
      description:
        "The type of resource to be provisioned to, only aws account now",
    }),
    PermissionSetArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sso"),
            resource: Schema.Literal("permissionset"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["PermissionSetArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The permission set that the assignment will be assigned",
      }).check(
        Schema.isMinCodePoints(10),
        Schema.isMaxCodePoints(1224),
        resourcePattern_3,
      ),
    ]),
    PrincipalType: ResourceInputAlternatives,
    PrincipalId: Schema.String.annotate({
      description: "The assignee's identifier, user id/group id",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(47),
      resourcePattern_4,
    ),
  }),
  AWSAssignmentResourceSchema,
);

export type AWSAssignmentOutputs = typeof AWSAssignmentOutputsSchema.Type;

export const AWSAssignmentOutputsSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The sso instance that the permission set is owned.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_1,
  ),
  TargetId: Schema.String.annotate({
    description: "The account id to be provisioned.",
  }).check(resourcePattern_2),
  TargetType: Schema.Literal("AWS_ACCOUNT").annotate({
    description:
      "The type of resource to be provisioned to, only aws account now",
  }),
  PermissionSetArn: Schema.String.annotate({
    description: "The permission set that the assignment will be assigned",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_3,
  ),
  PrincipalType: Schema.Literals(["USER", "GROUP"]).annotate({
    description: "The assignee's type, user/group",
  }),
  PrincipalId: Schema.String.annotate({
    description: "The assignee's identifier, user id/group id",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_4,
  ),
});

export type AWSAssignmentRequest = typeof AWSAssignmentRequestSchema.Type;

export const AWSAssignmentRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The sso instance that the permission set is owned.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_1,
  ),
  TargetId: Schema.String.annotate({
    description: "The account id to be provisioned.",
  }).check(resourcePattern_2),
  TargetType: Schema.Literal("AWS_ACCOUNT").annotate({
    description:
      "The type of resource to be provisioned to, only aws account now",
  }),
  PermissionSetArn: Schema.String.annotate({
    description: "The permission set that the assignment will be assigned",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_3,
  ),
  PrincipalType: ResourceInputAlternatives,
  PrincipalId: Schema.String.annotate({
    description: "The assignee's identifier, user id/group id",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(47),
    resourcePattern_4,
  ),
});

/**
 * The AWSAssignmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssignmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sso"),
  resource: Schema.tag("assignment"),
});

/**
 * The AWSAssignmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssignmentResource<
  Props = AWSAssignmentProps,
> extends ResourceDeclaration<
  typeof AWSAssignmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      AWSAssignmentOutputsSchema.fields.InstanceArn,
    );
  }
  /**
   * The TargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetId() {
    return this.readOutput(
      "TargetId",
      AWSAssignmentOutputsSchema.fields.TargetId,
    );
  }
  /**
   * The TargetType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetType() {
    return this.readOutput(
      "TargetType",
      AWSAssignmentOutputsSchema.fields.TargetType,
    );
  }
  /**
   * The PermissionSetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PermissionSetArn() {
    return this.readOutput(
      "PermissionSetArn",
      AWSAssignmentOutputsSchema.fields.PermissionSetArn,
    );
  }
  /**
   * The PrincipalType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalType() {
    return this.readOutput(
      "PrincipalType",
      AWSAssignmentOutputsSchema.fields.PrincipalType,
    );
  }
  /**
   * The PrincipalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalId() {
    return this.readOutput(
      "PrincipalId",
      AWSAssignmentOutputsSchema.fields.PrincipalId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssignmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssignmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssignmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssignmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssignmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssignmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssignmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssignmentResource(fields);
}

/**
 * The AWSAssignment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssignment = Effect.fn("AWSAssignment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssignmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssignmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAssignmentResourceTypeSchema,
    {
      propsSchema: AWSAssignmentPropsSchema,
      requestSchema: AWSAssignmentRequestSchema,
      outputsSchema: AWSAssignmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAssignmentResource = createAWSAssignmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
