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
  new globalThis.RegExp("[a-fA-F0-9]{64}", "u"),
);

const SidewalkAccountInfo = Schema.Struct({
  AppServerPrivateKey: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
    resourcePattern_1,
  ),
}).annotate({ identifier: "SidewalkAccountInfo" });

const SidewalkAccountInfoWithFingerprint = Schema.Struct({
  AmazonId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  Fingerprint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SidewalkAccountInfoWithFingerprint" });

const SidewalkUpdateAccount = Schema.Struct({
  AppServerPrivateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "SidewalkUpdateAccount" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Sidewalk: Schema.optionalKey(SidewalkAccountInfo),
  PartnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The partner account ID to disassociate from the AWS account",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  PartnerType: Schema.optionalKey(
    Schema.Literal("Sidewalk").annotate({ description: "The partner type" }),
  ),
  SidewalkResponse: Schema.optionalKey(SidewalkAccountInfoWithFingerprint),
  AccountLinked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the partner account is linked to the AWS account.",
    }),
  ),
  SidewalkUpdate: Schema.optionalKey(SidewalkUpdateAccount),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the destination.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSPartnerAccountProps = typeof AWSPartnerAccountPropsSchema.Type;

export const AWSPartnerAccountResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "partneraccount",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PartnerAccountId"]],
    },
    primaryIdentifier: ["/properties/PartnerAccountId"],
  });

export const AWSPartnerAccountPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPartnerAccountResourceSchema,
);

export type AWSPartnerAccountOutputs =
  typeof AWSPartnerAccountOutputsSchema.Type;

export const AWSPartnerAccountOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "PartnerAccount arn. Returned after successful create.",
    }),
  ),
  Fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fingerprint of the Sidewalk application server private key.",
    }),
  ),
  PartnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The partner account ID to disassociate from the AWS account",
    }).check(Schema.isMaxCodePoints(256)),
  ),
});

export type AWSPartnerAccountRequest =
  typeof AWSPartnerAccountRequestSchema.Type;

export const AWSPartnerAccountRequestSchema = ResourceInputProperties;

/**
 * The AWSPartnerAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPartnerAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("partneraccount"),
});

/**
 * The AWSPartnerAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPartnerAccountResource<
  Props = AWSPartnerAccountProps,
> extends ResourceDeclaration<
  typeof AWSPartnerAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPartnerAccountOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Fingerprint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Fingerprint() {
    return this.readOutput(
      "Fingerprint",
      Schema.requiredKey(AWSPartnerAccountOutputsSchema.fields.Fingerprint),
    );
  }
  /**
   * The PartnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PartnerAccountId() {
    return this.readOutput(
      "PartnerAccountId",
      Schema.requiredKey(
        AWSPartnerAccountOutputsSchema.fields.PartnerAccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPartnerAccountOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPartnerAccountOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPartnerAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPartnerAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPartnerAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPartnerAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPartnerAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPartnerAccountResource(fields);
}

/**
 * The AWSPartnerAccount function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPartnerAccount = Effect.fn("AWSPartnerAccount")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPartnerAccountProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPartnerAccountPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPartnerAccountResourceTypeSchema,
      {
        propsSchema: AWSPartnerAccountPropsSchema,
        requestSchema: AWSPartnerAccountRequestSchema,
        outputsSchema: AWSPartnerAccountOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPartnerAccountResource =
      createAWSPartnerAccountDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
