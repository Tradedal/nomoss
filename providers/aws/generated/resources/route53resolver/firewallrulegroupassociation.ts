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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ description: "MutationProtectionStatus" });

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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "Tags" })
  .check(Schema.isUnique());

export type AWSFirewallRuleGroupAssociationProps =
  typeof AWSFirewallRuleGroupAssociationPropsSchema.Type;

export const AWSFirewallRuleGroupAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "firewallrulegroupassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FirewallRuleGroupId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFirewallRuleGroupAssociationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      FirewallRuleGroupId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("route53resolver"),
              resource: Schema.Literal("firewallrulegroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "FirewallRuleGroupId" }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
        ),
      ]),
      VpcId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpc"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VpcId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "VpcId" }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
        ),
      ]),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "FirewallRuleGroupAssociationName",
        }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
      ),
      Priority: Schema.Number.annotate({ description: "Priority" }).check(
        Schema.isInt(),
      ),
      MutationProtection: Schema.optionalKey(ResourceInputAlternatives),
      Tags: Schema.optionalKey(ResourceInputItems),
    }),
    AWSFirewallRuleGroupAssociationResourceSchema,
  );

export type AWSFirewallRuleGroupAssociationOutputs =
  typeof AWSFirewallRuleGroupAssociationOutputsSchema.Type;

export const AWSFirewallRuleGroupAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id" }).check(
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
  ManagedOwnerName: Schema.optionalKey(
    Schema.String.annotate({ description: "ServicePrincipal" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "COMPLETE",
      "DELETING",
      "UPDATING",
      "INACTIVE_OWNER_ACCOUNT_CLOSED",
    ]).annotate({
      description:
        "ResolverFirewallRuleGroupAssociation, possible values are COMPLETE, DELETING, UPDATING, and INACTIVE_OWNER_ACCOUNT_CLOSED.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "FirewallDomainListAssociationStatus",
    }),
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

export type AWSFirewallRuleGroupAssociationRequest =
  typeof AWSFirewallRuleGroupAssociationRequestSchema.Type;

export const AWSFirewallRuleGroupAssociationRequestSchema = Schema.Struct({
  FirewallRuleGroupId: Schema.String.annotate({
    description: "FirewallRuleGroupId",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  VpcId: Schema.String.annotate({ description: "VpcId" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "FirewallRuleGroupAssociationName",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
  Priority: Schema.Number.annotate({ description: "Priority" }).check(
    Schema.isInt(),
  ),
  MutationProtection: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSFirewallRuleGroupAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallRuleGroupAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("firewallrulegroupassociation"),
});

/**
 * The AWSFirewallRuleGroupAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallRuleGroupAssociationResource<
  Props = AWSFirewallRuleGroupAssociationProps,
> extends ResourceDeclaration<
  typeof AWSFirewallRuleGroupAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.Arn,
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
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.ManagedOwnerName,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.Status,
      ),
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
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.StatusMessage,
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
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.CreatorRequestId,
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
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.CreationTime,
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
        AWSFirewallRuleGroupAssociationOutputsSchema.fields.ModificationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSFirewallRuleGroupAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSFirewallRuleGroupAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFirewallRuleGroupAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallRuleGroupAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSFirewallRuleGroupAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallRuleGroupAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallRuleGroupAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallRuleGroupAssociationResource(fields);
}

/**
 * The AWSFirewallRuleGroupAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewallRuleGroupAssociation = Effect.fn(
  "AWSFirewallRuleGroupAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFirewallRuleGroupAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSFirewallRuleGroupAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFirewallRuleGroupAssociationResourceTypeSchema,
    {
      propsSchema: AWSFirewallRuleGroupAssociationPropsSchema,
      requestSchema: AWSFirewallRuleGroupAssociationRequestSchema,
      outputsSchema: AWSFirewallRuleGroupAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFirewallRuleGroupAssociationResource =
    createAWSFirewallRuleGroupAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
