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
    "s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[ ~!@#$%^*\\-_+=|\\\\:;\\t>?/]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?",
    "u",
  ),
);

const S3Uri = Schema.String.check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?",
    identifier: "S3Uri",
  }),
);

const AugmentedManifestsListItem = Schema.Struct({
  AttributeNames: Schema.Array(Schema.String.check(resourcePattern_2)).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(63),
    Schema.isUnique(),
  ),
  S3Uri: S3Uri,
  Split: Schema.optionalKey(Schema.Literals(["TRAIN", "TEST"])),
}).annotate({ identifier: "AugmentedManifestsListItem" });

const DocumentClassifierDocuments = Schema.Struct({
  S3Uri: S3Uri,
  TestS3Uri: Schema.optionalKey(S3Uri),
}).annotate({ identifier: "DocumentClassifierDocuments" });

const DocumentReaderConfig = Schema.Struct({
  DocumentReadAction: Schema.Literals([
    "TEXTRACT_DETECT_DOCUMENT_TEXT",
    "TEXTRACT_ANALYZE_DOCUMENT",
  ]),
  DocumentReadMode: Schema.optionalKey(
    Schema.Literals(["SERVICE_DEFAULT", "FORCE_DOCUMENT_READ_ACTION"]),
  ),
  FeatureTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["TABLES", "FORMS"])).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2),
      Schema.isUnique(),
    ),
  ),
}).annotate({ identifier: "DocumentReaderConfig" });

const DocumentClassifierInputDataConfig = Schema.Struct({
  AugmentedManifests: Schema.optionalKey(
    Schema.Array(AugmentedManifestsListItem).check(Schema.isUnique()),
  ),
  DataFormat: Schema.optionalKey(
    Schema.Literals(["COMPREHEND_CSV", "AUGMENTED_MANIFEST"]),
  ),
  LabelDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_3,
    ),
  ),
  DocumentType: Schema.optionalKey(
    Schema.Literals(["PLAIN_TEXT_DOCUMENT", "SEMI_STRUCTURED_DOCUMENT"]),
  ),
  Documents: Schema.optionalKey(DocumentClassifierDocuments),
  DocumentReaderConfig: Schema.optionalKey(DocumentReaderConfig),
  S3Uri: Schema.optionalKey(S3Uri),
  TestS3Uri: Schema.optionalKey(S3Uri),
}).annotate({ identifier: "DocumentClassifierInputDataConfig" });

const KmsKeyId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKeyId",
  }),
);

const DocumentClassifierOutputDataConfig = Schema.Struct({
  KmsKeyId: Schema.optionalKey(KmsKeyId),
  S3Uri: Schema.optionalKey(S3Uri),
}).annotate({ identifier: "DocumentClassifierOutputDataConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_4,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
  Subnets: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_4,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
}).annotate({ identifier: "VpcConfig" });

const ResourceInputProperties = Schema.Struct({
  DataAccessRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  InputDataConfig: DocumentClassifierInputDataConfig,
  OutputDataConfig: Schema.optionalKey(DocumentClassifierOutputDataConfig),
  LanguageCode: Schema.Literals(["en", "es", "fr", "it", "de", "pt"]),
  ModelKmsKeyId: Schema.optionalKey(KmsKeyId),
  ModelPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20000),
      resourcePattern_6,
    ),
  ),
  DocumentClassifierName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_7,
  ),
  Mode: Schema.optionalKey(Schema.Literals(["MULTI_CLASS", "MULTI_LABEL"])),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_7,
    ),
  ),
  VolumeKmsKeyId: Schema.optionalKey(KmsKeyId),
  VpcConfig: Schema.optionalKey(VpcConfig),
});

export type AWSDocumentClassifierProps =
  typeof AWSDocumentClassifierPropsSchema.Type;

export const AWSDocumentClassifierResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "comprehend",
    resource: "documentclassifier",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DataAccessRoleArn"],
        ["InputDataConfig"],
        ["OutputDataConfig"],
        ["LanguageCode"],
        ["ModelKmsKeyId"],
        ["DocumentClassifierName"],
        ["VersionName"],
        ["Mode"],
        ["VolumeKmsKeyId"],
        ["VpcConfig"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSDocumentClassifierPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDocumentClassifierResourceSchema,
);

export type AWSDocumentClassifierOutputs =
  typeof AWSDocumentClassifierOutputsSchema.Type;

export const AWSDocumentClassifierOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_8,
    ),
  ),
});

export type AWSDocumentClassifierRequest =
  typeof AWSDocumentClassifierRequestSchema.Type;

export const AWSDocumentClassifierRequestSchema = ResourceInputProperties;

/**
 * The AWSDocumentClassifierResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDocumentClassifierResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("comprehend"),
  resource: Schema.tag("documentclassifier"),
});

/**
 * The AWSDocumentClassifierResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDocumentClassifierResource<
  Props = AWSDocumentClassifierProps,
> extends ResourceDeclaration<
  typeof AWSDocumentClassifierResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDocumentClassifierOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDocumentClassifierOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDocumentClassifierOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDocumentClassifierDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDocumentClassifierDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDocumentClassifierResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDocumentClassifierResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDocumentClassifierResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDocumentClassifierResource(fields);
}

/**
 * The AWSDocumentClassifier function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDocumentClassifier = Effect.fn("AWSDocumentClassifier")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDocumentClassifierProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDocumentClassifierPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDocumentClassifierResourceTypeSchema,
      {
        propsSchema: AWSDocumentClassifierPropsSchema,
        requestSchema: AWSDocumentClassifierRequestSchema,
        outputsSchema: AWSDocumentClassifierOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDocumentClassifierResource =
      createAWSDocumentClassifierDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
