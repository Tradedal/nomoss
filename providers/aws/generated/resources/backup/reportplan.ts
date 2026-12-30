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
  new globalThis.RegExp("[a-zA-Z][_a-zA-Z0-9]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ReportPlanName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  ReportPlanDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional description of the report plan with a maximum of 1,024 characters.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
  ReportPlanTags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.",
    }),
  ),
  ReportDeliveryChannel: Schema.Struct({
    Formats: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description:
            "A list of the format of your reports: CSV, JSON, or both. If not specified, the default format is CSV.",
        })
        .check(Schema.isUnique()),
    ),
    S3BucketName: Schema.String.annotate({
      description:
        "The unique name of the S3 bucket that receives your reports.",
    }),
    S3KeyPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix for where AWS Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/prefix/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.",
      }),
    ),
  }).annotate({
    description:
      "A structure that contains information about where and how to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.",
  }),
  ReportSetting: Schema.Struct({
    ReportTemplate: Schema.String.annotate({
      description:
        "Identifies the report template for the report. Reports are built using a report template. The report templates are: `BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT`",
    }),
    FrameworkArns: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description:
            "The Amazon Resource Names (ARNs) of the frameworks a report covers.",
        })
        .check(Schema.isUnique()),
    ),
    Accounts: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description: "The list of AWS accounts that a report covers.",
        })
        .check(Schema.isUnique()),
    ),
    OrganizationUnits: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description:
            "The list of AWS organization units that a report covers.",
        })
        .check(Schema.isUnique()),
    ),
    Regions: Schema.optionalKey(
      Schema.Array(Schema.String)
        .annotate({
          description: "The list of AWS regions that a report covers.",
        })
        .check(Schema.isUnique()),
    ),
  }).annotate({
    description:
      "Identifies the report template for the report. Reports are built using a report template.",
  }),
});

export type AWSReportPlanProps = typeof AWSReportPlanPropsSchema.Type;

export const AWSReportPlanResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "backup",
  resource: "reportplan",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ReportPlanName"]],
  },
  primaryIdentifier: ["/properties/ReportPlanArn"],
});

export const AWSReportPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReportPlanResourceSchema,
);

export type AWSReportPlanOutputs = typeof AWSReportPlanOutputsSchema.Type;

export const AWSReportPlanOutputsSchema = Schema.Struct({
  ReportPlanArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.",
    }),
  ),
});

export type AWSReportPlanRequest = typeof AWSReportPlanRequestSchema.Type;

export const AWSReportPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSReportPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReportPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("reportplan"),
});

/**
 * The AWSReportPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReportPlanResource<
  Props = AWSReportPlanProps,
> extends ResourceDeclaration<
  typeof AWSReportPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReportPlanArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReportPlanArn() {
    return this.readOutput(
      "ReportPlanArn",
      Schema.requiredKey(AWSReportPlanOutputsSchema.fields.ReportPlanArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReportPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReportPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReportPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReportPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReportPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReportPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReportPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReportPlanResource(fields);
}

/**
 * The AWSReportPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReportPlan = Effect.fn("AWSReportPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReportPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSReportPlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReportPlanResourceTypeSchema,
    {
      propsSchema: AWSReportPlanPropsSchema,
      requestSchema: AWSReportPlanRequestSchema,
      outputsSchema: AWSReportPlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReportPlanResource = createAWSReportPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
