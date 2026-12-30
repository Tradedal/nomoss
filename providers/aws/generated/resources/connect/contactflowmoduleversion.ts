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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]+:[0-9]{12}:instance\\/[-a-zA-Z0-9]+\\/flow-module\\/[-a-zA-Z0-9]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]+:[0-9]{12}:instance\\/[-a-zA-Z0-9]+\\/flow-module\\/[-a-zA-Z0-9]+:[0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{64}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  ContactFlowModuleId: Schema.String.annotate({
    description:
      "The identifier of the contact flow module (ARN) this version is tied to.",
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

export type AWSContactFlowModuleVersionProps =
  typeof AWSContactFlowModuleVersionPropsSchema.Type;

export const AWSContactFlowModuleVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "contactflowmoduleversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ContactFlowModuleId"], ["Description"]],
    },
    primaryIdentifier: ["/properties/ContactFlowModuleVersionARN"],
  });

export const AWSContactFlowModuleVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactFlowModuleVersionResourceSchema,
);

export type AWSContactFlowModuleVersionOutputs =
  typeof AWSContactFlowModuleVersionOutputsSchema.Type;

export const AWSContactFlowModuleVersionOutputsSchema = Schema.Struct({
  ContactFlowModuleVersionARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow module version (ARN).",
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
  FlowModuleContentSha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the checksum value of the latest published flow module content",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
});

export type AWSContactFlowModuleVersionRequest =
  typeof AWSContactFlowModuleVersionRequestSchema.Type;

export const AWSContactFlowModuleVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSContactFlowModuleVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactFlowModuleVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("contactflowmoduleversion"),
});

/**
 * The AWSContactFlowModuleVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactFlowModuleVersionResource<
  Props = AWSContactFlowModuleVersionProps,
> extends ResourceDeclaration<
  typeof AWSContactFlowModuleVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactFlowModuleVersionARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactFlowModuleVersionARN() {
    return this.readOutput(
      "ContactFlowModuleVersionARN",
      Schema.requiredKey(
        AWSContactFlowModuleVersionOutputsSchema.fields
          .ContactFlowModuleVersionARN,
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
      Schema.requiredKey(
        AWSContactFlowModuleVersionOutputsSchema.fields.Version,
      ),
    );
  }
  /**
   * The FlowModuleContentSha256 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowModuleContentSha256() {
    return this.readOutput(
      "FlowModuleContentSha256",
      Schema.requiredKey(
        AWSContactFlowModuleVersionOutputsSchema.fields.FlowModuleContentSha256,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSContactFlowModuleVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSContactFlowModuleVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSContactFlowModuleVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactFlowModuleVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactFlowModuleVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactFlowModuleVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactFlowModuleVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactFlowModuleVersionResource(fields);
}

/**
 * The AWSContactFlowModuleVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactFlowModuleVersion = Effect.fn(
  "AWSContactFlowModuleVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContactFlowModuleVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSContactFlowModuleVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContactFlowModuleVersionResourceTypeSchema,
    {
      propsSchema: AWSContactFlowModuleVersionPropsSchema,
      requestSchema: AWSContactFlowModuleVersionRequestSchema,
      outputsSchema: AWSContactFlowModuleVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContactFlowModuleVersionResource =
    createAWSContactFlowModuleVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
