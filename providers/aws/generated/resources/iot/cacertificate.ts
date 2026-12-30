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
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u"),
);

const RegistrationConfig = Schema.Struct({
  TemplateBody: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(10240), resourcePattern_1),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  TemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "RegistrationConfig" });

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
  CACertificatePem: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(65536),
    resourcePattern_1,
  ),
  VerificationCertificatePem: Schema.optionalKey(
    Schema.String.annotate({
      description: "The private key verification certificate.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(65536),
      resourcePattern_1,
    ),
  ),
  Status: Schema.Literals(["ACTIVE", "INACTIVE"]),
  CertificateMode: Schema.optionalKey(Schema.Literals(["DEFAULT", "SNI_ONLY"])),
  AutoRegistrationStatus: Schema.optionalKey(
    Schema.Literals(["ENABLE", "DISABLE"]),
  ),
  RemoveAutoRegistration: Schema.optionalKey(Schema.Boolean),
  RegistrationConfig: Schema.optionalKey(RegistrationConfig),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCACertificateProps = typeof AWSCACertificatePropsSchema.Type;

export const AWSCACertificateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "cacertificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["VerificationCertificatePem"],
        ["CertificateMode"],
        ["CACertificatePem"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCACertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCACertificateResourceSchema,
);

export type AWSCACertificateOutputs = typeof AWSCACertificateOutputsSchema.Type;

export const AWSCACertificateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCACertificateRequest = typeof AWSCACertificateRequestSchema.Type;

export const AWSCACertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSCACertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCACertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("cacertificate"),
});

/**
 * The AWSCACertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCACertificateResource<
  Props = AWSCACertificateProps,
> extends ResourceDeclaration<
  typeof AWSCACertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCACertificateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCACertificateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCACertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCACertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCACertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCACertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCACertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCACertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCACertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCACertificateResource(fields);
}

/**
 * The AWSCACertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCACertificate = Effect.fn("AWSCACertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCACertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCACertificatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCACertificateResourceTypeSchema,
      {
        propsSchema: AWSCACertificatePropsSchema,
        requestSchema: AWSCACertificateRequestSchema,
        outputsSchema: AWSCACertificateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCACertificateResource =
      createAWSCACertificateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
