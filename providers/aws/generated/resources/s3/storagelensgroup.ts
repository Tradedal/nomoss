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
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const Name = Schema.String.annotate({
  description: "The name that identifies the Amazon S3 Storage Lens Group.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "Name",
  }),
);

const MatchAnyPrefix = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(1024)),
)
  .annotate({ description: "Filter to match any of the specified prefixes." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "MatchAnyPrefix",
    }),
  );

const MatchAnySuffix = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(1024)),
)
  .annotate({ description: "Filter to match any of the specified suffixes." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "MatchAnySuffix",
    }),
  );

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const MatchAnyTag = Schema.Array(Tag)
  .annotate({
    description: "Filter to match any of the specified object tags.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "MatchAnyTag",
    }),
  );

const MatchObjectSize = Schema.Struct({
  BytesGreaterThan: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Minimum object size to which the rule applies.",
      format: "int64",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  BytesLessThan: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum object size to which the rule applies.",
      format: "int64",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description:
    "Filter to match all of the specified values for the minimum and maximum object size.",
  identifier: "MatchObjectSize",
});

const MatchObjectAge = Schema.Struct({
  DaysGreaterThan: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Minimum object age to which the rule applies.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  DaysLessThan: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum object age to which the rule applies.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({
  description:
    "Filter to match all of the specified values for the minimum and maximum object age.",
  identifier: "MatchObjectAge",
});

const And = Schema.Struct({
  MatchAnyPrefix: Schema.optionalKey(MatchAnyPrefix),
  MatchAnySuffix: Schema.optionalKey(MatchAnySuffix),
  MatchAnyTag: Schema.optionalKey(MatchAnyTag),
  MatchObjectSize: Schema.optionalKey(MatchObjectSize),
  MatchObjectAge: Schema.optionalKey(MatchObjectAge),
})
  .annotate({
    description:
      "The Storage Lens group will include objects that match all of the specified filter values.",
  })
  .check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
      identifier: "And",
    }),
  );

const Or = Schema.Struct({
  MatchAnyPrefix: Schema.optionalKey(MatchAnyPrefix),
  MatchAnySuffix: Schema.optionalKey(MatchAnySuffix),
  MatchAnyTag: Schema.optionalKey(MatchAnyTag),
  MatchObjectSize: Schema.optionalKey(MatchObjectSize),
  MatchObjectAge: Schema.optionalKey(MatchObjectAge),
})
  .annotate({
    description:
      "The Storage Lens group will include objects that match any of the specified filter values.",
  })
  .check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
      identifier: "Or",
    }),
  );

const Filter = Schema.Struct({
  MatchAnyPrefix: Schema.optionalKey(MatchAnyPrefix),
  MatchAnySuffix: Schema.optionalKey(MatchAnySuffix),
  MatchAnyTag: Schema.optionalKey(MatchAnyTag),
  MatchObjectSize: Schema.optionalKey(MatchObjectSize),
  MatchObjectAge: Schema.optionalKey(MatchObjectAge),
  And: Schema.optionalKey(And),
  Or: Schema.optionalKey(Or),
}).annotate({
  description: "Sets the Storage Lens Group filter.",
  identifier: "Filter",
});

const ResourceInputProperties = Schema.Struct({
  Name: Name,
  Filter: Filter,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A set of tags (key-value pairs) for this Amazon S3 Storage Lens Group.",
    }),
  ),
});

export type AWSStorageLensGroupProps =
  typeof AWSStorageLensGroupPropsSchema.Type;

export const AWSStorageLensGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "storagelensgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSStorageLensGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStorageLensGroupResourceSchema,
);

export type AWSStorageLensGroupOutputs =
  typeof AWSStorageLensGroupOutputsSchema.Type;

export const AWSStorageLensGroupOutputsSchema = Schema.Struct({
  StorageLensGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN for the Amazon S3 Storage Lens Group.",
    }),
  ),
  Name: Name,
});

export type AWSStorageLensGroupRequest =
  typeof AWSStorageLensGroupRequestSchema.Type;

export const AWSStorageLensGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSStorageLensGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStorageLensGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("storagelensgroup"),
});

/**
 * The AWSStorageLensGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStorageLensGroupResource<
  Props = AWSStorageLensGroupProps,
> extends ResourceDeclaration<
  typeof AWSStorageLensGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The StorageLensGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageLensGroupArn() {
    return this.readOutput(
      "StorageLensGroupArn",
      Schema.requiredKey(
        AWSStorageLensGroupOutputsSchema.fields.StorageLensGroupArn,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSStorageLensGroupOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStorageLensGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStorageLensGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStorageLensGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStorageLensGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStorageLensGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStorageLensGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStorageLensGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStorageLensGroupResource(fields);
}

/**
 * The AWSStorageLensGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStorageLensGroup = Effect.fn("AWSStorageLensGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStorageLensGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStorageLensGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStorageLensGroupResourceTypeSchema,
      {
        propsSchema: AWSStorageLensGroupPropsSchema,
        requestSchema: AWSStorageLensGroupRequestSchema,
        outputsSchema: AWSStorageLensGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStorageLensGroupResource =
      createAWSStorageLensGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
