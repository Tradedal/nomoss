// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSApiDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("apidestination"),
});

/**
 * The AWSApiDestinationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSApiDestinationResource<
  Props = AWSApiDestinationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "apidestination";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "events",
        resource: "apidestination",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSApiDestinationOutputs>["Arn"] {
    const value: Required<AWSApiDestinationOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The ArnForPolicy getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ArnForPolicy(): Required<AWSApiDestinationOutputs>["ArnForPolicy"] {
    const value: Required<AWSApiDestinationOutputs>["ArnForPolicy"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ArnForPolicy",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.ArnForPolicy),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSApiDestinationOutputs>["Name"] {
    const value: Required<AWSApiDestinationOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSApiDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiDestinationOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSApiDestinationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSApiDestinationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiDestinationResource<Props> {
  const resource: AWSApiDestinationResource<Props> =
    new AWSApiDestinationResource<Props>(key, props, binding);
  return resource;
}

export const AWSApiDestination = Effect.fn("AWSApiDestination")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSApiDestinationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSApiDestinationPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSApiDestinationResourceTypeSchema, {
      propsSchema: AWSApiDestinationPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSApiDestinationRequestSchema,
      outputsSchema: AWSApiDestinationOutputsSchema,
      props,
    });
    const resource: AWSApiDestinationResource =
      createAWSApiDestinationDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
