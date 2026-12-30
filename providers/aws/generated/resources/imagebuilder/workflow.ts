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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ResourceInputAlternatives = Schema.Literals([
  "BUILD",
  "TEST",
  "DISTRIBUTION",
]).annotate({
  description:
    "The type of the workflow denotes whether the workflow is used to build, test, or distribute.",
});

const LatestVersion = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest version ARN of the created workflow.",
    }),
  ),
  Major: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created workflow, with the same major version.",
    }),
  ),
  Minor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created workflow, with the same minor version.",
    }),
  ),
  Patch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created workflow, with the same patch version.",
    }),
  ),
}).annotate({
  description: "The latest version references of the workflow.",
  identifier: "LatestVersion",
});

export type AWSWorkflowProps = typeof AWSWorkflowPropsSchema.Type;

export const AWSWorkflowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "imagebuilder",
  resource: "workflow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Version"],
      ["ChangeDescription"],
      ["Description"],
      ["Data"],
      ["Uri"],
      ["Type"],
      ["KmsKeyId"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "The name of the workflow." }),
    Version: Schema.String.annotate({
      description: "The version of the workflow.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the workflow.",
      }),
    ),
    ChangeDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The change description of the workflow.",
      }),
    ),
    Type: ResourceInputAlternatives,
    Data: Schema.optionalKey(
      Schema.String.annotate({
        description: "The data of the workflow.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(16000)),
    ),
    Uri: Schema.optionalKey(
      Schema.String.annotate({ description: "The uri of the workflow." }),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The KMS key identifier used to encrypt the workflow.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "The tags associated with the workflow." }),
    ),
  }),
  AWSWorkflowResourceSchema,
);

export type AWSWorkflowOutputs = typeof AWSWorkflowOutputsSchema.Type;

export const AWSWorkflowOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the workflow.",
    }),
  ),
  LatestVersion: Schema.optionalKey(LatestVersion),
});

export type AWSWorkflowRequest = typeof AWSWorkflowRequestSchema.Type;

export const AWSWorkflowRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the workflow." }),
  Version: Schema.String.annotate({
    description: "The version of the workflow.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the workflow." }),
  ),
  ChangeDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The change description of the workflow.",
    }),
  ),
  Type: ResourceInputAlternatives,
  Data: Schema.optionalKey(
    Schema.String.annotate({ description: "The data of the workflow." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16000),
    ),
  ),
  Uri: Schema.optionalKey(
    Schema.String.annotate({ description: "The uri of the workflow." }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key identifier used to encrypt the workflow.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags associated with the workflow." }),
  ),
});

/**
 * The AWSWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("workflow"),
});

/**
 * The AWSWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowResource<
  Props = AWSWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowResource(fields);
}

/**
 * The AWSWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflow = Effect.fn("AWSWorkflow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkflowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkflowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkflowResourceTypeSchema,
    {
      propsSchema: AWSWorkflowPropsSchema,
      requestSchema: AWSWorkflowRequestSchema,
      outputsSchema: AWSWorkflowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkflowResource = createAWSWorkflowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
