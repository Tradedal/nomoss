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
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}|fs-[0-9a-f]{17,40})$",
    "u",
  ),
);

export type AWSFileSystemPolicyProps =
  typeof AWSFileSystemPolicyPropsSchema.Type;

export const AWSFileSystemPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3files",
    resource: "filesystempolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FileSystemId"]],
    },
    primaryIdentifier: ["/properties/FileSystemId"],
  });

export const AWSFileSystemPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    Policy: Schema.Record(Schema.String, ResourceInputJsonSchema),
  }),
  AWSFileSystemPolicyResourceSchema,
);

export type AWSFileSystemPolicyOutputs =
  typeof AWSFileSystemPolicyOutputsSchema.Type;

export const AWSFileSystemPolicyOutputsSchema = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
});

export type AWSFileSystemPolicyRequest =
  typeof AWSFileSystemPolicyRequestSchema.Type;

export const AWSFileSystemPolicyRequestSchema = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
});

/**
 * The AWSFileSystemPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFileSystemPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3files"),
  resource: Schema.tag("filesystempolicy"),
});

/**
 * The AWSFileSystemPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFileSystemPolicyResource<
  Props = AWSFileSystemPolicyProps,
> extends ResourceDeclaration<
  typeof AWSFileSystemPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The FileSystemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileSystemId() {
    return this.readOutput(
      "FileSystemId",
      AWSFileSystemPolicyOutputsSchema.fields.FileSystemId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFileSystemPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFileSystemPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFileSystemPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFileSystemPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFileSystemPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFileSystemPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFileSystemPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFileSystemPolicyResource(fields);
}

/**
 * The AWSFileSystemPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFileSystemPolicy = Effect.fn("AWSFileSystemPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFileSystemPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFileSystemPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFileSystemPolicyResourceTypeSchema,
      {
        propsSchema: AWSFileSystemPolicyPropsSchema,
        requestSchema: AWSFileSystemPolicyRequestSchema,
        outputsSchema: AWSFileSystemPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFileSystemPolicyResource =
      createAWSFileSystemPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
