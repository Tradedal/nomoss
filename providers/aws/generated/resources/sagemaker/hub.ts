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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^A-Z]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  HubName: Schema.String.annotate({
    description: "The name of the hub.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_1),
  HubDescription: Schema.String.annotate({
    description: "A description of the hub.",
  }).check(Schema.isMaxCodePoints(1023), resourcePattern_2),
  HubDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name of the hub.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_2),
  ),
  HubSearchKeywords: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
    )
      .annotate({ description: "The searchable keywords for the hub." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  S3StorageConfig: Schema.optionalKey(
    Schema.Struct({
      S3OutputPath: Schema.optionalKey(
        Schema.String.annotate({
          description: "The Amazon S3 bucket prefix for hosting hub content.",
        }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
      ),
    }).annotate({
      description: "The Amazon S3 storage configuration for the hub.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags to associate with the hub." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSHubProps = typeof AWSHubPropsSchema.Type;

export const AWSHubResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "hub",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["HubName"], ["S3StorageConfig"]],
  },
  primaryIdentifier: ["/properties/HubArn"],
});

export const AWSHubPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHubResourceSchema,
);

export type AWSHubOutputs = typeof AWSHubOutputsSchema.Type;

export const AWSHubOutputsSchema = Schema.Struct({
  HubArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the hub.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_2),
  ),
  HubStatus: Schema.optionalKey(
    Schema.Literals([
      "InService",
      "Creating",
      "Updating",
      "Deleting",
      "CreateFailed",
      "UpdateFailed",
      "DeleteFailed",
    ]).annotate({ description: "The status of the hub." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the hub was created.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the hub was last modified.",
    }),
  ),
});

export type AWSHubRequest = typeof AWSHubRequestSchema.Type;

export const AWSHubRequestSchema = ResourceInputProperties;

/**
 * The AWSHubResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHubResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("hub"),
});

/**
 * The AWSHubResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHubResource<Props = AWSHubProps> extends ResourceDeclaration<
  typeof AWSHubResourceTypeSchema.Type,
  Props
> {
  /**
   * The HubArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HubArn() {
    return this.readOutput(
      "HubArn",
      Schema.requiredKey(AWSHubOutputsSchema.fields.HubArn),
    );
  }
  /**
   * The HubStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HubStatus() {
    return this.readOutput(
      "HubStatus",
      Schema.requiredKey(AWSHubOutputsSchema.fields.HubStatus),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSHubOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSHubOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHubOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSHubOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHubDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHubDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSHubResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHubResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHubResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHubResource(fields);
}

/**
 * The AWSHub function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHub = Effect.fn("AWSHub")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHubProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHubPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSHubResourceTypeSchema, {
    propsSchema: AWSHubPropsSchema,
    requestSchema: AWSHubRequestSchema,
    outputsSchema: AWSHubOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSHubResource = createAWSHubDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
