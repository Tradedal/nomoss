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
  new globalThis.RegExp("^[\\x20-\\x7E]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^S-[0-9]-([0-9]+-){1,14}[0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector(\\/[\\w-]+)\\/template(\\/[\\w-]+)$",
    "u",
  ),
);

const AccessRight = Schema.Literals(["ALLOW", "DENY"]).annotate({
  identifier: "AccessRight",
});

const AccessRights = Schema.Struct({
  Enroll: Schema.optionalKey(AccessRight),
  AutoEnroll: Schema.optionalKey(AccessRight),
}).annotate({ identifier: "AccessRights" });

const ResourceInputProperties = Schema.Struct({
  AccessRights: AccessRights,
  GroupDisplayName: Schema.String.check(
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  GroupSecurityIdentifier: Schema.String.check(
    Schema.isMinCodePoints(7),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  TemplateArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_3,
  ),
});

export type AWSTemplateGroupAccessControlEntryProps =
  typeof AWSTemplateGroupAccessControlEntryPropsSchema.Type;

export const AWSTemplateGroupAccessControlEntryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pcaconnectorad",
    resource: "templategroupaccesscontrolentry",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GroupSecurityIdentifier"], ["TemplateArn"]],
    },
    primaryIdentifier: [
      "/properties/GroupSecurityIdentifier",
      "/properties/TemplateArn",
    ],
  });

export const AWSTemplateGroupAccessControlEntryPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTemplateGroupAccessControlEntryResourceSchema,
  );

export type AWSTemplateGroupAccessControlEntryOutputs =
  typeof AWSTemplateGroupAccessControlEntryOutputsSchema.Type;

export const AWSTemplateGroupAccessControlEntryOutputsSchema = Schema.Struct({
  GroupSecurityIdentifier: Schema.String.check(
    Schema.isMinCodePoints(7),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  TemplateArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_3,
  ),
});

export type AWSTemplateGroupAccessControlEntryRequest =
  typeof AWSTemplateGroupAccessControlEntryRequestSchema.Type;

export const AWSTemplateGroupAccessControlEntryRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTemplateGroupAccessControlEntryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTemplateGroupAccessControlEntryResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("pcaconnectorad"),
    resource: Schema.tag("templategroupaccesscontrolentry"),
  });

/**
 * The AWSTemplateGroupAccessControlEntryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTemplateGroupAccessControlEntryResource<
  Props = AWSTemplateGroupAccessControlEntryProps,
> extends ResourceDeclaration<
  typeof AWSTemplateGroupAccessControlEntryResourceTypeSchema.Type,
  Props
> {
  /**
   * The GroupSecurityIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupSecurityIdentifier() {
    return this.readOutput(
      "GroupSecurityIdentifier",
      AWSTemplateGroupAccessControlEntryOutputsSchema.fields
        .GroupSecurityIdentifier,
    );
  }
  /**
   * The TemplateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateArn() {
    return this.readOutput(
      "TemplateArn",
      AWSTemplateGroupAccessControlEntryOutputsSchema.fields.TemplateArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTemplateGroupAccessControlEntryOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTemplateGroupAccessControlEntryOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTemplateGroupAccessControlEntryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTemplateGroupAccessControlEntryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTemplateGroupAccessControlEntryResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTemplateGroupAccessControlEntryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTemplateGroupAccessControlEntryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTemplateGroupAccessControlEntryResource(fields);
}

/**
 * The AWSTemplateGroupAccessControlEntry function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTemplateGroupAccessControlEntry = Effect.fn(
  "AWSTemplateGroupAccessControlEntry",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTemplateGroupAccessControlEntryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTemplateGroupAccessControlEntryPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTemplateGroupAccessControlEntryResourceTypeSchema,
    {
      propsSchema: AWSTemplateGroupAccessControlEntryPropsSchema,
      requestSchema: AWSTemplateGroupAccessControlEntryRequestSchema,
      outputsSchema: AWSTemplateGroupAccessControlEntryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTemplateGroupAccessControlEntryResource =
    createAWSTemplateGroupAccessControlEntryDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
