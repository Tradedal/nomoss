// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const NotificationConfiguration = Schema.Struct({
  NotificationTopicArn: Schema.String,
}).annotate({ identifier: "NotificationConfiguration" });

const CognitoMemberDefinition = Schema.Struct({
  CognitoUserGroup: Schema.String,
  CognitoUserPool: Schema.String,
  CognitoClientId: Schema.String,
}).annotate({ identifier: "CognitoMemberDefinition" });

const OidcMemberDefinition = Schema.Struct({
  OidcGroups: Schema.Array(Schema.String),
}).annotate({ identifier: "OidcMemberDefinition" });

const MemberDefinition = Schema.Struct({
  CognitoMemberDefinition: Schema.optionalKey(CognitoMemberDefinition),
  OidcMemberDefinition: Schema.optionalKey(OidcMemberDefinition),
}).annotate({ identifier: "MemberDefinition" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  NotificationConfiguration: Schema.optionalKey(NotificationConfiguration),
  WorkteamName: Schema.optionalKey(Schema.String),
  MemberDefinitions: Schema.optionalKey(Schema.Array(MemberDefinition)),
  WorkforceName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSWorkteamProps = typeof AWSWorkteamPropsSchema.Type;

export const AWSWorkteamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "workteam",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["WorkteamName"], ["WorkforceName"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWorkteamPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkteamResourceSchema,
);

export type AWSWorkteamOutputs = typeof AWSWorkteamOutputsSchema.Type;

export const AWSWorkteamOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWorkteamRequest = typeof AWSWorkteamRequestSchema.Type;

export const AWSWorkteamRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkteamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkteamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("workteam"),
});

/**
 * The AWSWorkteamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkteamResource<
  Props = AWSWorkteamProps,
> extends ResourceDeclaration<
  typeof AWSWorkteamResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkteamOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkteamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkteamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkteamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkteamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkteamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkteamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkteamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkteamResource(fields);
}

/**
 * The AWSWorkteam function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkteam = Effect.fn("AWSWorkteam")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkteamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkteamPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkteamResourceTypeSchema,
    {
      propsSchema: AWSWorkteamPropsSchema,
      requestSchema: AWSWorkteamRequestSchema,
      outputsSchema: AWSWorkteamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkteamResource = createAWSWorkteamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
