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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)", "u"),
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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "FirewallDomainListName" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Domains: Schema.optionalKey(Domains),
  DomainFileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "S3 URL to import domains from.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags" })
      .check(Schema.isUnique()),
  ),
});

export type AWSFirewallDomainListProps =
  typeof AWSFirewallDomainListPropsSchema.Type;

export const AWSFirewallDomainListResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "firewalldomainlist",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFirewallDomainListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFirewallDomainListResourceSchema,
);

export type AWSFirewallDomainListOutputs =
  typeof AWSFirewallDomainListOutputsSchema.Type;

export const AWSFirewallDomainListOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(600),
    ),
  ),
  DomainCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Count" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "COMPLETE",
      "DELETING",
      "UPDATING",
      "COMPLETE_IMPORT_FAILED",
      "IMPORTING",
      "INACTIVE_OWNER_ACCOUNT_CLOSED",
    ]).annotate({
      description:
        "ResolverFirewallDomainList, possible values are COMPLETE, DELETING, UPDATING, COMPLETE_IMPORT_FAILED, IMPORTING, and INACTIVE_OWNER_ACCOUNT_CLOSED.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "FirewallDomainListAssociationStatus",
    }),
  ),
  ManagedOwnerName: Schema.optionalKey(
    Schema.String.annotate({ description: "ServicePrincipal" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the creator request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(40),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(40),
    ),
  ),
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
  service: Schema.tag("route53resolver"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFirewallDomainListOutputsSchema.fields.Id),
    );
  }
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
   * The ManagedOwnerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedOwnerName() {
    return this.readOutput(
      "ManagedOwnerName",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.ManagedOwnerName,
      ),
    );
  }
  /**
   * The CreatorRequestId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatorRequestId() {
    return this.readOutput(
      "CreatorRequestId",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.CreatorRequestId,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The ModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModificationTime() {
    return this.readOutput(
      "ModificationTime",
      Schema.requiredKey(
        AWSFirewallDomainListOutputsSchema.fields.ModificationTime,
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
