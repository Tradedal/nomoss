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
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/\\._\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z]", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const ScheduleConfig = Schema.Struct({
  FirstExecutionFrom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The start date for objects to import in the first flow run. Epoch or ISO timestamp format is supported.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  Object: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the object to pull from the data source.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  ScheduleExpression: Schema.String.annotate({
    description: "How often the data should be pulled from data source.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
}).annotate({ identifier: "ScheduleConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging DataIntegration resources",
  identifier: "Tag",
});

const FileConfiguration = Schema.Struct({
  Folders: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  )
    .annotate({
      description:
        "Identifiers for the source folders to pull all files from recursively.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  Filters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.Array(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
    ).annotate({
      description:
        "Restrictions for what files should be pulled from the source.",
    }),
  ),
}).annotate({
  description:
    "The configuration for what files should be pulled from the source.",
  identifier: "FileConfiguration",
});

const ObjectConfiguration = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.Record(
    Schema.String.check(resourcePattern_4),
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
  ),
).annotate({
  description:
    "The configuration for what data should be pulled from the source.",
  identifier: "ObjectConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The data integration description.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the data integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  KmsKey: Schema.String.annotate({
    description: "The KMS key of the data integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  ScheduleConfig: Schema.optionalKey(ScheduleConfig),
  SourceURI: Schema.String.annotate({
    description: "The URI of the data source.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_6,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the data integration.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  FileConfiguration: Schema.optionalKey(FileConfiguration),
  ObjectConfiguration: Schema.optionalKey(ObjectConfiguration),
});

export type AWSDataIntegrationProps = typeof AWSDataIntegrationPropsSchema.Type;

export const AWSDataIntegrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appintegrations",
    resource: "dataintegration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KmsKey"], ["ScheduleConfig"], ["SourceURI"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDataIntegrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataIntegrationResourceSchema,
);

export type AWSDataIntegrationOutputs =
  typeof AWSDataIntegrationOutputsSchema.Type;

export const AWSDataIntegrationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifer of the data integration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_7,
    ),
  ),
  DataIntegrationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the data integration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
});

export type AWSDataIntegrationRequest =
  typeof AWSDataIntegrationRequestSchema.Type;

export const AWSDataIntegrationRequestSchema = ResourceInputProperties;

/**
 * The AWSDataIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appintegrations"),
  resource: Schema.tag("dataintegration"),
});

/**
 * The AWSDataIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataIntegrationResource<
  Props = AWSDataIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSDataIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataIntegrationOutputsSchema.fields.Id),
    );
  }
  /**
   * The DataIntegrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataIntegrationArn() {
    return this.readOutput(
      "DataIntegrationArn",
      Schema.requiredKey(
        AWSDataIntegrationOutputsSchema.fields.DataIntegrationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataIntegrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataIntegrationResource(fields);
}

/**
 * The AWSDataIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataIntegration = Effect.fn("AWSDataIntegration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataIntegrationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataIntegrationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataIntegrationResourceTypeSchema,
      {
        propsSchema: AWSDataIntegrationPropsSchema,
        requestSchema: AWSDataIntegrationRequestSchema,
        outputsSchema: AWSDataIntegrationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataIntegrationResource =
      createAWSDataIntegrationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
