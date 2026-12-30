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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:cloudfront::[0-9]{12}:trust-store\\/[A-Za-z0-9_]+$",
    "u",
  ),
);

const CaCertificatesBundleS3Location = Schema.Struct({
  Bucket: Schema.String.annotate({ description: "The S3 bucket." }),
  Key: Schema.String.annotate({ description: "The location's key." }),
  Region: Schema.String.annotate({ description: "The location's Region." }),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The location's version." }),
  ),
}).annotate({
  description: "The CA certificates bundle location in Amazon S3.",
  identifier: "CaCertificatesBundleS3Location",
});

const CaCertificatesBundleSource = Schema.Struct({
  CaCertificatesBundleS3Location: CaCertificatesBundleS3Location,
}).annotate({
  description: "A CA certificates bundle source.",
  identifier: "CaCertificatesBundleSource",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The trust store's name." }),
  CaCertificatesBundleSource: Schema.optionalKey(CaCertificatesBundleSource),
  UseClientCertificateOCSPEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean. When true, performs real-time certificate revocation checks by querying the OCSP endpoint specified within the client certificate.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A complex type that contains zero or more ``Tag`` elements.",
    }),
  ),
});

export type AWSTrustStoreProps = typeof AWSTrustStorePropsSchema.Type;

export const AWSTrustStoreResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudfront",
  resource: "truststore",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSTrustStorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustStoreResourceSchema,
);

export type AWSTrustStoreOutputs = typeof AWSTrustStoreOutputsSchema.Type;

export const AWSTrustStoreOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_2),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "ACTIVE", "FAILED"]).annotate({
      description: "",
    }),
  ),
  ETag: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  NumberOfCaCertificates: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
});

export type AWSTrustStoreRequest = typeof AWSTrustStoreRequestSchema.Type;

export const AWSTrustStoreRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("truststore"),
});

/**
 * The AWSTrustStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustStoreResource<
  Props = AWSTrustStoreProps,
> extends ResourceDeclaration<
  typeof AWSTrustStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The ETag getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ETag() {
    return this.readOutput(
      "ETag",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.ETag),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The NumberOfCaCertificates getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NumberOfCaCertificates() {
    return this.readOutput(
      "NumberOfCaCertificates",
      Schema.requiredKey(
        AWSTrustStoreOutputsSchema.fields.NumberOfCaCertificates,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrustStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrustStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustStoreResource(fields);
}

/**
 * The AWSTrustStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustStore = Effect.fn("AWSTrustStore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrustStoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrustStorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrustStoreResourceTypeSchema,
    {
      propsSchema: AWSTrustStorePropsSchema,
      requestSchema: AWSTrustStoreRequestSchema,
      outputsSchema: AWSTrustStoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrustStoreResource = createAWSTrustStoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
