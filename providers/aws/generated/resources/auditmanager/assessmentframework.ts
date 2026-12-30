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
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\\\_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[^\\\\]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\W\\s\\S]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:auditmanager:", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s\\-_()\\[\\]]+$", "u"),
);

const ControlSetControl = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The unique identifier of the control.",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
}).annotate({
  description: "A reference to an existing control by ID.",
  identifier: "ControlSetControl",
});

const ControlSet = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the control set.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
    resourcePattern_2,
  ),
  Controls: Schema.Array(ControlSetControl)
    .annotate({ description: "The list of controls within the control set." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description:
    "A control set entity that represents a collection of controls in Audit Manager.",
  identifier: "ControlSet",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the framework.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the framework.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_5,
    ),
  ),
  ComplianceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The compliance type that the framework supports, such as CIS or HIPAA.",
    }).check(Schema.isMaxCodePoints(100), resourcePattern_5),
  ),
  ControlSets: Schema.Array(ControlSet)
    .annotate({
      description: "The control sets that are associated with the framework.",
    })
    .check(Schema.isMinLength(1)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags associated with the framework." })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSAssessmentFrameworkProps =
  typeof AWSAssessmentFrameworkPropsSchema.Type;

export const AWSAssessmentFrameworkResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "auditmanager",
    resource: "assessmentframework",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAssessmentFrameworkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssessmentFrameworkResourceSchema,
);

export type AWSAssessmentFrameworkOutputs =
  typeof AWSAssessmentFrameworkOutputsSchema.Type;

export const AWSAssessmentFrameworkOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the framework.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  FrameworkId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the framework.",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["Standard", "Custom"]).annotate({
      description:
        "The framework type, such as a standard framework or a custom framework.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the framework was created.",
      format: "date-time",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the framework was most recently updated.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user or role that created the framework.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_7,
    ),
  ),
  LastUpdatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user or role that most recently updated the framework.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_7,
    ),
  ),
});

export type AWSAssessmentFrameworkRequest =
  typeof AWSAssessmentFrameworkRequestSchema.Type;

export const AWSAssessmentFrameworkRequestSchema = ResourceInputProperties;

/**
 * The AWSAssessmentFrameworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssessmentFrameworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("auditmanager"),
  resource: Schema.tag("assessmentframework"),
});

/**
 * The AWSAssessmentFrameworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssessmentFrameworkResource<
  Props = AWSAssessmentFrameworkProps,
> extends ResourceDeclaration<
  typeof AWSAssessmentFrameworkResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAssessmentFrameworkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The FrameworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FrameworkId() {
    return this.readOutput(
      "FrameworkId",
      Schema.requiredKey(
        AWSAssessmentFrameworkOutputsSchema.fields.FrameworkId,
      ),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSAssessmentFrameworkOutputsSchema.fields.Type),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAssessmentFrameworkOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(
        AWSAssessmentFrameworkOutputsSchema.fields.LastUpdatedAt,
      ),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSAssessmentFrameworkOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The LastUpdatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedBy() {
    return this.readOutput(
      "LastUpdatedBy",
      Schema.requiredKey(
        AWSAssessmentFrameworkOutputsSchema.fields.LastUpdatedBy,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssessmentFrameworkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAssessmentFrameworkOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAssessmentFrameworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssessmentFrameworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssessmentFrameworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssessmentFrameworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssessmentFrameworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssessmentFrameworkResource(fields);
}

/**
 * The AWSAssessmentFramework function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssessmentFramework = Effect.fn("AWSAssessmentFramework")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAssessmentFrameworkProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAssessmentFrameworkPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAssessmentFrameworkResourceTypeSchema,
      {
        propsSchema: AWSAssessmentFrameworkPropsSchema,
        requestSchema: AWSAssessmentFrameworkRequestSchema,
        outputsSchema: AWSAssessmentFrameworkOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAssessmentFrameworkResource =
      createAWSAssessmentFrameworkDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
