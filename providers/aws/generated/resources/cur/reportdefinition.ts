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
  new globalThis.RegExp("[0-9A-Za-z!\\-_.*'()]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_\\.\\-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[0-9A-Za-z!\\-_.*'()/]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "(arn:aws(-cn)?:billing::[0-9]{12}:billingview\\/)?[a-zA-Z0-9_\\+=\\.\\-@].{1,30}",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "HOURLY",
  "DAILY",
  "MONTHLY",
]).annotate({
  description: "The granularity of the line items in the report.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "textORcsv",
  "Parquet",
]).annotate({ description: "The format that AWS saves the report in." });

const ResourceInputAlternatives_2 = Schema.Literals([
  "ZIP",
  "GZIP",
  "Parquet",
]).annotate({
  description: "The compression format that AWS uses for the report.",
});

const ResourceInputItems = Schema.Array(
  Schema.Literals([
    "RESOURCES",
    "SPLIT_COST_ALLOCATION_DATA",
    "MANUAL_DISCOUNT_COMPATIBILITY",
  ]).annotate({
    description: "Whether or not AWS includes resource IDs in the report.",
  }),
).annotate({
  description:
    "A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs.",
});

const ResourceInputItems_1 = Schema.Array(
  Schema.Literals(["REDSHIFT", "QUICKSIGHT", "ATHENA"]).annotate({
    description:
      "The types of manifest that you want AWS to create for this report.",
  }),
).annotate({
  description:
    "A list of manifests that you want Amazon Web Services to create for this report.",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "CREATE_NEW_REPORT",
  "OVERWRITE_REPORT",
]).annotate({
  description:
    "Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(100),
);

export type AWSReportDefinitionProps =
  typeof AWSReportDefinitionPropsSchema.Type;

export const AWSReportDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cur",
    resource: "reportdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ReportName"],
        ["AdditionalSchemaElements"],
        ["TimeUnit"],
        ["ReportVersioning"],
        ["BillingViewArn"],
      ],
    },
    primaryIdentifier: ["/properties/ReportName"],
  });

export const AWSReportDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ReportName: Schema.String.annotate({
      description:
        "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    TimeUnit: ResourceInputAlternatives,
    Format: ResourceInputAlternatives_1,
    Compression: ResourceInputAlternatives_2,
    AdditionalSchemaElements: Schema.optionalKey(ResourceInputItems),
    S3Bucket: Schema.Union([
      Schema.Union([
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
      ]),
      Schema.String.annotate({
        description: "The S3 bucket where AWS delivers the report.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ]),
    S3Prefix: Schema.String.annotate({
      description:
        "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
    S3Region: Schema.String.annotate({
      description:
        "The region of the S3 bucket that AWS delivers the report into.",
    }),
    AdditionalArtifacts: Schema.optionalKey(ResourceInputItems_1),
    RefreshClosedReports: Schema.Boolean.annotate({
      description:
        "Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.",
    }),
    ReportVersioning: ResourceInputAlternatives_3,
    BillingViewArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_4,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSReportDefinitionResourceSchema,
);

export type AWSReportDefinitionOutputs =
  typeof AWSReportDefinitionOutputsSchema.Type;

export const AWSReportDefinitionOutputsSchema = Schema.Struct({
  ReportName: Schema.String.annotate({
    description:
      "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSReportDefinitionRequest =
  typeof AWSReportDefinitionRequestSchema.Type;

export const AWSReportDefinitionRequestSchema = Schema.Struct({
  ReportName: Schema.String.annotate({
    description:
      "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  TimeUnit: ResourceInputAlternatives,
  Format: ResourceInputAlternatives_1,
  Compression: ResourceInputAlternatives_2,
  AdditionalSchemaElements: Schema.optionalKey(ResourceInputItems),
  S3Bucket: Schema.String.annotate({
    description: "The S3 bucket where AWS delivers the report.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  S3Prefix: Schema.String.annotate({
    description:
      "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  S3Region: Schema.String.annotate({
    description:
      "The region of the S3 bucket that AWS delivers the report into.",
  }),
  AdditionalArtifacts: Schema.optionalKey(ResourceInputItems_1),
  RefreshClosedReports: Schema.Boolean.annotate({
    description:
      "Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.",
  }),
  ReportVersioning: ResourceInputAlternatives_3,
  BillingViewArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSReportDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReportDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cur"),
  resource: Schema.tag("reportdefinition"),
});

/**
 * The AWSReportDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReportDefinitionResource<
  Props = AWSReportDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSReportDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReportName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReportName() {
    return this.readOutput(
      "ReportName",
      AWSReportDefinitionOutputsSchema.fields.ReportName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReportDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReportDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReportDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReportDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReportDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReportDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReportDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReportDefinitionResource(fields);
}

/**
 * The AWSReportDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReportDefinition = Effect.fn("AWSReportDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReportDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReportDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReportDefinitionResourceTypeSchema,
      {
        propsSchema: AWSReportDefinitionPropsSchema,
        requestSchema: AWSReportDefinitionRequestSchema,
        outputsSchema: AWSReportDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReportDefinitionResource =
      createAWSReportDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
