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
  new globalThis.RegExp("^.*[a-zA-Z0-9]+.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^v\\d+\\.\\d+(\\.\\d+)?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\w#+=/:,.@-]*", "u"),
);

const NonEmptyString = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*[a-zA-Z0-9]+.*$",
    identifier: "NonEmptyString",
  }),
);

const ParseCloudfront = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
}).annotate({ identifier: "ParseCloudfront" });

const ParseVPC = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
}).annotate({ identifier: "ParseVPC" });

const ParseWAF = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
}).annotate({ identifier: "ParseWAF" });

const NonEmptyAndMaxLengthString = Schema.String.check(
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*[a-zA-Z0-9]+.*$",
    identifier: "NonEmptyAndMaxLengthString",
  }),
);

const ParseRoute53 = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
}).annotate({ identifier: "ParseRoute53" });

const ParsePostgres = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
}).annotate({ identifier: "ParsePostgres" });

const EventSource = Schema.Literals([
  "CloudTrail",
  "Route53Resolver",
  "VPCFlow",
  "EKSAudit",
  "AWSWAF",
]).annotate({ identifier: "EventSource" });

const OcsfVersion = Schema.Literals(["V1.1", "V1.5"]).annotate({
  identifier: "OcsfVersion",
});

const MappingVersion = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^v\\d+\\.\\d+(\\.\\d+)?$",
    identifier: "MappingVersion",
  }),
);

const ParseToOCSF = Schema.Struct({
  Source: Schema.optionalKey(NonEmptyString),
  EventSource: EventSource,
  OcsfVersion: OcsfVersion,
  MappingVersion: Schema.optionalKey(MappingVersion),
}).annotate({ identifier: "ParseToOCSF" });

const CopyValueEntry = Schema.Struct({
  Source: NonEmptyString,
  Target: NonEmptyAndMaxLengthString,
  OverwriteIfExists: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CopyValueEntry" });

const Column = Schema.String.check(
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*[a-zA-Z0-9]+.*$",
    identifier: "Column",
  }),
);

const MatchPattern = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*[a-zA-Z0-9]+.*$",
    identifier: "MatchPattern",
  }),
);

const WithKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "WithKey",
  }),
);

