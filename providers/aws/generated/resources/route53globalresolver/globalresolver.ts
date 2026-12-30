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

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}", "u"),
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

const Region = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32).annotate({
    expected: "a string with at most 32 code points",
    identifier: "Region",
  }),
);

const GlobalResolverIpAddressType = Schema.Literals([
  "IPV4",
  "DUAL_STACK",
]).annotate({ identifier: "GlobalResolverIpAddressType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: ResourceName,
  Description: Schema.optionalKey(ResourceDescription),
  Regions: Schema.Array(Region).annotate({
    description:
      "A list of regions the Global Resolver will exist in. This list cannot be updated and will stay fixed for the duration of the Global Resolver.",
  }),
  ObservabilityRegion: Schema.optionalKey(Region),
  IpAddressType: Schema.optionalKey(GlobalResolverIpAddressType),
  ClientToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(50))),
});

const IPv4Address = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(15),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}",
    identifier: "IPv4Address",
  }),
);

const IPv6Address = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(39),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp (?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}",
    identifier: "IPv6Address",
  }),
);

const CRResourceStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "DELETING",
]).annotate({ identifier: "CRResourceStatus" });

export type AWSGlobalResolverProps = typeof AWSGlobalResolverPropsSchema.Type;

export const AWSGlobalResolverResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53globalresolver",
    resource: "globalresolver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClientToken"]],
    },
    primaryIdentifier: ["/properties/GlobalResolverId"],
  });

export const AWSGlobalResolverPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGlobalResolverResourceSchema,
);

export type AWSGlobalResolverOutputs =
  typeof AWSGlobalResolverOutputsSchema.Type;

export const AWSGlobalResolverOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  GlobalResolverId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  DnsName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  IPv4Addresses: Schema.optionalKey(Schema.Array(IPv4Address)),
  IPv6Addresses: Schema.optionalKey(Schema.Array(IPv6Address)),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(CRResourceStatus),
});

export type AWSGlobalResolverRequest =
  typeof AWSGlobalResolverRequestSchema.Type;

export const AWSGlobalResolverRequestSchema = ResourceInputProperties;

/**
 * The AWSGlobalResolverResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGlobalResolverResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("globalresolver"),
});

/**
 * The AWSGlobalResolverResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGlobalResolverResource<
  Props = AWSGlobalResolverProps,
> extends ResourceDeclaration<
  typeof AWSGlobalResolverResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.Arn),
    );
  }
  /**
   * The GlobalResolverId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalResolverId() {
    return this.readOutput(
      "GlobalResolverId",
      Schema.requiredKey(
        AWSGlobalResolverOutputsSchema.fields.GlobalResolverId,
      ),
    );
  }
  /**
   * The DnsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsName() {
    return this.readOutput(
      "DnsName",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.DnsName),
    );
  }
  /**
   * The IPv4Addresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IPv4Addresses() {
    return this.readOutput(
      "IPv4Addresses",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.IPv4Addresses),
    );
  }
  /**
   * The IPv6Addresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IPv6Addresses() {
    return this.readOutput(
      "IPv6Addresses",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.IPv6Addresses),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSGlobalResolverOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGlobalResolverOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGlobalResolverOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGlobalResolverDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGlobalResolverDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGlobalResolverResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGlobalResolverResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGlobalResolverResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGlobalResolverResource(fields);
}

/**
 * The AWSGlobalResolver function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGlobalResolver = Effect.fn("AWSGlobalResolver")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGlobalResolverProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGlobalResolverPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGlobalResolverResourceTypeSchema,
      {
        propsSchema: AWSGlobalResolverPropsSchema,
        requestSchema: AWSGlobalResolverRequestSchema,
        outputsSchema: AWSGlobalResolverOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGlobalResolverResource =
      createAWSGlobalResolverDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
