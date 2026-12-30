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

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcConfig" });

const DomainJoinInfo = Schema.Struct({
  OrganizationalUnitDistinguishedName: Schema.optionalKey(Schema.String),
  DirectoryName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DomainJoinInfo" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const AccessEndpoint = Schema.Struct({
  EndpointType: Schema.String,
  VpceId: Schema.String,
}).annotate({ identifier: "AccessEndpoint" });

const VolumeConfig = Schema.Struct({
  VolumeSizeInGb: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VolumeConfig" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  VpcConfig: Schema.optionalKey(VpcConfig),
  EnableDefaultInternetAccess: Schema.optionalKey(Schema.Boolean),
  DomainJoinInfo: Schema.optionalKey(DomainJoinInfo),
  AppstreamAgentVersion: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  ImageName: Schema.optionalKey(Schema.String),
  DisplayName: Schema.optionalKey(Schema.String),
  IamRoleArn: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ImageArn: Schema.optionalKey(Schema.String),
  AccessEndpoints: Schema.optionalKey(Schema.Array(AccessEndpoint)),
  SoftwaresToInstall: Schema.optionalKey(Schema.Array(Schema.String)),
  SoftwaresToUninstall: Schema.optionalKey(Schema.Array(Schema.String)),
  RootVolumeConfig: Schema.optionalKey(VolumeConfig),
});

export type AWSImageBuilderProps = typeof AWSImageBuilderPropsSchema.Type;

export const AWSImageBuilderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "imagebuilder",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSImageBuilderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSImageBuilderResourceSchema,
);

export type AWSImageBuilderOutputs = typeof AWSImageBuilderOutputsSchema.Type;

export const AWSImageBuilderOutputsSchema = Schema.Struct({
  StreamingUrl: Schema.optionalKey(Schema.String),
  Name: Schema.String,
});

export type AWSImageBuilderRequest = typeof AWSImageBuilderRequestSchema.Type;

export const AWSImageBuilderRequestSchema = ResourceInputProperties;

/**
 * The AWSImageBuilderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImageBuilderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("imagebuilder"),
});

/**
 * The AWSImageBuilderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImageBuilderResource<
  Props = AWSImageBuilderProps,
> extends ResourceDeclaration<
  typeof AWSImageBuilderResourceTypeSchema.Type,
  Props
> {
  /**
   * The StreamingUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StreamingUrl() {
    return this.readOutput(
      "StreamingUrl",
      Schema.requiredKey(AWSImageBuilderOutputsSchema.fields.StreamingUrl),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSImageBuilderOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImageBuilderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSImageBuilderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImageBuilderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImageBuilderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSImageBuilderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImageBuilderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImageBuilderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImageBuilderResource(fields);
}

/**
 * The AWSImageBuilder function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImageBuilder = Effect.fn("AWSImageBuilder")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSImageBuilderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSImageBuilderPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSImageBuilderResourceTypeSchema,
    {
      propsSchema: AWSImageBuilderPropsSchema,
      requestSchema: AWSImageBuilderRequestSchema,
      outputsSchema: AWSImageBuilderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSImageBuilderResource = createAWSImageBuilderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
