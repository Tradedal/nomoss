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
  new globalThis.RegExp("[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z-]*", "u"),
);

const IndexId = Schema.String.annotate({
  description: "Unique ID of Index",
}).check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "IndexId",
  }),
);

const FaqName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "FaqName",
  }),
);

const Description = Schema.String.annotate({
  description: "Description of the FAQ",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const FileFormat = Schema.Literals(["CSV", "CSV_WITH_HEADER", "JSON"]).annotate(
  { description: "Format of the input file", identifier: "FileFormat" },
);

const S3BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp [a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]",
    identifier: "S3BucketName",
  }),
);

const S3ObjectKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "S3ObjectKey",
  }),
);

const S3Path = Schema.Struct({
  Bucket: S3BucketName,
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path" });

const RoleArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1284),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    identifier: "RoleArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Kendra resources",
  identifier: "Tag",
});

const TagList = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "TagList",
    }),
  );

const LanguageCode = Schema.String.annotate({
  description: "The code for a language.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(10),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp [a-zA-Z-]*",
    identifier: "LanguageCode",
  }),
);

const ResourceInputProperties = Schema.Struct({
  IndexId: IndexId,
  Name: FaqName,
  Description: Schema.optionalKey(Description),
  FileFormat: Schema.optionalKey(FileFormat),
  S3Path: S3Path,
  RoleArn: RoleArn,
  Tags: Schema.optionalKey(TagList),
  LanguageCode: Schema.optionalKey(LanguageCode),
});

const Id = Schema.String.annotate({
  description: "Unique ID of the FAQ",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "Id",
  }),
);

export type AWSFaqProps = typeof AWSFaqPropsSchema.Type;

export const AWSFaqResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kendra",
  resource: "faq",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["IndexId"],
      ["Name"],
      ["S3Path"],
      ["RoleArn"],
      ["Description"],
      ["FileFormat"],
    ],
  },
  primaryIdentifier: ["/properties/Id", "/properties/IndexId"],
});

export const AWSFaqPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFaqResourceSchema,
);

export type AWSFaqOutputs = typeof AWSFaqOutputsSchema.Type;

export const AWSFaqOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1000))),
  IndexId: IndexId,
});

export type AWSFaqRequest = typeof AWSFaqRequestSchema.Type;

export const AWSFaqRequestSchema = ResourceInputProperties;

/**
 * The AWSFaqResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFaqResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kendra"),
  resource: Schema.tag("faq"),
});

/**
 * The AWSFaqResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFaqResource<Props = AWSFaqProps> extends ResourceDeclaration<
  typeof AWSFaqResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFaqOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFaqOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IndexId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexId() {
    return this.readOutput("IndexId", AWSFaqOutputsSchema.fields.IndexId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFaqOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFaqOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFaqDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFaqDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFaqResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFaqResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFaqResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFaqResource(fields);
}

/**
 * The AWSFaq function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFaq = Effect.fn("AWSFaq")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFaqProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFaqPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFaqResourceTypeSchema, {
    propsSchema: AWSFaqPropsSchema,
    requestSchema: AWSFaqRequestSchema,
    outputsSchema: AWSFaqOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFaqResource = createAWSFaqDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
