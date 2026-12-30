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
  new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the apiDestination.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ),
  ConnectionArn: Schema.String.annotate({
    description: "The arn of the connection.",
  }).check(resourcePattern_2),
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  InvocationEndpoint: Schema.String.annotate({
    description: "Url endpoint to invoke.",
  }).check(resourcePattern_3),
  HttpMethod: Schema.Literals([
    "GET",
    "HEAD",
    "POST",
    "OPTIONS",
    "PUT",
    "DELETE",
    "PATCH",
  ]),
});

export type AWSApiDestinationProps = typeof AWSApiDestinationPropsSchema.Type;

export const AWSApiDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "events",
    resource: "apidestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSApiDestinationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApiDestinationResourceSchema,
);

export type AWSApiDestinationOutputs =
  typeof AWSApiDestinationOutputsSchema.Type;

export const AWSApiDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the api destination.",
    }).check(resourcePattern_4),
  ),
  ArnForPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the api destination to be used in IAM policies.",
    }).check(resourcePattern_5),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the apiDestination.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSApiDestinationRequest =
  typeof AWSApiDestinationRequestSchema.Type;

export const AWSApiDestinationRequestSchema = ResourceInputProperties;

/**
 * The AWSApiDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("apidestination"),
});

/**
 * The AWSApiDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiDestinationResource<
  Props = AWSApiDestinationProps,
> extends ResourceDeclaration<
  typeof AWSApiDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ArnForPolicy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArnForPolicy() {
    return this.readOutput(
      "ArnForPolicy",
      Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.ArnForPolicy),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApiDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApiDestinationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApiDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApiDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiDestinationResource(fields);
}

/**
 * The AWSApiDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiDestination = Effect.fn("AWSApiDestination")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApiDestinationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApiDestinationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApiDestinationResourceTypeSchema,
      {
        propsSchema: AWSApiDestinationPropsSchema,
        requestSchema: AWSApiDestinationRequestSchema,
        outputsSchema: AWSApiDestinationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApiDestinationResource =
      createAWSApiDestinationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
