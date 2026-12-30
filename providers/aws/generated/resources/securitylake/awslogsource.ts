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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(latest|[0-9]\\.[0-9])$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Accounts: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({
        description: "AWS account where you want to collect logs from.",
      })
      .check(Schema.isUnique()),
  ),
  DataLakeArn: Schema.String.annotate({
    description: "The ARN for the data lake.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  SourceName: Schema.String.annotate({
    description:
      "The name for a AWS source. This must be a Regionally unique value.",
  }),
  SourceVersion: Schema.String.annotate({
    description:
      "The version for a AWS source. This must be a Regionally unique value.",
  }).check(resourcePattern_2),
});

export type AWSAwsLogSourceProps = typeof AWSAwsLogSourcePropsSchema.Type;

export const AWSAwsLogSourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securitylake",
    resource: "awslogsource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["DataLakeArn"], ["SourceName"], ["SourceVersion"]],
    },
    primaryIdentifier: ["/properties/SourceName", "/properties/SourceVersion"],
  });

export const AWSAwsLogSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAwsLogSourceResourceSchema,
);

export type AWSAwsLogSourceOutputs = typeof AWSAwsLogSourceOutputsSchema.Type;

export const AWSAwsLogSourceOutputsSchema = Schema.Struct({
  SourceName: Schema.String.annotate({
    description:
      "The name for a AWS source. This must be a Regionally unique value.",
  }),
  SourceVersion: Schema.String.annotate({
    description:
      "The version for a AWS source. This must be a Regionally unique value.",
  }).check(resourcePattern_2),
});

export type AWSAwsLogSourceRequest = typeof AWSAwsLogSourceRequestSchema.Type;

export const AWSAwsLogSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSAwsLogSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAwsLogSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securitylake"),
  resource: Schema.tag("awslogsource"),
});

/**
 * The AWSAwsLogSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAwsLogSourceResource<
  Props = AWSAwsLogSourceProps,
> extends ResourceDeclaration<
  typeof AWSAwsLogSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The SourceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceName() {
    return this.readOutput(
      "SourceName",
      AWSAwsLogSourceOutputsSchema.fields.SourceName,
    );
  }
  /**
   * The SourceVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceVersion() {
    return this.readOutput(
      "SourceVersion",
      AWSAwsLogSourceOutputsSchema.fields.SourceVersion,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAwsLogSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAwsLogSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAwsLogSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAwsLogSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAwsLogSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAwsLogSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAwsLogSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAwsLogSourceResource(fields);
}

/**
 * The AWSAwsLogSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAwsLogSource = Effect.fn("AWSAwsLogSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAwsLogSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAwsLogSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAwsLogSourceResourceTypeSchema,
    {
      propsSchema: AWSAwsLogSourcePropsSchema,
      requestSchema: AWSAwsLogSourceRequestSchema,
      outputsSchema: AWSAwsLogSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAwsLogSourceResource = createAWSAwsLogSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
