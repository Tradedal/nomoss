// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z][-a-zA-Z0-9]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("s3:\\/\\/.*", "u"),
);

const ParameterName = Schema.String.check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ParameterName",
  }),
);

const ParameterValue = Schema.String.check(
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "ParameterValue",
  }),
);

const ConformancePackInputParameter = Schema.StructWithRest(
  Schema.Struct({
    ParameterName: ParameterName,
    ParameterValue: ParameterValue,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Input parameters in the form of key-value pairs for the conformance pack.",
  identifier: "ConformancePackInputParameter",
});

const AccountId = Schema.String.annotate({ identifier: "AccountId" });

const ResourceInputItems = Schema.Array(AccountId)
  .annotate({
    description:
      "A list of AWS accounts to be excluded from an organization conformance pack while deploying a conformance pack.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(1000));

const ConformancePackInputParameter_1 = Schema.StructWithRest(
  Schema.Struct({
    ParameterName: ParameterName,
    ParameterValue: ParameterValue,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Input parameters in the form of key-value pairs for the conformance pack.",
  identifier: "ConformancePackInputParameter_1",
});

export type AWSOrganizationConformancePackProps =
  typeof AWSOrganizationConformancePackPropsSchema.Type;

export const AWSOrganizationConformancePackResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "organizationconformancepack",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["OrganizationConformancePackName"]],
    },
    primaryIdentifier: ["/properties/OrganizationConformancePackName"],
  });

export const AWSOrganizationConformancePackPropsSchema = annotateResourceSchema(
  Schema.Struct({
    OrganizationConformancePackName: Schema.String.annotate({
      description: "The name of the organization conformance pack.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    TemplateS3Uri: Schema.optionalKey(
      Schema.String.annotate({
        description: "Location of file containing the template body.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_2,
      ),
    ),
    TemplateBody: Schema.optionalKey(
      Schema.String.annotate({
        description: "A string containing full conformance pack template body.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
    ),
    DeliveryS3Bucket: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "AWS Config stores intermediate files while processing conformance pack template.",
      }).check(Schema.isMaxCodePoints(63)),
    ),
    DeliveryS3KeyPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description: "The prefix for the delivery S3 bucket.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    ConformancePackInputParameters: Schema.optionalKey(
      Schema.Array(ConformancePackInputParameter)
        .annotate({
          description: "A list of ConformancePackInputParameter objects.",
        })
        .check(Schema.isMinLength(0), Schema.isMaxLength(60)),
    ),
    ExcludedAccounts: Schema.optionalKey(ResourceInputItems),
  }),
  AWSOrganizationConformancePackResourceSchema,
);

export type AWSOrganizationConformancePackOutputs =
  typeof AWSOrganizationConformancePackOutputsSchema.Type;

export const AWSOrganizationConformancePackOutputsSchema = Schema.Struct({
  OrganizationConformancePackName: Schema.String.annotate({
    description: "The name of the organization conformance pack.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
});

export type AWSOrganizationConformancePackRequest =
  typeof AWSOrganizationConformancePackRequestSchema.Type;

export const AWSOrganizationConformancePackRequestSchema = Schema.Struct({
  OrganizationConformancePackName: Schema.String.annotate({
    description: "The name of the organization conformance pack.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  TemplateS3Uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "Location of file containing the template body.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_2,
    ),
  ),
  TemplateBody: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string containing full conformance pack template body.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS Config stores intermediate files while processing conformance pack template.",
    }).check(Schema.isMaxCodePoints(63)),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix for the delivery S3 bucket.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ConformancePackInputParameters: Schema.optionalKey(
    Schema.Array(ConformancePackInputParameter_1)
      .annotate({
        description: "A list of ConformancePackInputParameter objects.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(60)),
  ),
  ExcludedAccounts: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSOrganizationConformancePackResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationConformancePackResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("organizationconformancepack"),
});

/**
 * The AWSOrganizationConformancePackResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationConformancePackResource<
  Props = AWSOrganizationConformancePackProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationConformancePackResourceTypeSchema.Type,
  Props
> {
  /**
   * The OrganizationConformancePackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OrganizationConformancePackName() {
    return this.readOutput(
      "OrganizationConformancePackName",
      AWSOrganizationConformancePackOutputsSchema.fields
        .OrganizationConformancePackName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSOrganizationConformancePackOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationConformancePackOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationConformancePackDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationConformancePackDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSOrganizationConformancePackResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationConformancePackResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationConformancePackResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationConformancePackResource(fields);
}

/**
 * The AWSOrganizationConformancePack function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationConformancePack = Effect.fn(
  "AWSOrganizationConformancePack",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationConformancePackProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOrganizationConformancePackPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationConformancePackResourceTypeSchema,
    {
      propsSchema: AWSOrganizationConformancePackPropsSchema,
      requestSchema: AWSOrganizationConformancePackRequestSchema,
      outputsSchema: AWSOrganizationConformancePackOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationConformancePackResource =
    createAWSOrganizationConformancePackDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
