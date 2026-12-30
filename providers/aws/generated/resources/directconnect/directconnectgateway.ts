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
  new globalThis.RegExp("^[\\w \\-_,\\/]{1,100}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:directconnect::[0-9]{12}:dx-gateway\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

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
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags associated with the Direct Connect gateway.",
      })
      .check(Schema.isUnique()),
  ),
  DirectConnectGatewayName: Schema.String.annotate({
    description: "The name of the Direct Connect gateway.",
  }).check(resourcePattern_1),
  AmazonSideAsn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The autonomous system number (ASN) for the Amazon side of the connection.",
    }).check(resourcePattern_2),
  ),
});

export type AWSDirectConnectGatewayProps =
  typeof AWSDirectConnectGatewayPropsSchema.Type;

export const AWSDirectConnectGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "directconnect",
    resource: "directconnectgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AmazonSideAsn"]],
    },
    primaryIdentifier: ["/properties/DirectConnectGatewayArn"],
  });

export const AWSDirectConnectGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDirectConnectGatewayResourceSchema,
);

export type AWSDirectConnectGatewayOutputs =
  typeof AWSDirectConnectGatewayOutputsSchema.Type;

export const AWSDirectConnectGatewayOutputsSchema = Schema.Struct({
  DirectConnectGatewayArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Direct Connect gateway.",
    }).check(resourcePattern_3),
  ),
  DirectConnectGatewayId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Direct Connect gateway.",
    }).check(resourcePattern_4),
  ),
});

export type AWSDirectConnectGatewayRequest =
  typeof AWSDirectConnectGatewayRequestSchema.Type;

export const AWSDirectConnectGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSDirectConnectGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDirectConnectGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directconnect"),
  resource: Schema.tag("directconnectgateway"),
});

/**
 * The AWSDirectConnectGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDirectConnectGatewayResource<
  Props = AWSDirectConnectGatewayProps,
> extends ResourceDeclaration<
  typeof AWSDirectConnectGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The DirectConnectGatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectConnectGatewayArn() {
    return this.readOutput(
      "DirectConnectGatewayArn",
      Schema.requiredKey(
        AWSDirectConnectGatewayOutputsSchema.fields.DirectConnectGatewayArn,
      ),
    );
  }
  /**
   * The DirectConnectGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectConnectGatewayId() {
    return this.readOutput(
      "DirectConnectGatewayId",
      Schema.requiredKey(
        AWSDirectConnectGatewayOutputsSchema.fields.DirectConnectGatewayId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDirectConnectGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDirectConnectGatewayOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDirectConnectGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDirectConnectGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDirectConnectGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDirectConnectGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDirectConnectGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDirectConnectGatewayResource(fields);
}

/**
 * The AWSDirectConnectGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDirectConnectGateway = Effect.fn("AWSDirectConnectGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDirectConnectGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDirectConnectGatewayPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDirectConnectGatewayResourceTypeSchema,
      {
        propsSchema: AWSDirectConnectGatewayPropsSchema,
        requestSchema: AWSDirectConnectGatewayRequestSchema,
        outputsSchema: AWSDirectConnectGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDirectConnectGatewayResource =
      createAWSDirectConnectGatewayDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
