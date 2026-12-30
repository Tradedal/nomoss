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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AmazonSideAsn: Schema.Number.annotate({
    description: "The Amazon-side ASN of the Route Server.",
    format: "int64",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4294967294),
  ),
  PersistRoutes: Schema.optionalKey(
    Schema.Literals(["enable", "disable"]).annotate({
      description: "Whether to enable persistent routes",
    }),
  ),
  PersistRoutesDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The duration of persistent routes in minutes",
      format: "int64",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(5),
    ),
  ),
  SnsNotificationsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to enable SNS notifications",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSRouteServerProps = typeof AWSRouteServerPropsSchema.Type;

export const AWSRouteServerResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ec2",
    resource: "routeserver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AmazonSideAsn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSRouteServerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteServerResourceSchema,
);

export type AWSRouteServerOutputs = typeof AWSRouteServerOutputsSchema.Type;

export const AWSRouteServerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Route Server.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the Route Server." }),
  ),
});

export type AWSRouteServerRequest = typeof AWSRouteServerRequestSchema.Type;

export const AWSRouteServerRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteServerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteServerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("routeserver"),
});

/**
 * The AWSRouteServerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteServerResource<
  Props = AWSRouteServerProps,
> extends ResourceDeclaration<
  typeof AWSRouteServerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteServerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouteServerOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteServerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouteServerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteServerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteServerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteServerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteServerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteServerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteServerResource(fields);
}

/**
 * The AWSRouteServer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteServer = Effect.fn("AWSRouteServer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteServerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRouteServerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRouteServerResourceTypeSchema,
    {
      propsSchema: AWSRouteServerPropsSchema,
      requestSchema: AWSRouteServerRequestSchema,
      outputsSchema: AWSRouteServerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRouteServerResource = createAWSRouteServerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
