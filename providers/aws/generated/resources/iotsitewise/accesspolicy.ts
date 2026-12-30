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

const User = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The AWS SSO ID of the user." }),
  ),
}).annotate({
  description: "Contains information for a user identity in an access policy.",
  identifier: "User",
});

const IamUser = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the IAM user." }),
  ),
}).annotate({
  description:
    "Contains information for an IAM user identity in an access policy.",
  identifier: "IamUser",
});

const IamRole = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the IAM role." }),
  ),
}).annotate({
  description:
    "Contains information for an IAM role identity in an access policy.",
  identifier: "IamRole",
});

const AccessPolicyIdentity = Schema.Struct({
  User: Schema.optionalKey(User),
  IamUser: Schema.optionalKey(IamUser),
  IamRole: Schema.optionalKey(IamRole),
}).annotate({
  description:
    "The identity for this access policy. Choose either an SSO user or group or an IAM user or role.",
  identifier: "AccessPolicyIdentity",
});

const Portal = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the portal." }),
  ),
}).annotate({ description: "A portal resource.", identifier: "Portal" });

const Project = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the project." }),
  ),
}).annotate({ description: "A project resource.", identifier: "Project" });

const AccessPolicyResource = Schema.Struct({
  Portal: Schema.optionalKey(Portal),
  Project: Schema.optionalKey(Project),
}).annotate({
  description:
    "The AWS IoT SiteWise Monitor resource for this access policy. Choose either portal or project but not both.",
  identifier: "AccessPolicyResource",
});

const ResourceInputProperties = Schema.Struct({
  AccessPolicyIdentity: AccessPolicyIdentity,
  AccessPolicyPermission: Schema.String.annotate({
    description:
      "The permission level for this access policy. Valid values are ADMINISTRATOR or VIEWER.",
  }),
  AccessPolicyResource: AccessPolicyResource,
});

export type AWSAccessPolicyProps = typeof AWSAccessPolicyPropsSchema.Type;

export const AWSAccessPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotsitewise",
    resource: "accesspolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccessPolicyId"],
  });

export const AWSAccessPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessPolicyResourceSchema,
);

export type AWSAccessPolicyOutputs = typeof AWSAccessPolicyOutputsSchema.Type;

export const AWSAccessPolicyOutputsSchema = Schema.Struct({
  AccessPolicyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the access policy." }),
  ),
  AccessPolicyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the access policy." }),
  ),
});

export type AWSAccessPolicyRequest = typeof AWSAccessPolicyRequestSchema.Type;

export const AWSAccessPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("accesspolicy"),
});

/**
 * The AWSAccessPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPolicyResource<
  Props = AWSAccessPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAccessPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessPolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessPolicyArn() {
    return this.readOutput(
      "AccessPolicyArn",
      Schema.requiredKey(AWSAccessPolicyOutputsSchema.fields.AccessPolicyArn),
    );
  }
  /**
   * The AccessPolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessPolicyId() {
    return this.readOutput(
      "AccessPolicyId",
      Schema.requiredKey(AWSAccessPolicyOutputsSchema.fields.AccessPolicyId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPolicyResource(fields);
}

/**
 * The AWSAccessPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPolicy = Effect.fn("AWSAccessPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessPolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessPolicyResourceTypeSchema,
    {
      propsSchema: AWSAccessPolicyPropsSchema,
      requestSchema: AWSAccessPolicyRequestSchema,
      outputsSchema: AWSAccessPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessPolicyResource = createAWSAccessPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
