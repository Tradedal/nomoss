// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const DataLakePrincipal = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.String,
}).annotate({ identifier: "DataLakePrincipal" });

const ResourceInputItems = Schema.Array(DataLakePrincipal);

const PrincipalPermissions = Schema.Struct({
  Permissions: Schema.Array(Schema.String),
  Principal: DataLakePrincipal,
}).annotate({ identifier: "PrincipalPermissions" });

const ResourceInputItems_1 = Schema.Array(PrincipalPermissions);

const ResourceInputItems_2 = Schema.Array(DataLakePrincipal);

const ResourceInputItems_3 = Schema.Array(DataLakePrincipal);

const ResourceInputItems_4 = Schema.Array(PrincipalPermissions);

const ResourceInputItems_5 = Schema.Array(Schema.String);

const ResourceInputItems_6 = Schema.Array(Schema.String);

export type AWSDataLakeSettingsProps =
  typeof AWSDataLakeSettingsPropsSchema.Type;

export const AWSDataLakeSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lakeformation",
    resource: "datalakesettings",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDataLakeSettingsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AllowExternalDataFiltering: Schema.optionalKey(Schema.Boolean),
    ExternalDataFilteringAllowList: Schema.optionalKey(ResourceInputItems),
    CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems_1),
    MutationType: Schema.optionalKey(Schema.String),
    Parameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    ReadOnlyAdmins: Schema.optionalKey(ResourceInputItems_2),
    AllowFullTableExternalDataAccess: Schema.optionalKey(Schema.Boolean),
    Admins: Schema.optionalKey(ResourceInputItems_3),
    CreateDatabaseDefaultPermissions: Schema.optionalKey(ResourceInputItems_4),
    AuthorizedSessionTagValueList: Schema.optionalKey(ResourceInputItems_5),
    TrustedResourceOwners: Schema.optionalKey(ResourceInputItems_6),
  }),
  AWSDataLakeSettingsResourceSchema,
);

export type AWSDataLakeSettingsOutputs =
  typeof AWSDataLakeSettingsOutputsSchema.Type;

export const AWSDataLakeSettingsOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDataLakeSettingsRequest =
  typeof AWSDataLakeSettingsRequestSchema.Type;

export const AWSDataLakeSettingsRequestSchema = Schema.Struct({
  AllowExternalDataFiltering: Schema.optionalKey(Schema.Boolean),
  ExternalDataFilteringAllowList: Schema.optionalKey(ResourceInputItems),
  CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems_1),
  MutationType: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  ReadOnlyAdmins: Schema.optionalKey(ResourceInputItems_2),
  AllowFullTableExternalDataAccess: Schema.optionalKey(Schema.Boolean),
  Admins: Schema.optionalKey(ResourceInputItems_3),
  CreateDatabaseDefaultPermissions: Schema.optionalKey(ResourceInputItems_4),
  AuthorizedSessionTagValueList: Schema.optionalKey(ResourceInputItems_5),
  TrustedResourceOwners: Schema.optionalKey(ResourceInputItems_6),
});

/**
 * The AWSDataLakeSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataLakeSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("datalakesettings"),
});

/**
 * The AWSDataLakeSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataLakeSettingsResource<
  Props = AWSDataLakeSettingsProps,
> extends ResourceDeclaration<
  typeof AWSDataLakeSettingsResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataLakeSettingsOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataLakeSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataLakeSettingsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataLakeSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataLakeSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataLakeSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataLakeSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataLakeSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataLakeSettingsResource(fields);
}

/**
 * The AWSDataLakeSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataLakeSettings = Effect.fn("AWSDataLakeSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataLakeSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataLakeSettingsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataLakeSettingsResourceTypeSchema,
      {
        propsSchema: AWSDataLakeSettingsPropsSchema,
        requestSchema: AWSDataLakeSettingsRequestSchema,
        outputsSchema: AWSDataLakeSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataLakeSettingsResource =
      createAWSDataLakeSettingsDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
