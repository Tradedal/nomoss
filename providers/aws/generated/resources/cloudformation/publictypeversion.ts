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
  new globalThis.RegExp(
    "arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[0-9a-zA-Z-]{1,40}", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Number (ARN) of the extension.",
    }).check(resourcePattern_1),
  ),
  PublicVersionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version number of a public third-party extension",
    }).check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(64)),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
    }).check(resourcePattern_2),
  ),
  LogDeliveryBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A url to the S3 bucket where logs for the testType run will be available",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["RESOURCE", "MODULE", "HOOK"]).annotate({
      description: "The kind of extension",
    }),
  ),
});

export type AWSPublicTypeVersionProps =
  typeof AWSPublicTypeVersionPropsSchema.Type;

export const AWSPublicTypeVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "publictypeversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["LogDeliveryBucket"],
        ["PublicVersionNumber"],
        ["TypeName"],
        ["Type"],
        ["Arn"],
      ],
    },
    primaryIdentifier: ["/properties/PublicTypeArn"],
  });

export const AWSPublicTypeVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublicTypeVersionResourceSchema,
);

export type AWSPublicTypeVersionOutputs =
  typeof AWSPublicTypeVersionOutputsSchema.Type;

export const AWSPublicTypeVersionOutputsSchema = Schema.Struct({
  PublicTypeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Number (ARN) assigned to the public extension upon publication",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  ),
  TypeVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Number (ARN) of the extension with the versionId.",
    }).check(resourcePattern_1),
  ),
  PublisherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reserved publisher id for this type, or the publisher id assigned by CloudFormation for publishing in this region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40),
      resourcePattern_4,
    ),
  ),
});

export type AWSPublicTypeVersionRequest =
  typeof AWSPublicTypeVersionRequestSchema.Type;

export const AWSPublicTypeVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSPublicTypeVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublicTypeVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("publictypeversion"),
});

/**
 * The AWSPublicTypeVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublicTypeVersionResource<
  Props = AWSPublicTypeVersionProps,
> extends ResourceDeclaration<
  typeof AWSPublicTypeVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The PublicTypeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicTypeArn() {
    return this.readOutput(
      "PublicTypeArn",
      Schema.requiredKey(
        AWSPublicTypeVersionOutputsSchema.fields.PublicTypeArn,
      ),
    );
  }
  /**
   * The TypeVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TypeVersionArn() {
    return this.readOutput(
      "TypeVersionArn",
      Schema.requiredKey(
        AWSPublicTypeVersionOutputsSchema.fields.TypeVersionArn,
      ),
    );
  }
  /**
   * The PublisherId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublisherId() {
    return this.readOutput(
      "PublisherId",
      Schema.requiredKey(AWSPublicTypeVersionOutputsSchema.fields.PublisherId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPublicTypeVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPublicTypeVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPublicTypeVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublicTypeVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublicTypeVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublicTypeVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublicTypeVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublicTypeVersionResource(fields);
}

/**
 * The AWSPublicTypeVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublicTypeVersion = Effect.fn("AWSPublicTypeVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPublicTypeVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPublicTypeVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPublicTypeVersionResourceTypeSchema,
      {
        propsSchema: AWSPublicTypeVersionPropsSchema,
        requestSchema: AWSPublicTypeVersionRequestSchema,
        outputsSchema: AWSPublicTypeVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPublicTypeVersionResource =
      createAWSPublicTypeVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
