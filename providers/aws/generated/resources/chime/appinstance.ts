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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key in a tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value in a tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A tag object containing a key-value pair.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the AppInstance.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The metadata of the AppInstance. Limited to a 1KB string in UTF-8.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags assigned to the AppInstance.",
    }),
  ),
});

export type AWSAppInstanceProps = typeof AWSAppInstancePropsSchema.Type;

export const AWSAppInstanceResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "chime",
    resource: "appinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AppInstanceArn"],
  },
);

export const AWSAppInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppInstanceResourceSchema,
);

export type AWSAppInstanceOutputs = typeof AWSAppInstanceOutputsSchema.Type;

export const AWSAppInstanceOutputsSchema = Schema.Struct({
  AppInstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Number (ARN) of the AppInstance.",
    }).check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(1600)),
  ),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time at which an AppInstance was created. In epoch milliseconds.",
    }).check(Schema.isFinite()),
  ),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time an AppInstance was last updated. In epoch milliseconds.",
    }).check(Schema.isFinite()),
  ),
});

export type AWSAppInstanceRequest = typeof AWSAppInstanceRequestSchema.Type;

export const AWSAppInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSAppInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("chime"),
  resource: Schema.tag("appinstance"),
});

/**
 * The AWSAppInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppInstanceResource<
  Props = AWSAppInstanceProps,
> extends ResourceDeclaration<
  typeof AWSAppInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppInstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppInstanceArn() {
    return this.readOutput(
      "AppInstanceArn",
      Schema.requiredKey(AWSAppInstanceOutputsSchema.fields.AppInstanceArn),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(AWSAppInstanceOutputsSchema.fields.CreatedTimestamp),
    );
  }
  /**
   * The LastUpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTimestamp() {
    return this.readOutput(
      "LastUpdatedTimestamp",
      Schema.requiredKey(
        AWSAppInstanceOutputsSchema.fields.LastUpdatedTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppInstanceResource(fields);
}

/**
 * The AWSAppInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppInstance = Effect.fn("AWSAppInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppInstancePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAppInstanceResourceTypeSchema,
    {
      propsSchema: AWSAppInstancePropsSchema,
      requestSchema: AWSAppInstanceRequestSchema,
      outputsSchema: AWSAppInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAppInstanceResource = createAWSAppInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
