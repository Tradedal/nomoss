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
    "^((sn-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((svc-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkserviceassociation\\/snsa-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^snsa-[0-9a-z]{17}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^sn-[0-9a-z]{17}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!servicenetwork-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^svc-[0-9a-z]{17}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!svc-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const DnsEntry = Schema.Struct({
  DomainName: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DnsEntry" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DnsEntry: Schema.optionalKey(DnsEntry),
  ServiceNetworkIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  ServiceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSServiceNetworkServiceAssociationProps =
  typeof AWSServiceNetworkServiceAssociationPropsSchema.Type;

export const AWSServiceNetworkServiceAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "servicenetworkserviceassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServiceNetworkIdentifier"], ["ServiceIdentifier"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSServiceNetworkServiceAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSServiceNetworkServiceAssociationResourceSchema,
  );

export type AWSServiceNetworkServiceAssociationOutputs =
  typeof AWSServiceNetworkServiceAssociationOutputsSchema.Type;

export const AWSServiceNetworkServiceAssociationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(17),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  ServiceNetworkArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  ServiceNetworkId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(20),
      resourcePattern_6,
    ),
  ),
  ServiceNetworkName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_7,
    ),
  ),
  ServiceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
  ServiceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(21),
      resourcePattern_9,
    ),
  ),
  ServiceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(40),
      resourcePattern_10,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATE_IN_PROGRESS",
      "ACTIVE",
      "DELETE_IN_PROGRESS",
      "CREATE_FAILED",
      "DELETE_FAILED",
    ]),
  ),
});

export type AWSServiceNetworkServiceAssociationRequest =
  typeof AWSServiceNetworkServiceAssociationRequestSchema.Type;

export const AWSServiceNetworkServiceAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSServiceNetworkServiceAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceNetworkServiceAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("vpclattice"),
    resource: Schema.tag("servicenetworkserviceassociation"),
  });

/**
 * The AWSServiceNetworkServiceAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceNetworkServiceAssociationResource<
  Props = AWSServiceNetworkServiceAssociationProps,
> extends ResourceDeclaration<
  typeof AWSServiceNetworkServiceAssociationResourceTypeSchema.Type,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.Arn,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.CreatedAt,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.Id,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields
          .ServiceNetworkArn,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields
          .ServiceNetworkId,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields
          .ServiceNetworkName,
      ),
    );
  }
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      Schema.requiredKey(
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.ServiceArn,
      ),
    );
  }
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      Schema.requiredKey(
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.ServiceId,
      ),
    );
  }
  /**
   * The ServiceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceName() {
    return this.readOutput(
      "ServiceName",
      Schema.requiredKey(
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.ServiceName,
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
        AWSServiceNetworkServiceAssociationOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSServiceNetworkServiceAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSServiceNetworkServiceAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceNetworkServiceAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceNetworkServiceAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSServiceNetworkServiceAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceNetworkServiceAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceNetworkServiceAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceNetworkServiceAssociationResource(fields);
}

/**
 * The AWSServiceNetworkServiceAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceNetworkServiceAssociation = Effect.fn(
  "AWSServiceNetworkServiceAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceNetworkServiceAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSServiceNetworkServiceAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceNetworkServiceAssociationResourceTypeSchema,
    {
      propsSchema: AWSServiceNetworkServiceAssociationPropsSchema,
      requestSchema: AWSServiceNetworkServiceAssociationRequestSchema,
      outputsSchema: AWSServiceNetworkServiceAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceNetworkServiceAssociationResource =
    createAWSServiceNetworkServiceAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
