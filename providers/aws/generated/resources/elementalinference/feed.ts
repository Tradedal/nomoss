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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\-\\.',@:;]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9-_]{0,126}[a-zA-Z0-9])?$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{19}$", "u"),
);

const CroppingConfig = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "CroppingConfig",
});

const ClippingConfig = Schema.Struct({
  CallbackMetadata: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_1),
  ),
}).annotate({ identifier: "ClippingConfig" });

const TranscriptionLanguage = Schema.Literals([
  "eng",
  "eng-au",
  "eng-gb",
  "eng-us",
  "fra",
  "ita",
  "deu",
  "spa",
  "por",
]).annotate({ identifier: "TranscriptionLanguage" });

const AspectRatio = Schema.Struct({
  Width: Schema.Int,
  Height: Schema.Int,
}).annotate({ identifier: "AspectRatio" });

const ProfanityFilterMode = Schema.Literals([
  "DISABLED",
  "CENSOR",
  "DROP",
]).annotate({ identifier: "ProfanityFilterMode" });

const SubtitlingConfig = Schema.Struct({
  Language: TranscriptionLanguage,
  AspectRatio: Schema.optionalKey(AspectRatio),
  Dictionary: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(19),
      resourcePattern_2,
    ),
  ),
  ProfanityFilter: Schema.optionalKey(ProfanityFilterMode),
}).annotate({ identifier: "SubtitlingConfig" });

const OutputConfig = Schema.Union(
  [
    Schema.Struct({ Cropping: CroppingConfig }).annotate({ title: "Cropping" }),
    Schema.Struct({ Clipping: ClippingConfig }).annotate({ title: "Clipping" }),
    Schema.Struct({ Subtitling: SubtitlingConfig }).annotate({
      title: "Subtitling",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OutputConfig" });

const OutputStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "OutputStatus",
});

const GetOutput = Schema.Struct({
  Name: Schema.String.check(resourcePattern_3),
  OutputConfig: OutputConfig,
  Status: OutputStatus,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_1),
  ),
}).annotate({ identifier: "GetOutput" });

const ResourceInputItems = Schema.Array(GetOutput);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSFeedProps = typeof AWSFeedPropsSchema.Type;

export const AWSFeedResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elementalinference",
  resource: "feed",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFeedPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.check(resourcePattern_3),
    Outputs: ResourceInputItems,
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSFeedResourceSchema,
);

export type AWSFeedOutputs = typeof AWSFeedOutputsSchema.Type;

export const AWSFeedOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  DataEndpoints: Schema.optionalKey(Schema.Array(Schema.String)),
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
});

export type AWSFeedRequest = typeof AWSFeedRequestSchema.Type;

export const AWSFeedRequestSchema = Schema.Struct({
  Name: Schema.String.check(resourcePattern_3),
  Outputs: ResourceInputItems,
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSFeedResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFeedResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elementalinference"),
  resource: Schema.tag("feed"),
});

/**
 * The AWSFeedResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFeedResource<Props = AWSFeedProps> extends ResourceDeclaration<
  typeof AWSFeedResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFeedOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DataEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataEndpoints() {
    return this.readOutput(
      "DataEndpoints",
      Schema.requiredKey(AWSFeedOutputsSchema.fields.DataEndpoints),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFeedOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFeedOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFeedOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFeedDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFeedDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFeedResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFeedResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFeedResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFeedResource(fields);
}

/**
 * The AWSFeed function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFeed = Effect.fn("AWSFeed")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFeedProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFeedPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFeedResourceTypeSchema, {
    propsSchema: AWSFeedPropsSchema,
    requestSchema: AWSFeedRequestSchema,
    outputsSchema: AWSFeedOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFeedResource = createAWSFeedDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
