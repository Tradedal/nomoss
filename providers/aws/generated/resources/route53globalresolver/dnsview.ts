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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9-_' ']+)", "u"),
);

const ResourceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (?!^[0-9]+$)([a-zA-Z0-9-_' ']+)",
    identifier: "ResourceName",
  }),
);

const ResourceDescription = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "ResourceDescription",
  }),
);

const DnsSecValidationType = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "DnsSecValidationType",
});

const EdnsClientSubnetType = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "EdnsClientSubnetType",
});

const FirewallRulesFailOpenType = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "FirewallRulesFailOpenType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: ResourceName,
  Description: Schema.optionalKey(ResourceDescription),
  GlobalResolverId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  DnssecValidation: Schema.optionalKey(DnsSecValidationType),
  EdnsClientSubnet: Schema.optionalKey(EdnsClientSubnetType),
  FirewallRulesFailOpen: Schema.optionalKey(FirewallRulesFailOpenType),
  ClientToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(50))),
});

const ProfileResourceStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "ENABLING",
  "DISABLING",
  "DISABLED",
  "DELETING",
]).annotate({ identifier: "ProfileResourceStatus" });

export type AWSDnsViewProps = typeof AWSDnsViewPropsSchema.Type;

export const AWSDnsViewResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53globalresolver",
  resource: "dnsview",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GlobalResolverId"], ["ClientToken"]],
  },
  primaryIdentifier: ["/properties/DnsViewId"],
});

export const AWSDnsViewPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDnsViewResourceSchema,
);

export type AWSDnsViewOutputs = typeof AWSDnsViewOutputsSchema.Type;

export const AWSDnsViewOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  DnsViewId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ProfileResourceStatus),
});

export type AWSDnsViewRequest = typeof AWSDnsViewRequestSchema.Type;

export const AWSDnsViewRequestSchema = ResourceInputProperties;

/**
 * The AWSDnsViewResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDnsViewResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("dnsview"),
});

/**
 * The AWSDnsViewResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDnsViewResource<
  Props = AWSDnsViewProps,
> extends ResourceDeclaration<typeof AWSDnsViewResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDnsViewOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DnsViewId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsViewId() {
    return this.readOutput(
      "DnsViewId",
      Schema.requiredKey(AWSDnsViewOutputsSchema.fields.DnsViewId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDnsViewOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDnsViewOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDnsViewOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDnsViewOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDnsViewOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDnsViewDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDnsViewDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDnsViewResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDnsViewResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDnsViewResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDnsViewResource(fields);
}

/**
 * The AWSDnsView function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDnsView = Effect.fn("AWSDnsView")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDnsViewProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDnsViewPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDnsViewResourceTypeSchema,
    {
      propsSchema: AWSDnsViewPropsSchema,
      requestSchema: AWSDnsViewRequestSchema,
      outputsSchema: AWSDnsViewOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDnsViewResource = createAWSDnsViewDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
