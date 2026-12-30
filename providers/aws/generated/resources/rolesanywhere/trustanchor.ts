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
  new globalThis.RegExp("[a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}", "u"),
);

const NotificationEvent = Schema.Literals([
  "CA_CERTIFICATE_EXPIRY",
  "END_ENTITY_CERTIFICATE_EXPIRY",
]).annotate({ identifier: "NotificationEvent" });

const NotificationChannel = Schema.Literal("ALL").annotate({
  identifier: "NotificationChannel",
});

const NotificationSetting = Schema.Struct({
  Enabled: Schema.Boolean,
  Event: NotificationEvent,
  Threshold: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(360),
    ),
  ),
  Channel: Schema.optionalKey(NotificationChannel),
}).annotate({ identifier: "NotificationSetting" });

const TrustAnchorType = Schema.Literals([
  "AWS_ACM_PCA",
  "CERTIFICATE_BUNDLE",
]).annotate({ identifier: "TrustAnchorType" });

const SourceData = Schema.Union(
  [
    Schema.Struct({ X509CertificateData: Schema.String }).annotate({
      title: "X509CertificateData",
    }),
    Schema.Struct({ AcmPcaArn: Schema.String }).annotate({
      title: "AcmPcaArn",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SourceData" });

const Source = Schema.Struct({
  SourceType: TrustAnchorType,
  SourceData: SourceData,
}).annotate({ identifier: "Source" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  NotificationSettings: Schema.optionalKey(
    Schema.Array(NotificationSetting).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
    ),
  ),
  Source: Source,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSTrustAnchorProps = typeof AWSTrustAnchorPropsSchema.Type;

export const AWSTrustAnchorResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "rolesanywhere",
    resource: "trustanchor",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TrustAnchorId"],
  },
);

export const AWSTrustAnchorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustAnchorResourceSchema,
);

export type AWSTrustAnchorOutputs = typeof AWSTrustAnchorOutputsSchema.Type;

export const AWSTrustAnchorOutputsSchema = Schema.Struct({
  TrustAnchorId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  TrustAnchorArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
});

export type AWSTrustAnchorRequest = typeof AWSTrustAnchorRequestSchema.Type;

export const AWSTrustAnchorRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustAnchorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustAnchorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rolesanywhere"),
  resource: Schema.tag("trustanchor"),
});

/**
 * The AWSTrustAnchorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustAnchorResource<
  Props = AWSTrustAnchorProps,
> extends ResourceDeclaration<
  typeof AWSTrustAnchorResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrustAnchorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustAnchorId() {
    return this.readOutput(
      "TrustAnchorId",
      Schema.requiredKey(AWSTrustAnchorOutputsSchema.fields.TrustAnchorId),
    );
  }
  /**
   * The TrustAnchorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustAnchorArn() {
    return this.readOutput(
      "TrustAnchorArn",
      Schema.requiredKey(AWSTrustAnchorOutputsSchema.fields.TrustAnchorArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustAnchorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrustAnchorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrustAnchorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustAnchorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustAnchorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustAnchorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustAnchorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustAnchorResource(fields);
}

/**
 * The AWSTrustAnchor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustAnchor = Effect.fn("AWSTrustAnchor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrustAnchorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrustAnchorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrustAnchorResourceTypeSchema,
    {
      propsSchema: AWSTrustAnchorPropsSchema,
      requestSchema: AWSTrustAnchorRequestSchema,
      outputsSchema: AWSTrustAnchorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrustAnchorResource = createAWSTrustAnchorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
