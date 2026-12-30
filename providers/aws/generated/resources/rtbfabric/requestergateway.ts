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
  new globalThis.RegExp(
    "^(resourceArn|internalId|[a-zA-Z0-9+\\-=._:/@]+)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 ]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(rtbapp-[a-z0-9-]{1,25}|rtb-gw-[a-z0-9-]{1,25})$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(1600)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the Requester Gateway." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const Description = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9 ]+$",
    identifier: "Description",
  }),
);

const VpcId = Schema.String.check(
  Schema.isMinCodePoints(5),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "VpcId",
  }),
);

const SubnetIds = Schema.Array(
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("subnet"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["SubnetId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
)
  .annotate({
    description:
      "The ID of one or more subnets in order to create a requester gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SubnetIds",
    }),
  );

const SecurityGroupIds = Schema.Array(
  Schema.Union([Schema.String, Schema.String]),
)
  .annotate({
    description:
      "The ID of one or more security groups in order to create a requester gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SecurityGroupIds",
    }),
  );

const GatewayId = Schema.String.check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(rtbapp-[a-z0-9-]{1,25}|rtb-gw-[a-z0-9-]{1,25})$",
    identifier: "GatewayId",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+$",
    identifier: "Arn",
  }),
);

const RequesterGatewayStatus = Schema.Literals([
  "PENDING_CREATION",
  "ACTIVE",
  "PENDING_DELETION",
  "DELETED",
  "ERROR",
  "PENDING_UPDATE",
  "ISOLATED",
  "PENDING_ISOLATION",
  "PENDING_RESTORATION",
]).annotate({ identifier: "RequesterGatewayStatus" });

const DomainName = Schema.String.check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    identifier: "DomainName",
  }),
);

const CreatedTimestamp = Schema.String.annotate({
  identifier: "CreatedTimestamp",
});

const UpdatedTimestamp = Schema.String.annotate({
  identifier: "UpdatedTimestamp",
});

const ActiveLinksCount = Schema.Number.check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "ActiveLinksCount",
  }),
);

const TotalLinksCount = Schema.Number.check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "TotalLinksCount",
  }),
);

const SubnetIds_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      "The ID of one or more subnets in order to create a requester gateway.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SubnetIds_1",
    }),
  );

export type AWSRequesterGatewayProps =
  typeof AWSRequesterGatewayPropsSchema.Type;

export const AWSRequesterGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rtbfabric",
    resource: "requestergateway",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRequesterGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(Tags),
    Description: Schema.optionalKey(Description),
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
      VpcId,
    ]),
    SubnetIds: SubnetIds,
    SecurityGroupIds: SecurityGroupIds,
  }),
  AWSRequesterGatewayResourceSchema,
);

export type AWSRequesterGatewayOutputs =
  typeof AWSRequesterGatewayOutputsSchema.Type;

export const AWSRequesterGatewayOutputsSchema = Schema.Struct({
  GatewayId: Schema.optionalKey(GatewayId),
  Arn: Schema.optionalKey(Arn),
  RequesterGatewayStatus: Schema.optionalKey(RequesterGatewayStatus),
  DomainName: Schema.optionalKey(DomainName),
  CreatedTimestamp: Schema.optionalKey(CreatedTimestamp),
  UpdatedTimestamp: Schema.optionalKey(UpdatedTimestamp),
  ActiveLinksCount: Schema.optionalKey(ActiveLinksCount),
  TotalLinksCount: Schema.optionalKey(TotalLinksCount),
});

export type AWSRequesterGatewayRequest =
  typeof AWSRequesterGatewayRequestSchema.Type;

export const AWSRequesterGatewayRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(Tags),
  Description: Schema.optionalKey(Description),
  VpcId: VpcId,
  SubnetIds: SubnetIds_1,
  SecurityGroupIds: SecurityGroupIds,
});

/**
 * The AWSRequesterGatewayRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSRequesterGatewayRelationshipIssues = [
  {
    propertyPath: ["SecurityGroupIds", "*"],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSRequesterGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRequesterGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rtbfabric"),
  resource: Schema.tag("requestergateway"),
});

/**
 * The AWSRequesterGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRequesterGatewayResource<
  Props = AWSRequesterGatewayProps,
> extends ResourceDeclaration<
  typeof AWSRequesterGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The GatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayId() {
    return this.readOutput(
      "GatewayId",
      Schema.requiredKey(AWSRequesterGatewayOutputsSchema.fields.GatewayId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRequesterGatewayOutputsSchema.fields.Arn),
    );
  }
  /**
   * The RequesterGatewayStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RequesterGatewayStatus() {
    return this.readOutput(
      "RequesterGatewayStatus",
      Schema.requiredKey(
        AWSRequesterGatewayOutputsSchema.fields.RequesterGatewayStatus,
      ),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(AWSRequesterGatewayOutputsSchema.fields.DomainName),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSRequesterGatewayOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(
        AWSRequesterGatewayOutputsSchema.fields.UpdatedTimestamp,
      ),
    );
  }
  /**
   * The ActiveLinksCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActiveLinksCount() {
    return this.readOutput(
      "ActiveLinksCount",
      Schema.requiredKey(
        AWSRequesterGatewayOutputsSchema.fields.ActiveLinksCount,
      ),
    );
  }
  /**
   * The TotalLinksCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TotalLinksCount() {
    return this.readOutput(
      "TotalLinksCount",
      Schema.requiredKey(
        AWSRequesterGatewayOutputsSchema.fields.TotalLinksCount,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRequesterGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRequesterGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRequesterGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRequesterGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRequesterGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRequesterGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRequesterGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRequesterGatewayResource(fields);
}

/**
 * The AWSRequesterGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRequesterGateway = Effect.fn("AWSRequesterGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRequesterGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRequesterGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRequesterGatewayResourceTypeSchema,
      {
        propsSchema: AWSRequesterGatewayPropsSchema,
        requestSchema: AWSRequesterGatewayRequestSchema,
        outputsSchema: AWSRequesterGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRequesterGatewayResource =
      createAWSRequesterGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
