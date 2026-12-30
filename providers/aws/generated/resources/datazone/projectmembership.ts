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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const UserDesignation = Schema.Literals([
  "PROJECT_OWNER",
  "PROJECT_CONTRIBUTOR",
  "PROJECT_CATALOG_VIEWER",
  "PROJECT_CATALOG_CONSUMER",
  "PROJECT_CATALOG_STEWARD",
]).annotate({ identifier: "UserDesignation" });

const Member = Schema.Union(
  [
    Schema.Struct({ UserIdentifier: Schema.String }).annotate({
      title: "UserIdentifier",
    }),
    Schema.Struct({ GroupIdentifier: Schema.String }).annotate({
      title: "GroupIdentifier",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Member" });

const ResourceInputProperties = Schema.Struct({
  Designation: UserDesignation,
  DomainIdentifier: Schema.String.check(resourcePattern_1),
  Member: Member,
  ProjectIdentifier: Schema.String.check(resourcePattern_2),
});

const MemberIdentifierType = Schema.Literals([
  "USER_IDENTIFIER",
  "GROUP_IDENTIFIER",
]).annotate({ identifier: "MemberIdentifierType" });

export type AWSProjectMembershipProps =
  typeof AWSProjectMembershipPropsSchema.Type;

export const AWSProjectMembershipResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "projectmembership",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainIdentifier"], ["ProjectIdentifier"], ["Member"]],
    },
    primaryIdentifier: [
      "/properties/DomainIdentifier",
      "/properties/MemberIdentifier",
      "/properties/MemberIdentifierType",
      "/properties/ProjectIdentifier",
    ],
  });

export const AWSProjectMembershipPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectMembershipResourceSchema,
);

export type AWSProjectMembershipOutputs =
  typeof AWSProjectMembershipOutputsSchema.Type;

export const AWSProjectMembershipOutputsSchema = Schema.Struct({
  MemberIdentifier: Schema.optionalKey(Schema.String),
  MemberIdentifierType: Schema.optionalKey(MemberIdentifierType),
  DomainIdentifier: Schema.String.check(resourcePattern_1),
  ProjectIdentifier: Schema.String.check(resourcePattern_2),
});

export type AWSProjectMembershipRequest =
  typeof AWSProjectMembershipRequestSchema.Type;

export const AWSProjectMembershipRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectMembershipResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectMembershipResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("projectmembership"),
});

/**
 * The AWSProjectMembershipResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectMembershipResource<
  Props = AWSProjectMembershipProps,
> extends ResourceDeclaration<
  typeof AWSProjectMembershipResourceTypeSchema.Type,
  Props
> {
  /**
   * The MemberIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberIdentifier() {
    return this.readOutput(
      "MemberIdentifier",
      Schema.requiredKey(
        AWSProjectMembershipOutputsSchema.fields.MemberIdentifier,
      ),
    );
  }
  /**
   * The MemberIdentifierType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberIdentifierType() {
    return this.readOutput(
      "MemberIdentifierType",
      Schema.requiredKey(
        AWSProjectMembershipOutputsSchema.fields.MemberIdentifierType,
      ),
    );
  }
  /**
   * The DomainIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainIdentifier() {
    return this.readOutput(
      "DomainIdentifier",
      AWSProjectMembershipOutputsSchema.fields.DomainIdentifier,
    );
  }
  /**
   * The ProjectIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectIdentifier() {
    return this.readOutput(
      "ProjectIdentifier",
      AWSProjectMembershipOutputsSchema.fields.ProjectIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectMembershipOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProjectMembershipOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectMembershipDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectMembershipDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectMembershipResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectMembershipResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectMembershipResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectMembershipResource(fields);
}

/**
 * The AWSProjectMembership function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProjectMembership = Effect.fn("AWSProjectMembership")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProjectMembershipProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProjectMembershipPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProjectMembershipResourceTypeSchema,
      {
        propsSchema: AWSProjectMembershipPropsSchema,
        requestSchema: AWSProjectMembershipRequestSchema,
        outputsSchema: AWSProjectMembershipOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProjectMembershipResource =
      createAWSProjectMembershipDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
