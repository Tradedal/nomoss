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
  ResourceReferenceSchema,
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

const DateTimeFormat = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimeFormat",
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iottwinmaker",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["WorkspaceId"]],
  },
  primaryIdentifier: ["/properties/WorkspaceId"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkspaceId: Schema.String.annotate({
      description: "The ID of the workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the workspace.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    Role: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN of the execution role associated with the workspace.",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    ]),
    S3Location: Schema.Union([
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
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN of the S3 bucket where resources associated with the workspace are stored.",
      }),
    ]),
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
      )
        .annotate({
          description: "A map of key-value pairs to associate with a resource.",
        })
        .check(Schema.isMaxProperties(50)),
    ),
  }),
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the workspace." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  CreationDateTime: Schema.optionalKey(DateTimeFormat),
  UpdateDateTime: Schema.optionalKey(DateTimeFormat),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = Schema.Struct({
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the workspace.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  Role: Schema.String.annotate({
    description: "The ARN of the execution role associated with the workspace.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  S3Location: Schema.String.annotate({
    description:
      "The ARN of the S3 bucket where resources associated with the workspace are stored.",
  }),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({
        description: "A map of key-value pairs to associate with a resource.",
      })
      .check(Schema.isMaxProperties(50)),
  ),
});

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iottwinmaker"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDateTime() {
    return this.readOutput(
      "CreationDateTime",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.CreationDateTime),
    );
  }
  /**
   * The UpdateDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateDateTime() {
    return this.readOutput(
      "UpdateDateTime",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.UpdateDateTime),
    );
  }
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      AWSWorkspaceOutputsSchema.fields.WorkspaceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
