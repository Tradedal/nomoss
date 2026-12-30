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

const Tags = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tags" });

const MailFromAttributes = Schema.Struct({
  MailFromDomain: Schema.optionalKey(Schema.String),
  BehaviorOnMxFailure: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MailFromAttributes" });

const ResourceInputProperties = Schema.Struct({
  FeedbackForwardingEnabled: Schema.optionalKey(Schema.Boolean),
  DkimSigningEnabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tags)),
  Name: Schema.String,
  MailFromAttributes: Schema.optionalKey(MailFromAttributes),
});

export type AWSIdentityProps = typeof AWSIdentityPropsSchema.Type;

export const AWSIdentityResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpointemail",
  resource: "identity",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSIdentityPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdentityResourceSchema,
);

export type AWSIdentityOutputs = typeof AWSIdentityOutputsSchema.Type;

export const AWSIdentityOutputsSchema = Schema.Struct({
  IdentityDNSRecordName1: Schema.optionalKey(Schema.String),
  IdentityDNSRecordValue1: Schema.optionalKey(Schema.String),
  IdentityDNSRecordName3: Schema.optionalKey(Schema.String),
  IdentityDNSRecordValue2: Schema.optionalKey(Schema.String),
  IdentityDNSRecordName2: Schema.optionalKey(Schema.String),
  IdentityDNSRecordValue3: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSIdentityRequest = typeof AWSIdentityRequestSchema.Type;

export const AWSIdentityRequestSchema = ResourceInputProperties;

/**
 * The AWSIdentityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpointemail"),
  resource: Schema.tag("identity"),
});

/**
 * The AWSIdentityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityResource<
  Props = AWSIdentityProps,
> extends ResourceDeclaration<
  typeof AWSIdentityResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentityDNSRecordName1 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordName1() {
    return this.readOutput(
      "IdentityDNSRecordName1",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordName1,
      ),
    );
  }
  /**
   * The IdentityDNSRecordValue1 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordValue1() {
    return this.readOutput(
      "IdentityDNSRecordValue1",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordValue1,
      ),
    );
  }
  /**
   * The IdentityDNSRecordName3 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordName3() {
    return this.readOutput(
      "IdentityDNSRecordName3",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordName3,
      ),
    );
  }
  /**
   * The IdentityDNSRecordValue2 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordValue2() {
    return this.readOutput(
      "IdentityDNSRecordValue2",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordValue2,
      ),
    );
  }
  /**
   * The IdentityDNSRecordName2 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordName2() {
    return this.readOutput(
      "IdentityDNSRecordName2",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordName2,
      ),
    );
  }
  /**
   * The IdentityDNSRecordValue3 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityDNSRecordValue3() {
    return this.readOutput(
      "IdentityDNSRecordValue3",
      Schema.requiredKey(
        AWSIdentityOutputsSchema.fields.IdentityDNSRecordValue3,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIdentityOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdentityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdentityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdentityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityResource(fields);
}

/**
 * The AWSIdentity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentity = Effect.fn("AWSIdentity")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdentityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIdentityPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdentityResourceTypeSchema,
    {
      propsSchema: AWSIdentityPropsSchema,
      requestSchema: AWSIdentityRequestSchema,
      outputsSchema: AWSIdentityOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdentityResource = createAWSIdentityDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
