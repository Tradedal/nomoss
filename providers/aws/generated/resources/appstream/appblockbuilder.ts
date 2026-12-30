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

const PlatformType = Schema.String.annotate({ identifier: "PlatformType" });

const AccessEndpoint = Schema.Struct({
  EndpointType: Schema.String,
  VpceId: Schema.String,
}).annotate({ identifier: "AccessEndpoint" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcConfig" });

const Arn = Schema.String.annotate({ identifier: "Arn" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  DisplayName: Schema.optionalKey(Schema.String),
  Platform: PlatformType,
  AccessEndpoints: Schema.optionalKey(
    Schema.Array(AccessEndpoint).check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  VpcConfig: VpcConfig,
  EnableDefaultInternetAccess: Schema.optionalKey(Schema.Boolean),
  IamRoleArn: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  AppBlockArns: Schema.optionalKey(Schema.Array(Arn).check(Schema.isUnique())),
});

export type AWSAppBlockBuilderProps = typeof AWSAppBlockBuilderPropsSchema.Type;

export const AWSAppBlockBuilderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "appblockbuilder",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSAppBlockBuilderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppBlockBuilderResourceSchema,
);

export type AWSAppBlockBuilderOutputs =
  typeof AWSAppBlockBuilderOutputsSchema.Type;

export const AWSAppBlockBuilderOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CreatedTime: Schema.optionalKey(Schema.String),
  Name: Schema.String,
});

export type AWSAppBlockBuilderRequest =
  typeof AWSAppBlockBuilderRequestSchema.Type;

export const AWSAppBlockBuilderRequestSchema = ResourceInputProperties;

/**
 * The AWSAppBlockBuilderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppBlockBuilderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("appblockbuilder"),
});

/**
 * The AWSAppBlockBuilderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppBlockBuilderResource<
  Props = AWSAppBlockBuilderProps,
> extends ResourceDeclaration<
  typeof AWSAppBlockBuilderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAppBlockBuilderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSAppBlockBuilderOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSAppBlockBuilderOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppBlockBuilderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppBlockBuilderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppBlockBuilderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppBlockBuilderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppBlockBuilderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppBlockBuilderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppBlockBuilderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppBlockBuilderResource(fields);
}

/**
 * The AWSAppBlockBuilder function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppBlockBuilder = Effect.fn("AWSAppBlockBuilder")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAppBlockBuilderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAppBlockBuilderPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAppBlockBuilderResourceTypeSchema,
      {
        propsSchema: AWSAppBlockBuilderPropsSchema,
        requestSchema: AWSAppBlockBuilderRequestSchema,
        outputsSchema: AWSAppBlockBuilderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAppBlockBuilderResource =
      createAWSAppBlockBuilderDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