const AddKeyEntry = Schema.Struct({
  Key: NonEmptyAndMaxLengthString,
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  OverwriteIfExists: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AddKeyEntry" });

const MoveKeyEntry = Schema.Struct({
  Source: NonEmptyString,
  Target: NonEmptyString,
  OverwriteIfExists: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MoveKeyEntry" });

const RenameKeyEntry = Schema.Struct({
  Key: NonEmptyString,
  RenameTo: NonEmptyString,
  OverwriteIfExists: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RenameKeyEntry" });

const SplitStringEntry = Schema.Struct({
  Source: NonEmptyString,
  Delimiter: Schema.String.check(Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "SplitStringEntry" });

const MaxLengthString = Schema.String.check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "MaxLengthString",
  }),
);

const SubstituteStringEntry = Schema.Struct({
  Source: NonEmptyString,
  From: MaxLengthString,
  To: MaxLengthString,
}).annotate({ identifier: "SubstituteStringEntry" });

const TypeConverterEntry = Schema.Struct({
  Key: NonEmptyString,
  Type: Schema.Literals(["boolean", "integer", "double", "string"]),
}).annotate({ identifier: "TypeConverterEntry" });

const Processor = Schema.Struct({
  ParseCloudfront: Schema.optionalKey(ParseCloudfront),
  ParseVPC: Schema.optionalKey(ParseVPC),
  ParseWAF: Schema.optionalKey(ParseWAF),
  ParseJSON: Schema.optionalKey(
    Schema.Struct({
      Source: Schema.optionalKey(Schema.String),
      Destination: Schema.optionalKey(NonEmptyAndMaxLengthString),
    }),
  ),
  ParseRoute53: Schema.optionalKey(ParseRoute53),
  ParsePostgres: Schema.optionalKey(ParsePostgres),
  ParseToOCSF: Schema.optionalKey(ParseToOCSF),
  ParseKeyValue: Schema.optionalKey(
    Schema.Struct({
      Source: Schema.optionalKey(NonEmptyString),
      Destination: Schema.optionalKey(NonEmptyString),
      FieldDelimiter: Schema.optionalKey(Schema.String),
      KeyValueDelimiter: Schema.optionalKey(Schema.String),
      KeyPrefix: Schema.optionalKey(NonEmptyString),
      NonMatchValue: Schema.optionalKey(NonEmptyString),
      OverwriteIfExists: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  CopyValue: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(CopyValueEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    }),
  ),
  Csv: Schema.optionalKey(
    Schema.Struct({
      QuoteCharacter: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(1)),
      ),
      Delimiter: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(2)),
      ),
      Source: Schema.optionalKey(Schema.String),
      Columns: Schema.optionalKey(
        Schema.Array(Column).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(100),
        ),
      ),
    }),
  ),
  DateTimeConverter: Schema.optionalKey(
    Schema.Struct({
      Source: NonEmptyString,
      Target: NonEmptyAndMaxLengthString,
      TargetFormat: Schema.optionalKey(Schema.String),
      MatchPatterns: Schema.Array(MatchPattern).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
        Schema.isUnique(),
      ),
      SourceTimezone: Schema.optionalKey(Schema.String),
      TargetTimezone: Schema.optionalKey(Schema.String),
      Locale: Schema.optionalKey(Schema.String),
    }),
  ),
  DeleteKeys: Schema.optionalKey(
    Schema.Struct({
      WithKeys: Schema.Array(WithKey).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
        Schema.isUnique(),
      ),
    }),
  ),
  Grok: Schema.optionalKey(
    Schema.Struct({
      Source: Schema.optionalKey(NonEmptyString),
      Match: Schema.String.check(Schema.isMaxCodePoints(512)),
    }),
  ),
  ListToMap: Schema.optionalKey(
    Schema.Struct({
      Source: NonEmptyString,
      Key: NonEmptyString,
      ValueKey: Schema.optionalKey(NonEmptyString),
      Target: Schema.optionalKey(NonEmptyAndMaxLengthString),
      Flatten: Schema.optionalKey(Schema.Boolean),
      FlattenedElement: Schema.optionalKey(Schema.Literals(["first", "last"])),
    }),
  ),
  AddKeys: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(AddKeyEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
        Schema.isUnique(),
      ),
    }),
  ),
  MoveKeys: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(MoveKeyEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    }),
  ),
  RenameKeys: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(RenameKeyEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    }),
  ),
  LowerCaseString: Schema.optionalKey(
    Schema.Struct({
      WithKeys: Schema.Array(WithKey).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
        Schema.isUnique(),
      ),
    }),
  ),
  SplitString: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(SplitStringEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
      ),
    }),
  ),
  SubstituteString: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(SubstituteStringEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
      ),
    }),
  ),
  TrimString: Schema.optionalKey(
    Schema.Struct({
      WithKeys: Schema.Array(WithKey).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
        Schema.isUnique(),
      ),
    }),
  ),
  UpperCaseString: Schema.optionalKey(
    Schema.Struct({
      WithKeys: Schema.Array(WithKey).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
        Schema.isUnique(),
      ),
    }),
  ),
  TypeConverter: Schema.optionalKey(
    Schema.Struct({
      Entries: Schema.Array(TypeConverterEntry).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    }),
  ),
})
  .annotate({ description: "Individual processor configuration" })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
      identifier: "Processor",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  LogGroupIdentifier: Schema.String.annotate({
    description:
      "Existing log group that you want to associate with this transformer.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  TransformerConfig: Schema.Array(Processor)
    .annotate({ description: "List of processors in a transformer" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
});

export type AWSTransformerProps = typeof AWSTransformerPropsSchema.Type;

export const AWSTransformerResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "logs",
    resource: "transformer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LogGroupIdentifier"]],
    },
    primaryIdentifier: ["/properties/LogGroupIdentifier"],
  },
);

export const AWSTransformerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransformerResourceSchema,
);

export type AWSTransformerOutputs = typeof AWSTransformerOutputsSchema.Type;

export const AWSTransformerOutputsSchema = Schema.Struct({
  LogGroupIdentifier: Schema.String.annotate({
    description:
      "Existing log group that you want to associate with this transformer.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
});

export type AWSTransformerRequest = typeof AWSTransformerRequestSchema.Type;

export const AWSTransformerRequestSchema = ResourceInputProperties;

/**
 * The AWSTransformerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransformerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("transformer"),
});

/**
 * The AWSTransformerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransformerResource<
  Props = AWSTransformerProps,
> extends ResourceDeclaration<
  typeof AWSTransformerResourceTypeSchema.Type,
  Props
> {
  /**
   * The LogGroupIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogGroupIdentifier() {
    return this.readOutput(
      "LogGroupIdentifier",
      AWSTransformerOutputsSchema.fields.LogGroupIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTransformerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTransformerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTransformerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransformerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransformerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransformerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransformerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransformerResource(fields);
}

/**
 * The AWSTransformer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransformer = Effect.fn("AWSTransformer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransformerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTransformerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransformerResourceTypeSchema,
    {
      propsSchema: AWSTransformerPropsSchema,
      requestSchema: AWSTransformerRequestSchema,
      outputsSchema: AWSTransformerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransformerResource = createAWSTransformerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
