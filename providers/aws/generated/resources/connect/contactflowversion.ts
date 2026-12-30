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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]+:[0-9]{12}:instance\\/[-a-zA-Z0-9]+\\/contact-flow\\/[-a-zA-Z0-9]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]+:[0-9]{12}:instance\\/[-a-zA-Z0-9]+\\/contact-flow\\/[-a-zA-Z0-9]+:[0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{64}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  ContactFlowId: Schema.String.annotate({
    description: "The ARN of the contact flow this version is tied to.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the version.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
});

export type AWSContactFlowVersionProps =
  typeof AWSContactFlowVersionPropsSchema.Type;

export const AWSContactFlowVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "contactflowversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ContactFlowId"], ["Description"]],
    },
    primaryIdentifier: ["/properties/ContactFlowVersionARN"],
  });

export const AWSContactFlowVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactFlowVersionResourceSchema,
);

export type AWSContactFlowVersionOutputs =
  typeof AWSContactFlowVersionOutputsSchema.Type;

export const AWSContactFlowVersionOutputsSchema = Schema.Struct({
  ContactFlowVersionARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow version (ARN).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_2,
    ),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version number of this revision",
    }).check(Schema.isInt()),
  ),
  FlowContentSha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the checksum value of the latest published flow content",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
});

export type AWSContactFlowVersionRequest =
  typeof AWSContactFlowVersionRequestSchema.Type;

export const AWSContactFlowVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSContactFlowVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactFlowVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("contactflowversion"),
});

/**
 * The AWSContactFlowVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactFlowVersionResource<
  Props = AWSContactFlowVersionProps,
> extends ResourceDeclaration<
  typeof AWSContactFlowVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactFlowVersionARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactFlowVersionARN() {
    return this.readOutput(
      "ContactFlowVersionARN",
      Schema.requiredKey(
        AWSContactFlowVersionOutputsSchema.fields.ContactFlowVersionARN,
      ),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSContactFlowVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The FlowContentSha256 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowContentSha256() {
    return this.readOutput(
      "FlowContentSha256",
      Schema.requiredKey(
        AWSContactFlowVersionOutputsSchema.fields.FlowContentSha256,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactFlowVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSContactFlowVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSContactFlowVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactFlowVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactFlowVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactFlowVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactFlowVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactFlowVersionResource(fields);
}

/**
 * The AWSContactFlowVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactFlowVersion = Effect.fn("AWSContactFlowVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContactFlowVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSContactFlowVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContactFlowVersionResourceTypeSchema,
      {
        propsSchema: AWSContactFlowVersionPropsSchema,
        requestSchema: AWSContactFlowVersionRequestSchema,
        outputsSchema: AWSContactFlowVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContactFlowVersionResource =
      createAWSContactFlowVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
