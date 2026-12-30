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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][-a-z0-9]*[a-z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9!_.*'()/]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9._/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9]{4,7}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[-a-zA-Z0-9._]*", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Union([
  ResourceReferenceSchema(
    Schema.Struct({
      provider: Schema.Literal("aws"),
      service: Schema.Literal("s3"),
      resource: Schema.Literal("bucket"),
    }),
    {
      value: null,
      outputs: [
        {
          source: ["BucketName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const S3Destination = Schema.Struct({
  BucketName: Schema.Union([
    ResourceInputAlternatives,
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ]),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "S3Destination" });

const ResourceInputAlternatives_1 = Schema.Union([
  ResourceReferenceSchema(
    Schema.Struct({
      provider: Schema.Literal("aws"),
      service: Schema.Literal("logs"),
      resource: Schema.Literal("loggroup"),
    }),
    {
      value: null,
      outputs: [
        {
          source: ["LogGroupName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const S3Destination_1 = Schema.Struct({
  BucketName: Schema.Union([
    ResourceInputAlternatives,
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ]),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "S3Destination_1" });

const DataDeliveryObject = Schema.Union(
  [
    Schema.Struct({
      S3: S3Destination,
      LogGroup: Schema.optionalKey(
        Schema.Union([
          ResourceInputAlternatives_1,
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(512),
            resourcePattern_3,
          ),
        ]),
      ),
    }).annotate({ description: "Destinations for data." }),
    Schema.Struct({
      S3: Schema.optionalKey(S3Destination_1),
      LogGroup: Schema.Union([
        ResourceInputAlternatives_1,
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(512),
          resourcePattern_3,
        ),
      ]),
    }).annotate({ description: "Destinations for data." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataDeliveryObject" });

const AppConfigResourceObject = Schema.Struct({
  ApplicationId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appconfig"),
          resource: Schema.Literal("application"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApplicationId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(resourcePattern_4),
  ]),
  EnvironmentId: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "AppConfigResourceObject" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const S3Destination_2 = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "S3Destination_2" });

const DataDeliveryObject_1 = Schema.Union(
  [
    Schema.Struct({
      S3: S3Destination_2,
      LogGroup: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(512),
          resourcePattern_3,
        ),
      ),
    }).annotate({ description: "Destinations for data." }),
    Schema.Struct({
      S3: Schema.optionalKey(S3Destination_2),
      LogGroup: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_3,
      ),
    }).annotate({ description: "Destinations for data." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataDeliveryObject_1" });

const AppConfigResourceObject_1 = Schema.Struct({
  ApplicationId: Schema.String.check(resourcePattern_4),
  EnvironmentId: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "AppConfigResourceObject_1" });

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "evidently",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_6,
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(160)),
    ),
    DataDelivery: Schema.optionalKey(DataDeliveryObject),
    AppConfigResource: Schema.optionalKey(AppConfigResourceObject),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  ),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_6,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  DataDelivery: Schema.optionalKey(DataDeliveryObject_1),
  AppConfigResource: Schema.optionalKey(AppConfigResourceObject_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evidently"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
