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
  new globalThis.RegExp("^[\\P{C}\\r\\n\t]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}\\-_.:=@'|]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Description = Schema.String.annotate({
  description: "The description of the Data Table.",
}).check(
  Schema.isMaxCodePoints(250),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[\\P{C}\\r\\n\t]+$",
    identifier: "Description",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the Amazon Connect instance.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the Data Table" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  TimeZone: Schema.optionalKey(
    Schema.String.annotate({ description: "The time zone of the Data Table" }),
  ),
  Description: Schema.optionalKey(Description),
  ValueLockLevel: Schema.optionalKey(
    Schema.Literals([
      "NONE",
      "DATA_TABLE",
      "PRIMARY_VALUE",
      "ATTRIBUTE",
      "VALUE",
    ]).annotate({ description: "The value lock level of the Data Table" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literal("PUBLISHED").annotate({
      description: "The status of the Data Table",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const Timestamp = Schema.Number.annotate({
  description: "A epoch time stamp field used for data table operations.",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "Timestamp",
  }),
);

export type AWSDataTableProps = typeof AWSDataTablePropsSchema.Type;

export const AWSDataTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "datatable",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["InstanceArn"], ["Status"]],
  },
  primaryIdentifier: ["/properties/InstanceArn", "/properties/Arn"],
});

export const AWSDataTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataTableResourceSchema,
);

export type AWSDataTableOutputs = typeof AWSDataTableOutputsSchema.Type;

export const AWSDataTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The arn of the Data Table" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  LockVersion: Schema.optionalKey(
    Schema.Struct({
      DataTable: Schema.optionalKey(
        Schema.String.annotate({
          description: "The data table for the lock version",
        }),
      ),
    }).annotate({ description: "The lock version of the Data Table" }),
  ),
  CreatedTime: Schema.optionalKey(Timestamp),
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "Last modified region." }).check(
      resourcePattern_5,
    ),
  ),
  LastModifiedTime: Schema.optionalKey(Timestamp),
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the Amazon Connect instance.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ),
});

export type AWSDataTableRequest = typeof AWSDataTableRequestSchema.Type;

export const AWSDataTableRequestSchema = ResourceInputProperties;

/**
 * The AWSDataTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("datatable"),
});

/**
 * The AWSDataTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataTableResource<
  Props = AWSDataTableProps,
> extends ResourceDeclaration<
  typeof AWSDataTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LockVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LockVersion() {
    return this.readOutput(
      "LockVersion",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.LockVersion),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.LastModifiedRegion),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSDataTableOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataTableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataTableResource(fields);
}

/**
 * The AWSDataTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataTable = Effect.fn("AWSDataTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataTablePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataTableResourceTypeSchema,
    {
      propsSchema: AWSDataTablePropsSchema,
      requestSchema: AWSDataTableRequestSchema,
      outputsSchema: AWSDataTableOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataTableResource = createAWSDataTableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
