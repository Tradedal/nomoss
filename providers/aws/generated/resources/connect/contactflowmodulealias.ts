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
  new globalThis.RegExp("^([$0-9a-zA-Z][_-]?)+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]+:[0-9]{12}:instance\\/[-a-zA-Z0-9]+\\/flow-module\\/[-a-zA-Z0-9]+:[-a-zA-Z0-9]+$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ContactFlowModuleId: Schema.String.annotate({
    description:
      "The identifier of the contact flow module (ARN) this alias is tied to.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
    resourcePattern_1,
  ),
  ContactFlowModuleVersion: Schema.Number.annotate({
    description:
      "The version number of the contact flow module this alias points to.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  Name: Schema.String.annotate({ description: "The name of the alias." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the alias.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
});

export type AWSContactFlowModuleAliasProps =
  typeof AWSContactFlowModuleAliasPropsSchema.Type;

export const AWSContactFlowModuleAliasResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "contactflowmodulealias",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ContactFlowModuleId"]],
    },
    primaryIdentifier: ["/properties/ContactFlowModuleAliasARN"],
  });

export const AWSContactFlowModuleAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactFlowModuleAliasResourceSchema,
);

export type AWSContactFlowModuleAliasOutputs =
  typeof AWSContactFlowModuleAliasOutputsSchema.Type;

export const AWSContactFlowModuleAliasOutputsSchema = Schema.Struct({
  ContactFlowModuleAliasARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the contact flow module alias (ARN). This is constructed from the ContactFlowModuleArn and AliasId.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_3,
    ),
  ),
  AliasId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the alias.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
});

export type AWSContactFlowModuleAliasRequest =
  typeof AWSContactFlowModuleAliasRequestSchema.Type;

export const AWSContactFlowModuleAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSContactFlowModuleAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactFlowModuleAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("contactflowmodulealias"),
});

/**
 * The AWSContactFlowModuleAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactFlowModuleAliasResource<
  Props = AWSContactFlowModuleAliasProps,
> extends ResourceDeclaration<
  typeof AWSContactFlowModuleAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactFlowModuleAliasARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactFlowModuleAliasARN() {
    return this.readOutput(
      "ContactFlowModuleAliasARN",
      Schema.requiredKey(
        AWSContactFlowModuleAliasOutputsSchema.fields.ContactFlowModuleAliasARN,
      ),
    );
  }
  /**
   * The AliasId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasId() {
    return this.readOutput(
      "AliasId",
      Schema.requiredKey(AWSContactFlowModuleAliasOutputsSchema.fields.AliasId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSContactFlowModuleAliasOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSContactFlowModuleAliasOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSContactFlowModuleAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactFlowModuleAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactFlowModuleAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactFlowModuleAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactFlowModuleAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactFlowModuleAliasResource(fields);
}

/**
 * The AWSContactFlowModuleAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactFlowModuleAlias = Effect.fn("AWSContactFlowModuleAlias")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContactFlowModuleAliasProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSContactFlowModuleAliasPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContactFlowModuleAliasResourceTypeSchema,
      {
        propsSchema: AWSContactFlowModuleAliasPropsSchema,
        requestSchema: AWSContactFlowModuleAliasRequestSchema,
        outputsSchema: AWSContactFlowModuleAliasOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContactFlowModuleAliasResource =
      createAWSContactFlowModuleAliasDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
