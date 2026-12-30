// Generated from the native AWS SDK schemas. Do not edit.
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
  new globalThis.RegExp("^d[a-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(s3|https|http):\\/\\/", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^", "u"));

const SourceUrlType = Schema.String.annotate({ identifier: "SourceUrlType" });

const JobStatus = Schema.String.annotate({ identifier: "JobStatus" });

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplify",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AppId"],
      ["BranchName"],
      ["UploadJobId"],
      ["SourceUrl"],
      ["SourceUrlType"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("app"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AppId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(20),
        resourcePattern_1,
      ),
    ]),
    BranchName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("branch"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BranchName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ]),
    UploadJobId: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
    ),
    SourceUrl: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(3000), resourcePattern_4),
    ),
    SourceUrlType: Schema.optionalKey(SourceUrlType),
  }),
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  Arn: Schema.String.check(Schema.isMaxCodePoints(1000)),
  JobId: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  CommitId: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_5),
  Status: JobStatus,
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

export const AWSDeploymentRequestSchema = Schema.Struct({
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  UploadJobId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  ),
  SourceUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(3000), resourcePattern_4),
  ),
  SourceUrlType: Schema.optionalKey(SourceUrlType),
});

/**
 * The AWSDeploymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("deployment"),
});

/**
 * The AWSDeploymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput("Arn", AWSDeploymentOutputsSchema.fields.Arn);
  }
  /**
   * The JobId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobId() {
    return this.readOutput("JobId", AWSDeploymentOutputsSchema.fields.JobId);
  }
  /**
   * The CommitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CommitId() {
    return this.readOutput(
      "CommitId",
      AWSDeploymentOutputsSchema.fields.CommitId,
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput("Status", AWSDeploymentOutputsSchema.fields.Status);
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput("AppId", AWSDeploymentOutputsSchema.fields.AppId);
  }
  /**
   * The BranchName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BranchName() {
    return this.readOutput(
      "BranchName",
      AWSDeploymentOutputsSchema.fields.BranchName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentResource(fields);
}

/**
 * The AWSDeployment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeploymentResourceTypeSchema,
    {
      propsSchema: AWSDeploymentPropsSchema,
      requestSchema: AWSDeploymentRequestSchema,
      outputsSchema: AWSDeploymentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
