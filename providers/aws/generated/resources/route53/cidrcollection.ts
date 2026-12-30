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
  new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u"),
);

const Location = Schema.Struct({
  LocationName: Schema.String.annotate({
    description:
      "The name of the location that is associated with the CIDR collection.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(16)),
  CidrList: Schema.Array(Schema.String)
    .annotate({ description: "A list of CIDR blocks." })
    .check(Schema.isUnique()),
}).annotate({ identifier: "Location" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A unique name for the CIDR collection.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Locations: Schema.optionalKey(
    Schema.Array(Location)
      .annotate({
        description:
          "A complex type that contains information about the list of CIDR locations.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCidrCollectionProps = typeof AWSCidrCollectionPropsSchema.Type;

export const AWSCidrCollectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53",
    resource: "cidrcollection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCidrCollectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCidrCollectionResourceSchema,
);

export type AWSCidrCollectionOutputs =
  typeof AWSCidrCollectionOutputsSchema.Type;

export const AWSCidrCollectionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "UUID of the CIDR collection." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name (ARN) to uniquely identify the AWS resource.",
    }),
  ),
});

export type AWSCidrCollectionRequest =
  typeof AWSCidrCollectionRequestSchema.Type;

export const AWSCidrCollectionRequestSchema = ResourceInputProperties;

/**
 * The AWSCidrCollectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCidrCollectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("cidrcollection"),
});

/**
 * The AWSCidrCollectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCidrCollectionResource<
  Props = AWSCidrCollectionProps,
> extends ResourceDeclaration<
  typeof AWSCidrCollectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCidrCollectionOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCidrCollectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCidrCollectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCidrCollectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCidrCollectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCidrCollectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCidrCollectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCidrCollectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCidrCollectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCidrCollectionResource(fields);
}

/**
 * The AWSCidrCollection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCidrCollection = Effect.fn("AWSCidrCollection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCidrCollectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCidrCollectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCidrCollectionResourceTypeSchema,
      {
        propsSchema: AWSCidrCollectionPropsSchema,
        requestSchema: AWSCidrCollectionRequestSchema,
        outputsSchema: AWSCidrCollectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCidrCollectionResource =
      createAWSCidrCollectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
