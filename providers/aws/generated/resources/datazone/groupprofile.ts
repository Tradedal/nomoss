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
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
    "u",
  ),
);

const GroupType = Schema.Literals([
  "DATAZONE_SSO_GROUP",
  "IAM_ROLE_SESSION_GROUP",
]).annotate({ description: "The type of the group.", identifier: "GroupType" });

const GroupProfileStatus = Schema.Literals([
  "ASSIGNED",
  "NOT_ASSIGNED",
]).annotate({
  description: "The status of the group profile.",
  identifier: "GroupProfileStatus",
});

const ResourceInputProperties = Schema.Struct({
  DomainIdentifier: Schema.String.annotate({
    description:
      "The identifier of the Amazon DataZone domain in which the group profile would be created.",
  }).check(resourcePattern_1),
  GroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the group." }).check(
      resourcePattern_2,
    ),
  ),
  GroupType: Schema.optionalKey(GroupType),
  Status: Schema.optionalKey(GroupProfileStatus),
  RolePrincipalArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the role principal for the group profile.",
    }),
  ),
});

export type AWSGroupProfileProps = typeof AWSGroupProfilePropsSchema.Type;

export const AWSGroupProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "groupprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainIdentifier"],
        ["GroupIdentifier"],
        ["RolePrincipalArn"],
      ],
    },
    primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
  });

export const AWSGroupProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupProfileResourceSchema,
);

export type AWSGroupProfileOutputs = typeof AWSGroupProfileOutputsSchema.Type;

export const AWSGroupProfileOutputsSchema = Schema.Struct({
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the group profile is created.",
    }).check(resourcePattern_1),
  ),
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The group-name of the Group Profile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone group profile.",
    }).check(resourcePattern_4),
  ),
  RolePrincipalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the role principal for the group profile.",
    }),
  ),
});

export type AWSGroupProfileRequest = typeof AWSGroupProfileRequestSchema.Type;

export const AWSGroupProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("groupprofile"),
});

/**
 * The AWSGroupProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupProfileResource<
  Props = AWSGroupProfileProps,
> extends ResourceDeclaration<
  typeof AWSGroupProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSGroupProfileOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The GroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupName() {
    return this.readOutput(
      "GroupName",
      Schema.requiredKey(AWSGroupProfileOutputsSchema.fields.GroupName),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGroupProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The RolePrincipalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RolePrincipalId() {
    return this.readOutput(
      "RolePrincipalId",
      Schema.requiredKey(AWSGroupProfileOutputsSchema.fields.RolePrincipalId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGroupProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGroupProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupProfileResource(fields);
}

/**
 * The AWSGroupProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroupProfile = Effect.fn("AWSGroupProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupProfilePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGroupProfileResourceTypeSchema,
    {
      propsSchema: AWSGroupProfilePropsSchema,
      requestSchema: AWSGroupProfileRequestSchema,
      outputsSchema: AWSGroupProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGroupProfileResource = createAWSGroupProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
