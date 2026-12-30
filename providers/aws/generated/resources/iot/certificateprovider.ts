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
  new globalThis.RegExp("[\\w=,@-]+", "u"),
);

const CertificateProviderOperation = Schema.Literal(
  "CreateCertificateFromCsr",
).annotate({ identifier: "CertificateProviderOperation" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CertificateProviderName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  LambdaFunctionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
  ),
  AccountDefaultForOperations: Schema.Array(CertificateProviderOperation).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique(),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSCertificateProviderProps =
  typeof AWSCertificateProviderPropsSchema.Type;

export const AWSCertificateProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "certificateprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["CertificateProviderName"]],
    },
    primaryIdentifier: ["/properties/CertificateProviderName"],
  });

export const AWSCertificateProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCertificateProviderResourceSchema,
);

export type AWSCertificateProviderOutputs =
  typeof AWSCertificateProviderOutputsSchema.Type;

export const AWSCertificateProviderOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CertificateProviderName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSCertificateProviderRequest =
  typeof AWSCertificateProviderRequestSchema.Type;

export const AWSCertificateProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSCertificateProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("certificateprovider"),
});

/**
 * The AWSCertificateProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateProviderResource<
  Props = AWSCertificateProviderProps,
> extends ResourceDeclaration<
  typeof AWSCertificateProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCertificateProviderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CertificateProviderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateProviderName() {
    return this.readOutput(
      "CertificateProviderName",
      Schema.requiredKey(
        AWSCertificateProviderOutputsSchema.fields.CertificateProviderName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSCertificateProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCertificateProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateProviderResource(fields);
}

/**
 * The AWSCertificateProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificateProvider = Effect.fn("AWSCertificateProvider")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCertificateProviderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCertificateProviderPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCertificateProviderResourceTypeSchema,
      {
        propsSchema: AWSCertificateProviderPropsSchema,
        requestSchema: AWSCertificateProviderRequestSchema,
        outputsSchema: AWSCertificateProviderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCertificateProviderResource =
      createAWSCertificateProviderDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
