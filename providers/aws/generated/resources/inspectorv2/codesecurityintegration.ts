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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[-a-zA-Z0-9()@:%_+.~#?&//=]{1,1024}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.{2,127}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^.{1,255}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_$:.]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:codesecurity-integration\\/[a-f0-9-]{36}$",
    "u",
  ),
);

const IntegrationType = Schema.Literals([
  "GITLAB_SELF_MANAGED",
  "GITHUB",
]).annotate({ identifier: "IntegrationType" });

const CreateGitLabSelfManagedIntegrationDetail = Schema.Struct({
  instanceUrl: Schema.String.check(resourcePattern_1),
  accessToken: Schema.String,
}).annotate({ identifier: "CreateGitLabSelfManagedIntegrationDetail" });

const CreateDetails = Schema.Struct({
  gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetail,
}).annotate({ identifier: "CreateDetails" });

const UpdateGitLabSelfManagedIntegrationDetail = Schema.Struct({
  authCode: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "UpdateGitLabSelfManagedIntegrationDetail" });

const UpdateGitHubIntegrationDetail = Schema.Struct({
  code: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  installationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "UpdateGitHubIntegrationDetail" });

const UpdateDetails = Schema.Union(
  [
    Schema.Struct({
      gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetail,
      github: Schema.optionalKey(UpdateGitHubIntegrationDetail),
    }),
    Schema.Struct({
      gitlabSelfManaged: Schema.optionalKey(
        UpdateGitLabSelfManagedIntegrationDetail,
      ),
      github: UpdateGitHubIntegrationDetail,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "UpdateDetails" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(resourcePattern_3),
    ResourceOutputSchema(Schema.String.check(resourcePattern_3)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "TagMap" });

const IntegrationStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "ACTIVE",
  "INACTIVE",
  "DISABLING",
]).annotate({ identifier: "IntegrationStatus" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(resourcePattern_3),
).annotate({ identifier: "TagMap_1" });

export type AWSCodeSecurityIntegrationProps =
  typeof AWSCodeSecurityIntegrationPropsSchema.Type;

export const AWSCodeSecurityIntegrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspectorv2",
    resource: "codesecurityintegration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CreateIntegrationDetails"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCodeSecurityIntegrationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Code Security Integration name",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(60),
        resourcePattern_4,
      ),
    ),
    Type: Schema.optionalKey(IntegrationType),
    CreateIntegrationDetails: Schema.optionalKey(CreateDetails),
    UpdateIntegrationDetails: Schema.optionalKey(UpdateDetails),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSCodeSecurityIntegrationResourceSchema,
);

export type AWSCodeSecurityIntegrationOutputs =
  typeof AWSCodeSecurityIntegrationOutputsSchema.Type;

export const AWSCodeSecurityIntegrationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Code Security Integration ARN",
    }).check(resourcePattern_5),
  ),
  Status: Schema.optionalKey(IntegrationStatus),
  StatusReason: Schema.optionalKey(
    Schema.String.annotate({ description: "Reason for the current status" }),
  ),
  AuthorizationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Authorization URL for OAuth flow",
    }).check(resourcePattern_1),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation timestamp",
      format: "date-time",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update timestamp",
      format: "date-time",
    }),
  ),
});

export type AWSCodeSecurityIntegrationRequest =
  typeof AWSCodeSecurityIntegrationRequestSchema.Type;

export const AWSCodeSecurityIntegrationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Code Security Integration name",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(60),
      resourcePattern_4,
    ),
  ),
  Type: Schema.optionalKey(IntegrationType),
  CreateIntegrationDetails: Schema.optionalKey(CreateDetails),
  UpdateIntegrationDetails: Schema.optionalKey(UpdateDetails),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSCodeSecurityIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeSecurityIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspectorv2"),
  resource: Schema.tag("codesecurityintegration"),
});

/**
 * The AWSCodeSecurityIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeSecurityIntegrationResource<
  Props = AWSCodeSecurityIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSCodeSecurityIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCodeSecurityIntegrationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCodeSecurityIntegrationOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(
        AWSCodeSecurityIntegrationOutputsSchema.fields.StatusReason,
      ),
    );
  }
  /**
   * The AuthorizationUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizationUrl() {
    return this.readOutput(
      "AuthorizationUrl",
      Schema.requiredKey(
        AWSCodeSecurityIntegrationOutputsSchema.fields.AuthorizationUrl,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSCodeSecurityIntegrationOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(
        AWSCodeSecurityIntegrationOutputsSchema.fields.LastUpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCodeSecurityIntegrationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCodeSecurityIntegrationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCodeSecurityIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeSecurityIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCodeSecurityIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeSecurityIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeSecurityIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeSecurityIntegrationResource(fields);
}

/**
 * The AWSCodeSecurityIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeSecurityIntegration = Effect.fn(
  "AWSCodeSecurityIntegration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCodeSecurityIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCodeSecurityIntegrationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCodeSecurityIntegrationResourceTypeSchema,
    {
      propsSchema: AWSCodeSecurityIntegrationPropsSchema,
      requestSchema: AWSCodeSecurityIntegrationRequestSchema,
      outputsSchema: AWSCodeSecurityIntegrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCodeSecurityIntegrationResource =
    createAWSCodeSecurityIntegrationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
