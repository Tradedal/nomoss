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

const Ingress = Schema.Struct({
  CIDRIP: Schema.optionalKey(Schema.String),
  EC2SecurityGroupId: Schema.optionalKey(Schema.String),
  EC2SecurityGroupName: Schema.optionalKey(Schema.String),
  EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Ingress" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DBSecurityGroupIngress: Schema.Array(Ingress).check(Schema.isUnique()),
  EC2VpcId: Schema.optionalKey(Schema.String),
  GroupDescription: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDBSecurityGroupProps = typeof AWSDBSecurityGroupPropsSchema.Type;

export const AWSDBSecurityGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbsecuritygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GroupDescription"], ["EC2VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDBSecurityGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBSecurityGroupResourceSchema,
);

export type AWSDBSecurityGroupOutputs =
  typeof AWSDBSecurityGroupOutputsSchema.Type;

export const AWSDBSecurityGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDBSecurityGroupRequest =
  typeof AWSDBSecurityGroupRequestSchema.Type;

export const AWSDBSecurityGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDBSecurityGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbsecuritygroup"),
});

/**
 * The AWSDBSecurityGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBSecurityGroupResource<
  Props = AWSDBSecurityGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBSecurityGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBSecurityGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBSecurityGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBSecurityGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBSecurityGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBSecurityGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBSecurityGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSecurityGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBSecurityGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBSecurityGroupResource(fields);
}

/**
 * The AWSDBSecurityGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBSecurityGroup = Effect.fn("AWSDBSecurityGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBSecurityGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBSecurityGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBSecurityGroupResourceTypeSchema,
      {
        propsSchema: AWSDBSecurityGroupPropsSchema,
        requestSchema: AWSDBSecurityGroupRequestSchema,
        outputsSchema: AWSDBSecurityGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBSecurityGroupResource =
      createAWSDBSecurityGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
