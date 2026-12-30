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
    "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    "u",
  ),
);

const EncryptionConfig = Schema.Struct({
  SseAlgorithm: Schema.Literals(["AES256", "aws:kms"]).annotate({
    description:
      "The server-side encryption algorithm used to encrypt the S3 Table(s) data",
  }),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key used to encrypt the S3 Table Integration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Encryption configuration for the S3 Table Integration",
  identifier: "EncryptionConfig",
});

const LogSource = Schema.Struct({
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the CloudWatch Logs data source association",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the CloudWatch Logs data source",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Type: Schema.String.annotate({
    description: "The type of the CloudWatch Logs data source",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "CloudWatch Logs data source to associate with the S3 Table Integration",
  identifier: "LogSource",
});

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
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Encryption: EncryptionConfig,
  RoleArn: Schema.String.annotate({
    description: "The ARN of the role used to access the S3 Table Integration",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1011),
    resourcePattern_1,
  ),
  LogSources: Schema.optionalKey(
    Schema.Array(LogSource)
      .annotate({
        description:
          "The CloudWatch Logs data sources to associate with the S3 Table Integration",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSS3TableIntegrationProps =
  typeof AWSS3TableIntegrationPropsSchema.Type;

export const AWSS3TableIntegrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "observabilityadmin",
    resource: "s3tableintegration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Encryption"], ["RoleArn"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSS3TableIntegrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSS3TableIntegrationResourceSchema,
);

export type AWSS3TableIntegrationOutputs =
  typeof AWSS3TableIntegrationOutputsSchema.Type;

export const AWSS3TableIntegrationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the S3 Table Integration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_1,
    ),
  ),
});

export type AWSS3TableIntegrationRequest =
  typeof AWSS3TableIntegrationRequestSchema.Type;

export const AWSS3TableIntegrationRequestSchema = ResourceInputProperties;

/**
 * The AWSS3TableIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSS3TableIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("observabilityadmin"),
  resource: Schema.tag("s3tableintegration"),
});

/**
 * The AWSS3TableIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSS3TableIntegrationResource<
  Props = AWSS3TableIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSS3TableIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSS3TableIntegrationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSS3TableIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSS3TableIntegrationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSS3TableIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSS3TableIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSS3TableIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSS3TableIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSS3TableIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSS3TableIntegrationResource(fields);
}

/**
 * The AWSS3TableIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSS3TableIntegration = Effect.fn("AWSS3TableIntegration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSS3TableIntegrationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSS3TableIntegrationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSS3TableIntegrationResourceTypeSchema,
      {
        propsSchema: AWSS3TableIntegrationPropsSchema,
        requestSchema: AWSS3TableIntegrationRequestSchema,
        outputsSchema: AWSS3TableIntegrationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSS3TableIntegrationResource =
      createAWSS3TableIntegrationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
