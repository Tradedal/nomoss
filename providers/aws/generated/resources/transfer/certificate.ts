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
  new globalThis.RegExp("^[\\t\\n\\r\\u0020-\\u00FF]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^cert-([0-9a-f]{17})$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-fA-F{}:?]*$", "u"),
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
  Usage: Schema.Literals(["SIGNING", "ENCRYPTION", "TLS"]).annotate({
    description: "Specifies the usage type for the certificate.",
  }),
  Certificate: Schema.String.annotate({
    description: "Specifies the certificate body to be imported.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16384),
    resourcePattern_1,
  ),
  CertificateChain: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the certificate chain to be imported.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2097152),
      resourcePattern_1,
    ),
  ),
  PrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the private key for the certificate.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16384),
      resourcePattern_1,
    ),
  ),
  ActiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the active date for the certificate.",
    }),
  ),
  InactiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the inactive date for the certificate.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A textual description for the certificate.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to group and search for certificates. Tags are metadata attached to certificates for any purpose.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSCertificateProps = typeof AWSCertificatePropsSchema.Type;

export const AWSCertificateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "transfer",
    resource: "certificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Certificate"], ["CertificateChain"], ["PrivateKey"]],
    },
    primaryIdentifier: ["/properties/CertificateId"],
  },
);

export const AWSCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCertificateResourceSchema,
);

export type AWSCertificateOutputs = typeof AWSCertificateOutputsSchema.Type;

export const AWSCertificateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the agreement.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_3,
    ),
  ),
  CertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the certificate.",
    }).check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(22),
      resourcePattern_4,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "PENDING", "INACTIVE"]).annotate({
      description: "A status description for the certificate.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["CERTIFICATE", "CERTIFICATE_WITH_PRIVATE_KEY"]).annotate({
      description:
        "Describing the type of certificate. With or without a private key.",
    }),
  ),
  Serial: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies Certificate's serial.",
    }).check(Schema.isMaxCodePoints(48), resourcePattern_5),
  ),
  NotAfterDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the not after date for the certificate.",
    }),
  ),
  NotBeforeDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the not before date for the certificate.",
    }),
  ),
});

export type AWSCertificateRequest = typeof AWSCertificateRequestSchema.Type;

export const AWSCertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("certificate"),
});

/**
 * The AWSCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateResource<
  Props = AWSCertificateProps,
> extends ResourceDeclaration<
  typeof AWSCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CertificateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateId() {
    return this.readOutput(
      "CertificateId",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.CertificateId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Type),
    );
  }
  /**
   * The Serial getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Serial() {
    return this.readOutput(
      "Serial",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Serial),
    );
  }
  /**
   * The NotAfterDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NotAfterDate() {
    return this.readOutput(
      "NotAfterDate",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.NotAfterDate),
    );
  }
  /**
   * The NotBeforeDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NotBeforeDate() {
    return this.readOutput(
      "NotBeforeDate",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.NotBeforeDate),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateResource(fields);
}

/**
 * The AWSCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCertificatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCertificateResourceTypeSchema,
    {
      propsSchema: AWSCertificatePropsSchema,
      requestSchema: AWSCertificateRequestSchema,
      outputsSchema: AWSCertificateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCertificateResource = createAWSCertificateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
