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

const Domains = Schema.Array(
  Schema.String.annotate({ description: "FirewallDomainName" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
)
  .annotate({
    description: "An inline list of domains to use for this domain list.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Domains",
    }),
  );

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
  Domains: Schema.optionalKey(Domains),
  DomainFileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "S3 URL to import domains from.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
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

export type AWSFirewallDomainListProps =
  typeof AWSFirewallDomainListPropsSchema.Type;

export const AWSFirewallDomainListResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53globalresolver",
    resource: "firewalldomainlist",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GlobalResolverId"],
        ["Name"],
        ["Description"],
        ["ClientToken"],
      ],
    },
    primaryIdentifier: ["/properties/FirewallDomainListId"],
  });

export const AWSFirewallDomainListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFirewallDomainListResourceSchema,
);

export type AWSFirewallDomainListOutputs =
  typeof AWSFirewallDomainListOutputsSchema.Type;

export const AWSFirewallDomainListOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  DomainCount: Schema.optionalKey(Schema.Int),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(CRResourceStatus),
  StatusMessage: Schema.optionalKey(Schema.String),
});

export type AWSFirewallDomainListRequest =
  typeof AWSFirewallDomainListRequestSchema.Type;

export const AWSFirewallDomainListRequestSchema = ResourceInputProperties;

/**
 * The AWSFirewallDomainListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallDomainListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("firewalldomainlist"),
});

/**
 * The AWSFirewallDomainListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallDomainListResource<
  Props = AWSFirewallDomainListProps,
> extends ResourceDeclaration<
  typeof AWSFirewallDomainListResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.Arn),
    );
  }
  /**
   * The FirewallDomainListId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallDomainListId() {
    return this.readOutput(
      "FirewallDomainListId",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.FirewallDomainListId,
      ),
    );
  }
  /**
   * The DomainCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainCount() {
    return this.readOutput(
      "DomainCount",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.DomainCount),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.StatusMessage,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFirewallDomainListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSFirewallDomainListOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFirewallDomainListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallDomainListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFirewallDomainListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallDomainListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallDomainListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallDomainListResource(fields);
}

/**
 * The AWSFirewallDomainList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewallDomainList = Effect.fn("AWSFirewallDomainList")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFirewallDomainListProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFirewallDomainListPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFirewallDomainListResourceTypeSchema,
      {
        propsSchema: AWSFirewallDomainListPropsSchema,
        requestSchema: AWSFirewallDomainListRequestSchema,
        outputsSchema: AWSFirewallDomainListOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFirewallDomainListResource =
      createAWSFirewallDomainListDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
