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
    "^[a-zA-Z0-9=:#@/\\-,.][a-zA-Z0-9+=:#@/\\-,.\\s]+[a-zA-Z0-9+=:#@/\\-,.]{1,256}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_-]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
);

const EntityDescription = Schema.String.annotate({
  description: "Description of the entity.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z0-9=:#@/\\-,.][a-zA-Z0-9+=:#@/\\-,.\\s]+[a-zA-Z0-9+=:#@/\\-,.]{1,256}$",
    identifier: "EntityDescription",
  }),
);

const EntityName = Schema.String.annotate({
  description: "Name of the IPSet.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9A-Za-z_-]{1,128}$",
    identifier: "EntityName",
  }),
);

const Scope = Schema.Literals(["CLOUDFRONT", "REGIONAL"]).annotate({
  description:
    "Use CLOUDFRONT for CloudFront IPSet, use REGIONAL for Application Load Balancer and API Gateway.",
  identifier: "Scope",
});

const IPAddressVersion = Schema.Literals(["IPV4", "IPV6"]).annotate({
  description:
    "Type of addresses in the IPSet, use IPV4 for IPV4 IP addresses, IPV6 for IPV6 address.",
  identifier: "IPAddressVersion",
});

const IPAddress = Schema.String.annotate({ description: "IP address" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "IPAddress",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(EntityDescription),
  Name: Schema.optionalKey(EntityName),
  Scope: Scope,
  IPAddressVersion: IPAddressVersion,
  Addresses: Schema.Array(IPAddress).annotate({
    description: "List of IPAddresses.",
  }),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMinLength(1))),
});

const ResourceArn = Schema.String.annotate({
  description: "ARN of the WAF entity.",
  identifier: "ResourceArn",
});

const EntityId = Schema.String.annotate({
  description: "Id of the IPSet",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    identifier: "EntityId",
  }),
);

export type AWSIPSetProps = typeof AWSIPSetPropsSchema.Type;

export const AWSIPSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "wafv2",
  resource: "ipset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Scope"]],
  },
  primaryIdentifier: [
    "/properties/Name",
    "/properties/Id",
    "/properties/Scope",
  ],
});

export const AWSIPSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPSetResourceSchema,
);

export type AWSIPSetOutputs = typeof AWSIPSetOutputsSchema.Type;

export const AWSIPSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(ResourceArn),
  Id: Schema.optionalKey(EntityId),
  Name: Schema.optionalKey(EntityName),
  Scope: Scope,
});

export type AWSIPSetRequest = typeof AWSIPSetRequestSchema.Type;

export const AWSIPSetRequestSchema = ResourceInputProperties;

/**
 * The AWSIPSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafv2"),
  resource: Schema.tag("ipset"),
});

/**
 * The AWSIPSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPSetResource<
  Props = AWSIPSetProps,
> extends ResourceDeclaration<typeof AWSIPSetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIPSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIPSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSIPSetOutputsSchema.fields.Name),
    );
  }
  /**
   * The Scope getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Scope() {
    return this.readOutput("Scope", AWSIPSetOutputsSchema.fields.Scope);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPSetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIPSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPSetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIPSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPSetResource(fields);
}

/**
 * The AWSIPSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPSet = Effect.fn("AWSIPSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPSetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIPSetResourceTypeSchema, {
    propsSchema: AWSIPSetPropsSchema,
    requestSchema: AWSIPSetRequestSchema,
    outputsSchema: AWSIPSetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIPSetResource = createAWSIPSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
