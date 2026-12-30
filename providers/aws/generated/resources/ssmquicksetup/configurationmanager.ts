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
  new globalThis.RegExp("^[A-Za-z0-9+=@_\\/\\s-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 +=@_\\/:.-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^.{0,512}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[ A-Za-z0-9_-]{1,50}$", "u"),
);

const ConfigurationParametersMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(40960)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(40960)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "ConfigurationParametersMap" });

const ConfigurationDefinition = Schema.Struct({
  Type: Schema.String.check(resourcePattern_2),
  Parameters: ConfigurationParametersMap,
  TypeVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  LocalDeploymentExecutionRoleName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  LocalDeploymentAdministrationRoleArn: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ConfigurationDefinition" });

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagsMap" });

const StatusType = Schema.Literals(["Deployment", "AsyncExecutions"]).annotate({
  identifier: "StatusType",
});

const Status = Schema.Literals([
  "INITIALIZING",
  "DEPLOYING",
  "SUCCEEDED",
  "DELETING",
  "STOPPING",
  "FAILED",
  "STOPPED",
  "DELETE_FAILED",
  "STOP_FAILED",
  "NONE",
]).annotate({ identifier: "Status" });

const StatusDetails = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String,
).annotate({ identifier: "StatusDetails" });

const StatusSummary = Schema.Struct({
  StatusType: StatusType,
  Status: Schema.optionalKey(Status),
  StatusMessage: Schema.optionalKey(Schema.String),
  LastUpdatedAt: Schema.String,
  StatusDetails: Schema.optionalKey(StatusDetails),
}).annotate({ identifier: "StatusSummary" });

const ConfigurationParametersMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(40960)),
).annotate({ identifier: "ConfigurationParametersMap_1" });

const ConfigurationDefinition_1 = Schema.Struct({
  Type: Schema.String.check(resourcePattern_2),
  Parameters: ConfigurationParametersMap_1,
  TypeVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  LocalDeploymentExecutionRoleName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  LocalDeploymentAdministrationRoleArn: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ConfigurationDefinition_1" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
).annotate({ identifier: "TagsMap_1" });

export type AWSConfigurationManagerProps =
  typeof AWSConfigurationManagerPropsSchema.Type;

export const AWSConfigurationManagerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssmquicksetup",
    resource: "configurationmanager",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ConfigurationDefinitions", "*", "Type"],
        ["ConfigurationDefinitions", "*", "TypeVersion"],
      ],
    },
    primaryIdentifier: ["/properties/ManagerArn"],
  });

export const AWSConfigurationManagerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConfigurationDefinitions: Schema.Array(ConfigurationDefinition),
    Description: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
    Name: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSConfigurationManagerResourceSchema,
);

export type AWSConfigurationManagerOutputs =
  typeof AWSConfigurationManagerOutputsSchema.Type;

export const AWSConfigurationManagerOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(Schema.String),
  LastModifiedAt: Schema.optionalKey(Schema.String),
  ManagerArn: Schema.optionalKey(Schema.String),
  StatusSummaries: Schema.optionalKey(Schema.Array(StatusSummary)),
});

export type AWSConfigurationManagerRequest =
  typeof AWSConfigurationManagerRequestSchema.Type;

export const AWSConfigurationManagerRequestSchema = Schema.Struct({
  ConfigurationDefinitions: Schema.Array(ConfigurationDefinition_1),
  Description: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSConfigurationManagerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationManagerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmquicksetup"),
  resource: Schema.tag("configurationmanager"),
});

/**
 * The AWSConfigurationManagerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationManagerResource<
  Props = AWSConfigurationManagerProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationManagerResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConfigurationManagerOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedAt() {
    return this.readOutput(
      "LastModifiedAt",
      Schema.requiredKey(
        AWSConfigurationManagerOutputsSchema.fields.LastModifiedAt,
      ),
    );
  }
  /**
   * The ManagerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagerArn() {
    return this.readOutput(
      "ManagerArn",
      Schema.requiredKey(
        AWSConfigurationManagerOutputsSchema.fields.ManagerArn,
      ),
    );
  }
  /**
   * The StatusSummaries getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusSummaries() {
    return this.readOutput(
      "StatusSummaries",
      Schema.requiredKey(
        AWSConfigurationManagerOutputsSchema.fields.StatusSummaries,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationManagerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConfigurationManagerOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationManagerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationManagerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationManagerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationManagerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationManagerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationManagerResource(fields);
}

/**
 * The AWSConfigurationManager function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationManager = Effect.fn("AWSConfigurationManager")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationManagerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSConfigurationManagerPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationManagerResourceTypeSchema,
      {
        propsSchema: AWSConfigurationManagerPropsSchema,
        requestSchema: AWSConfigurationManagerRequestSchema,
        outputsSchema: AWSConfigurationManagerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationManagerResource =
      createAWSConfigurationManagerDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
