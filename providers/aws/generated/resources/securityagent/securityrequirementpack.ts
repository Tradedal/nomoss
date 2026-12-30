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
  new globalThis.RegExp("^(srp)-(am|cm)-[a-zA-Z0-9\\-]+$", "u"),
);

const SecurityRequirement = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of the security requirement",
  }).check(Schema.isMaxCodePoints(80)),
  Description: Schema.String.annotate({
    description: "Description of the security requirement",
  }).check(Schema.isMaxCodePoints(500)),
  Domain: Schema.String.annotate({
    description: "Security domain this requirement belongs to",
  }).check(Schema.isMaxCodePoints(10000)),
  Evaluation: Schema.String.annotate({
    description: "How to evaluate compliance with this requirement",
  }).check(Schema.isMaxCodePoints(10000)),
  Remediation: Schema.optionalKey(
    Schema.String.annotate({
      description: "How to remediate non-compliance",
    }).check(Schema.isMaxCodePoints(10000)),
  ),
}).annotate({ identifier: "SecurityRequirement" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value for the tag" }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of the security requirement pack",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(120)),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the pack" }).check(
      Schema.isMaxCodePoints(500),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "Whether the pack is enabled or disabled",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "KMS key for client-side encryption of pack contents",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  SecurityRequirements: Schema.optionalKey(
    Schema.Array(SecurityRequirement).annotate({
      description: "Security requirements within this pack",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags for the security requirement pack",
    }),
  ),
});

export type AWSSecurityRequirementPackProps =
  typeof AWSSecurityRequirementPackPropsSchema.Type;

export const AWSSecurityRequirementPackResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityagent",
    resource: "securityrequirementpack",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KmsKeyId"]],
    },
    primaryIdentifier: ["/properties/PackId"],
  });

export const AWSSecurityRequirementPackPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityRequirementPackResourceSchema,
);

export type AWSSecurityRequirementPackOutputs =
  typeof AWSSecurityRequirementPackOutputsSchema.Type;

export const AWSSecurityRequirementPackOutputsSchema = Schema.Struct({
  PackId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the security requirement pack",
    }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSSecurityRequirementPackRequest =
  typeof AWSSecurityRequirementPackRequestSchema.Type;

export const AWSSecurityRequirementPackRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityRequirementPackResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityRequirementPackResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityagent"),
  resource: Schema.tag("securityrequirementpack"),
});

/**
 * The AWSSecurityRequirementPackResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityRequirementPackResource<
  Props = AWSSecurityRequirementPackProps,
> extends ResourceDeclaration<
  typeof AWSSecurityRequirementPackResourceTypeSchema.Type,
  Props
> {
  /**
   * The PackId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PackId() {
    return this.readOutput(
      "PackId",
      Schema.requiredKey(AWSSecurityRequirementPackOutputsSchema.fields.PackId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSecurityRequirementPackOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSecurityRequirementPackOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityRequirementPackDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityRequirementPackDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityRequirementPackResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityRequirementPackResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityRequirementPackResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityRequirementPackResource(fields);
}

/**
 * The AWSSecurityRequirementPack function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityRequirementPack = Effect.fn(
  "AWSSecurityRequirementPack",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSecurityRequirementPackProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSecurityRequirementPackPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSecurityRequirementPackResourceTypeSchema,
    {
      propsSchema: AWSSecurityRequirementPackPropsSchema,
      requestSchema: AWSSecurityRequirementPackRequestSchema,
      outputsSchema: AWSSecurityRequirementPackOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSecurityRequirementPackResource =
    createAWSSecurityRequirementPackDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
