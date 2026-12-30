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
  new globalThis.RegExp("[\\w+=,.@-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}?$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description:
    "The metadata that you apply to the Identity Center (SSO) Instance to help you categorize and organize them.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Identity Center (SSO) Instance",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(75))),
});

export type AWSInstanceProps = typeof AWSInstancePropsSchema.Type;

export const AWSInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sso",
  resource: "instance",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/InstanceArn"],
});

export const AWSInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceResourceSchema,
);

export type AWSInstanceOutputs = typeof AWSInstanceOutputsSchema.Type;

export const AWSInstanceOutputsSchema = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SSO Instance ARN that is returned upon creation of the Identity Center (SSO) Instance",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_3,
    ),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS accountId of the owner of the Identity Center (SSO) Instance",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_4,
    ),
  ),
  IdentityStoreId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the identity store associated with the created Identity Center (SSO) Instance",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATE_IN_PROGRESS",
      "DELETE_IN_PROGRESS",
      "ACTIVE",
    ]).annotate({
      description:
        "The status of the Identity Center (SSO) Instance, create_in_progress/delete_in_progress/active",
    }),
  ),
});

export type AWSInstanceRequest = typeof AWSInstanceRequestSchema.Type;

export const AWSInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sso"),
  resource: Schema.tag("instance"),
});

/**
 * The AWSInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceResource<
  Props = AWSInstanceProps,
> extends ResourceDeclaration<
  typeof AWSInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The OwnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccountId() {
    return this.readOutput(
      "OwnerAccountId",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.OwnerAccountId),
    );
  }
  /**
   * The IdentityStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityStoreId() {
    return this.readOutput(
      "IdentityStoreId",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.IdentityStoreId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceResource(fields);
}

/**
 * The AWSInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstance = Effect.fn("AWSInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInstancePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceResourceTypeSchema,
    {
      propsSchema: AWSInstancePropsSchema,
      requestSchema: AWSInstanceRequestSchema,
      outputsSchema: AWSInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceResource = createAWSInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
