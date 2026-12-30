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
  new globalThis.RegExp("^(latest|[0-9]\\.[0-9])$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\\\\\w\\-_:/.]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-\\._]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w+=,.@:/-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9]{12}|[a-z0-9\\.\\-]*\\.(amazonaws|amazon)\\.com)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\\\\\w\\s\\-_:/,.@=+]*$", "u"),
);

const AccessTypes = Schema.Array(Schema.Literals(["LAKEFORMATION", "S3"]))
  .annotate({ description: "The Amazon S3 or AWS Lake Formation access type." })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AccessTypes",
    }),
  );

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The name of the tag. This is a general label that acts as a category for a more specific tag value (value).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value that is associated with the specified tag key (key). This value acts as a descriptor for the tag key. A tag value cannot be null, but it can be an empty string.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const AwsLogSource = Schema.Struct({
  SourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for a AWS source. This must be a Regionally unique value.",
    }),
  ),
  SourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version for a AWS source. This must be a Regionally unique value.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "Amazon Security Lake supports log and event collection for natively supported AWS services.",
  identifier: "AwsLogSource",
});

const CustomLogSource = Schema.Struct({
  SourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for a third-party custom source. This must be a Regionally unique value.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  SourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version for a third-party custom source. This must be a Regionally unique value.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "CustomLogSource" });

const Source = Schema.Union(
  [
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        AwsLogSource: AwsLogSource,
        CustomLogSource: Schema.optionalKey(CustomLogSource),
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Struct({
        AwsLogSource: Schema.optionalKey(AwsLogSource),
        CustomLogSource: CustomLogSource,
      }),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Source" });

const ResourceInputProperties = Schema.Struct({
  AccessTypes: AccessTypes,
  DataLakeArn: Schema.String.annotate({
    description: "The ARN for the data lake.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  SubscriberIdentity: Schema.Struct({
    ExternalId: Schema.String.annotate({
      description:
        "The external ID used to establish trust relationship with the AWS identity.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(1224),
      resourcePattern_4,
    ),
    Principal: Schema.String.annotate({
      description: "The AWS identity principal.",
    }).check(resourcePattern_5),
  }).annotate({ description: "The AWS identity used to access your data." }),
  SubscriberName: Schema.String.annotate({
    description: "The name of your Security Lake subscriber account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_6,
  ),
  SubscriberDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description for your subscriber account in Security Lake.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An array of objects, one for each tag to associate with the subscriber. For each tag, you must specify both a tag key and a tag value. A tag value cannot be null, but it can be an empty string.",
    }),
  ),
  Sources: Schema.Array(Source).annotate({
    description:
      "The supported AWS services from which logs and events are collected.",
  }),
});

export type AWSSubscriberProps = typeof AWSSubscriberPropsSchema.Type;

export const AWSSubscriberResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securitylake",
  resource: "subscriber",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["DataLakeArn"]],
  },
  primaryIdentifier: ["/properties/SubscriberArn"],
});

export const AWSSubscriberPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSubscriberResourceSchema,
);

export type AWSSubscriberOutputs = typeof AWSSubscriberOutputsSchema.Type;

export const AWSSubscriberOutputsSchema = Schema.Struct({
  SubscriberArn: Schema.optionalKey(Schema.String),
  S3BucketArn: Schema.optionalKey(Schema.String),
  SubscriberRoleArn: Schema.optionalKey(Schema.String),
  ResourceShareArn: Schema.optionalKey(Schema.String),
  ResourceShareName: Schema.optionalKey(Schema.String),
});

export type AWSSubscriberRequest = typeof AWSSubscriberRequestSchema.Type;

export const AWSSubscriberRequestSchema = ResourceInputProperties;

/**
 * The AWSSubscriberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriberResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securitylake"),
  resource: Schema.tag("subscriber"),
});

/**
 * The AWSSubscriberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriberResource<
  Props = AWSSubscriberProps,
> extends ResourceDeclaration<
  typeof AWSSubscriberResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriberArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriberArn() {
    return this.readOutput(
      "SubscriberArn",
      Schema.requiredKey(AWSSubscriberOutputsSchema.fields.SubscriberArn),
    );
  }
  /**
   * The S3BucketArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get S3BucketArn() {
    return this.readOutput(
      "S3BucketArn",
      Schema.requiredKey(AWSSubscriberOutputsSchema.fields.S3BucketArn),
    );
  }
  /**
   * The SubscriberRoleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriberRoleArn() {
    return this.readOutput(
      "SubscriberRoleArn",
      Schema.requiredKey(AWSSubscriberOutputsSchema.fields.SubscriberRoleArn),
    );
  }
  /**
   * The ResourceShareArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceShareArn() {
    return this.readOutput(
      "ResourceShareArn",
      Schema.requiredKey(AWSSubscriberOutputsSchema.fields.ResourceShareArn),
    );
  }
  /**
   * The ResourceShareName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceShareName() {
    return this.readOutput(
      "ResourceShareName",
      Schema.requiredKey(AWSSubscriberOutputsSchema.fields.ResourceShareName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubscriberOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSubscriberOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubscriberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriberDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriberResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriberResource(fields);
}

/**
 * The AWSSubscriber function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriber = Effect.fn("AWSSubscriber")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubscriberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSubscriberPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubscriberResourceTypeSchema,
    {
      propsSchema: AWSSubscriberPropsSchema,
      requestSchema: AWSSubscriberRequestSchema,
      outputsSchema: AWSSubscriberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubscriberResource = createAWSSubscriberDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
