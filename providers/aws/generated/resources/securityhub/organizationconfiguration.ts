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
    "^[0-9]{12}\\/[a-zA-Z0-9-]{1,32}\\/securityhub-organization-configuration$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  AutoEnable: Schema.Boolean.annotate({
    description:
      "Whether to automatically enable Security Hub in new member accounts when they join the organization.",
  }),
  AutoEnableStandards: Schema.optionalKey(
    Schema.Literals(["DEFAULT", "NONE"]).annotate({
      description:
        "Whether to automatically enable Security Hub default standards in new member accounts when they join the organization.",
    }),
  ),
  ConfigurationType: Schema.optionalKey(
    Schema.Literals(["CENTRAL", "LOCAL"]).annotate({
      description:
        "Indicates whether the organization uses local or central configuration.",
    }),
  ),
});

export type AWSOrganizationConfigurationProps =
  typeof AWSOrganizationConfigurationPropsSchema.Type;

export const AWSOrganizationConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "organizationconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/OrganizationConfigurationIdentifier"],
  });

export const AWSOrganizationConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOrganizationConfigurationResourceSchema,
);

export type AWSOrganizationConfigurationOutputs =
  typeof AWSOrganizationConfigurationOutputsSchema.Type;

export const AWSOrganizationConfigurationOutputsSchema = Schema.Struct({
  OrganizationConfigurationIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the OrganizationConfiguration being created and assigned as the unique identifier.",
    }).check(resourcePattern_1),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "ENABLED", "FAILED"]).annotate({
      description:
        "Describes whether central configuration could be enabled as the ConfigurationType for the organization.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provides an explanation if the value of Status is equal to FAILED when ConfigurationType is equal to CENTRAL.",
    }),
  ),
  MemberAccountLimitReached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the maximum number of allowed member accounts are already associated with the Security Hub administrator account.",
    }),
  ),
});

export type AWSOrganizationConfigurationRequest =
  typeof AWSOrganizationConfigurationRequestSchema.Type;

export const AWSOrganizationConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSOrganizationConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("organizationconfiguration"),
});

/**
 * The AWSOrganizationConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationConfigurationResource<
  Props = AWSOrganizationConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The OrganizationConfigurationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OrganizationConfigurationIdentifier() {
    return this.readOutput(
      "OrganizationConfigurationIdentifier",
      Schema.requiredKey(
        AWSOrganizationConfigurationOutputsSchema.fields
          .OrganizationConfigurationIdentifier,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSOrganizationConfigurationOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(
        AWSOrganizationConfigurationOutputsSchema.fields.StatusMessage,
      ),
    );
  }
  /**
   * The MemberAccountLimitReached getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberAccountLimitReached() {
    return this.readOutput(
      "MemberAccountLimitReached",
      Schema.requiredKey(
        AWSOrganizationConfigurationOutputsSchema.fields
          .MemberAccountLimitReached,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOrganizationConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSOrganizationConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationConfigurationResource(fields);
}

/**
 * The AWSOrganizationConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationConfiguration = Effect.fn(
  "AWSOrganizationConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOrganizationConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationConfigurationResourceTypeSchema,
    {
      propsSchema: AWSOrganizationConfigurationPropsSchema,
      requestSchema: AWSOrganizationConfigurationRequestSchema,
      outputsSchema: AWSOrganizationConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationConfigurationResource =
    createAWSOrganizationConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
