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

const Cidr = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(42).annotate({
    expected: "a string with at most 42 code points",
    identifier: "Cidr",
  }),
);

const IpAddressType = Schema.Literals(["IPV4", "IPV6"]).annotate({
  identifier: "IpAddressType",
});

const ResourceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (?!^[0-9]+$)([a-zA-Z0-9-_' ']+)",
    identifier: "ResourceName",
  }),
);

const DnsProtocol = Schema.Literals(["DO53", "DOH", "DOT"]).annotate({
  identifier: "DnsProtocol",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Cidr: Cidr,
  IpAddressType: Schema.optionalKey(IpAddressType),
  Name: Schema.optionalKey(ResourceName),
  DnsViewId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  Protocol: DnsProtocol,
  ClientToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(50))),
});

const CRResourceStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "DELETING",
]).annotate({ identifier: "CRResourceStatus" });

export type AWSAccessSourceProps = typeof AWSAccessSourcePropsSchema.Type;

export const AWSAccessSourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53globalresolver",
    resource: "accesssource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DnsViewId"], ["ClientToken"]],
    },
    primaryIdentifier: ["/properties/AccessSourceId"],
  });

export const AWSAccessSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessSourceResourceSchema,
);

export type AWSAccessSourceOutputs = typeof AWSAccessSourceOutputsSchema.Type;

export const AWSAccessSourceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  AccessSourceId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(CRResourceStatus),
});

export type AWSAccessSourceRequest = typeof AWSAccessSourceRequestSchema.Type;

export const AWSAccessSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("accesssource"),
});

/**
 * The AWSAccessSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessSourceResource<
  Props = AWSAccessSourceProps,
> extends ResourceDeclaration<
  typeof AWSAccessSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AccessSourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessSourceId() {
    return this.readOutput(
      "AccessSourceId",
      Schema.requiredKey(AWSAccessSourceOutputsSchema.fields.AccessSourceId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAccessSourceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAccessSourceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAccessSourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessSourceResource(fields);
}

/**
 * The AWSAccessSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessSource = Effect.fn("AWSAccessSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessSourceResourceTypeSchema,
    {
      propsSchema: AWSAccessSourcePropsSchema,
      requestSchema: AWSAccessSourceRequestSchema,
      outputsSchema: AWSAccessSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessSourceResource = createAWSAccessSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
