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
  new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((sn-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkvpcassociation\\/snva-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^snva-[0-9a-z]{17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^sn-[0-9a-z]{17}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!servicenetwork-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const DnsOptions = Schema.Struct({
  PrivateDnsPreference: Schema.optionalKey(
    Schema.Literals([
      "VERIFIED_DOMAINS_ONLY",
      "ALL_DOMAINS",
      "VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS",
      "SPECIFIED_DOMAINS_ONLY",
    ]),
  ),
  PrivateDnsSpecifiedDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  ),
}).annotate({ identifier: "DnsOptions" });

const ResourceInputProperties = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(200), resourcePattern_1),
    ).check(Schema.isUnique()),
  ),
  ServiceNetworkIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  VpcIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
  DnsOptions: Schema.optionalKey(DnsOptions),
});

export type AWSServiceNetworkVpcAssociationProps =
  typeof AWSServiceNetworkVpcAssociationPropsSchema.Type;

export const AWSServiceNetworkVpcAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "servicenetworkvpcassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ServiceNetworkIdentifier"],
        ["VpcIdentifier"],
        ["PrivateDnsEnabled"],
        ["DnsOptions"],
        ["DnsOptions", "PrivateDnsPreference"],
        ["DnsOptions", "PrivateDnsSpecifiedDomains"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSServiceNetworkVpcAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSServiceNetworkVpcAssociationResourceSchema,
  );

export type AWSServiceNetworkVpcAssociationOutputs =
  typeof AWSServiceNetworkVpcAssociationOutputsSchema.Type;

export const AWSServiceNetworkVpcAssociationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(22),
      resourcePattern_5,
    ),
  ),
  ServiceNetworkArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  ServiceNetworkId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(20),
      resourcePattern_7,
    ),
  ),
  ServiceNetworkName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_8,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATE_IN_PROGRESS",
      "ACTIVE",
      "UPDATE_IN_PROGRESS",
      "DELETE_IN_PROGRESS",
      "CREATE_FAILED",
      "DELETE_FAILED",
    ]),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSServiceNetworkVpcAssociationRequest =
  typeof AWSServiceNetworkVpcAssociationRequestSchema.Type;

export const AWSServiceNetworkVpcAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSServiceNetworkVpcAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceNetworkVpcAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("servicenetworkvpcassociation"),
});

/**
 * The AWSServiceNetworkVpcAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceNetworkVpcAssociationResource<
  Props = AWSServiceNetworkVpcAssociationProps,
> extends ResourceDeclaration<
  typeof AWSServiceNetworkVpcAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.CreatedAt,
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
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The ServiceNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceNetworkArn() {
    return this.readOutput(
      "ServiceNetworkArn",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.ServiceNetworkArn,
      ),
    );
  }
  /**
   * The ServiceNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceNetworkId() {
    return this.readOutput(
      "ServiceNetworkId",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.ServiceNetworkId,
      ),
    );
  }
  /**
   * The ServiceNetworkName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceNetworkName() {
    return this.readOutput(
      "ServiceNetworkName",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.ServiceNetworkName,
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
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(
        AWSServiceNetworkVpcAssociationOutputsSchema.fields.VpcId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSServiceNetworkVpcAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSServiceNetworkVpcAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceNetworkVpcAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceNetworkVpcAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSServiceNetworkVpcAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceNetworkVpcAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceNetworkVpcAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceNetworkVpcAssociationResource(fields);
}

/**
 * The AWSServiceNetworkVpcAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceNetworkVpcAssociation = Effect.fn(
  "AWSServiceNetworkVpcAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceNetworkVpcAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSServiceNetworkVpcAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceNetworkVpcAssociationResourceTypeSchema,
    {
      propsSchema: AWSServiceNetworkVpcAssociationPropsSchema,
      requestSchema: AWSServiceNetworkVpcAssociationRequestSchema,
      outputsSchema: AWSServiceNetworkVpcAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceNetworkVpcAssociationResource =
    createAWSServiceNetworkVpcAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
