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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):iam::[0-9]{12}:role\\/.*",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_\\-\\.:]+",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\-0-9]+", "u"),
);

const DateTimeFormat = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimeFormat",
});

export type AWSSyncJobProps = typeof AWSSyncJobPropsSchema.Type;

export const AWSSyncJobResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iottwinmaker",
  resource: "syncjob",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["WorkspaceId"], ["SyncSource"], ["SyncRole"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/WorkspaceId", "/properties/SyncSource"],
});

export const AWSSyncJobPropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkspaceId: Schema.String.annotate({
      description: "The ID of the workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    SyncSource: Schema.String.annotate({
      description: "The source of the SyncJob.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    SyncRole: Schema.String.annotate({
      description: "The IAM Role that execute SyncJob.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_3),
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
          ),
          ResourceOutputSchema(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(256),
            ),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
  }),
  AWSSyncJobResourceSchema,
);

export type AWSSyncJobOutputs = typeof AWSSyncJobOutputsSchema.Type;

export const AWSSyncJobOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the SyncJob." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  CreationDateTime: Schema.optionalKey(DateTimeFormat),
  UpdateDateTime: Schema.optionalKey(DateTimeFormat),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of SyncJob." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  SyncSource: Schema.String.annotate({
    description: "The source of the SyncJob.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
});

export type AWSSyncJobRequest = typeof AWSSyncJobRequestSchema.Type;

export const AWSSyncJobRequestSchema = Schema.Struct({
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  SyncSource: Schema.String.annotate({
    description: "The source of the SyncJob.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  SyncRole: Schema.String.annotate({
    description: "The IAM Role that execute SyncJob.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
});

/**
 * The AWSSyncJobResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSyncJobResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iottwinmaker"),
  resource: Schema.tag("syncjob"),
});

/**
 * The AWSSyncJobResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSyncJobResource<
  Props = AWSSyncJobProps,
> extends ResourceDeclaration<typeof AWSSyncJobResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSyncJobOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDateTime() {
    return this.readOutput(
      "CreationDateTime",
      Schema.requiredKey(AWSSyncJobOutputsSchema.fields.CreationDateTime),
    );
  }
  /**
   * The UpdateDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateDateTime() {
    return this.readOutput(
      "UpdateDateTime",
      Schema.requiredKey(AWSSyncJobOutputsSchema.fields.UpdateDateTime),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSSyncJobOutputsSchema.fields.State),
    );
  }
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      AWSSyncJobOutputsSchema.fields.WorkspaceId,
    );
  }
  /**
   * The SyncSource getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SyncSource() {
    return this.readOutput(
      "SyncSource",
      AWSSyncJobOutputsSchema.fields.SyncSource,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSyncJobOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSyncJobOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSyncJobDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSyncJobDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSyncJobResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSyncJobResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSyncJobResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSyncJobResource(fields);
}

/**
 * The AWSSyncJob function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSyncJob = Effect.fn("AWSSyncJob")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSyncJobProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSyncJobPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSyncJobResourceTypeSchema,
    {
      propsSchema: AWSSyncJobPropsSchema,
      requestSchema: AWSSyncJobRequestSchema,
      outputsSchema: AWSSyncJobOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSyncJobResource = createAWSSyncJobDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
