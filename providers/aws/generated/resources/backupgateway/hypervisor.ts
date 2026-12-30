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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\x00]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|^arn:(aws|aws-cn|aws-us-gov):logs:([a-zA-Z0-9-]+):([0-9]+):log-group:[a-zA-Z0-9_\\-\\/\\.]+:\\*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[ -~]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):backup-gateway(:[a-zA-Z-0-9]+){3}\\/[a-zA-Z-0-9]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Host: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50),
      Schema.isMaxCodePoints(500),
      resourcePattern_4,
    ),
  ),
  LogGroupArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_5),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_6,
    ),
  ),
  Password: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_7,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Username: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_8,
    ),
  ),
});

export type AWSHypervisorProps = typeof AWSHypervisorPropsSchema.Type;

export const AWSHypervisorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "backupgateway",
  resource: "hypervisor",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyArn"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/HypervisorArn"],
});

export const AWSHypervisorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHypervisorResourceSchema,
);

export type AWSHypervisorOutputs = typeof AWSHypervisorOutputsSchema.Type;

export const AWSHypervisorOutputsSchema = Schema.Struct({
  HypervisorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50),
      Schema.isMaxCodePoints(500),
      resourcePattern_9,
    ),
  ),
});

export type AWSHypervisorRequest = typeof AWSHypervisorRequestSchema.Type;

export const AWSHypervisorRequestSchema = ResourceInputProperties;

/**
 * The AWSHypervisorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHypervisorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backupgateway"),
  resource: Schema.tag("hypervisor"),
});

/**
 * The AWSHypervisorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHypervisorResource<
  Props = AWSHypervisorProps,
> extends ResourceDeclaration<
  typeof AWSHypervisorResourceTypeSchema.Type,
  Props
> {
  /**
   * The HypervisorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HypervisorArn() {
    return this.readOutput(
      "HypervisorArn",
      Schema.requiredKey(AWSHypervisorOutputsSchema.fields.HypervisorArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHypervisorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSHypervisorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHypervisorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHypervisorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHypervisorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHypervisorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHypervisorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHypervisorResource(fields);
}

/**
 * The AWSHypervisor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHypervisor = Effect.fn("AWSHypervisor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHypervisorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHypervisorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSHypervisorResourceTypeSchema,
    {
      propsSchema: AWSHypervisorPropsSchema,
      requestSchema: AWSHypervisorRequestSchema,
      outputsSchema: AWSHypervisorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSHypervisorResource = createAWSHypervisorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
