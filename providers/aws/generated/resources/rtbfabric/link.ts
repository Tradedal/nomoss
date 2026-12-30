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
    "^(resourceArn|internalId|[a-zA-Z0-9+\\-=._:/@]+)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^rtb-gw-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^DEFAULT|4XX|5XX|\\d{3}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{1,25}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 -]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^link-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+$",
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
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the Link." })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const GatewayId = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^rtb-gw-[a-z0-9-]{1,25}$",
    identifier: "GatewayId",
  }),
);

const ResponderErrorMaskingLoggingType = Schema.Literals([
  "NONE",
  "METRIC",
  "RESPONSE",
]).annotate({ identifier: "ResponderErrorMaskingLoggingType" });

const ResponderErrorMaskingForHttpCode = Schema.Struct({
  HttpCode: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(7),
    resourcePattern_3,
  ),
  Action: Schema.Literals(["NO_BID", "PASSTHROUGH"]),
  LoggingTypes: Schema.Array(ResponderErrorMaskingLoggingType).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
    Schema.isUnique(),
  ),
  ResponseLoggingPercentage: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "ResponderErrorMaskingForHttpCode" });

const LinkAttributes = Schema.Struct({
  ResponderErrorMasking: Schema.optionalKey(
    Schema.Array(ResponderErrorMaskingForHttpCode).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(200),
    ),
  ),
  CustomerProvidedId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LinkAttributes" });

const HttpResponderAllowed = Schema.Boolean.annotate({
  identifier: "HttpResponderAllowed",
});

const LinkLogSettings = Schema.Struct({
  ApplicationLogs: Schema.Struct({
    LinkApplicationLogSampling: Schema.Struct({
      ErrorLog: Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
      FilterLog: Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    }),
  }),
}).annotate({ identifier: "LinkLogSettings" });

const NoBidModuleParameters = Schema.Struct({
  Reason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_4,
    ),
  ),
  ReasonCode: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  PassThroughPercentage: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "NoBidModuleParameters" });

const FilterCriterion = Schema.Struct({
  Path: Schema.String,
  Values: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
}).annotate({ identifier: "FilterCriterion" });

const Filter = Schema.Struct({
  Criteria: Schema.Array(FilterCriterion),
}).annotate({ identifier: "Filter" });

const NoBidAction = Schema.Struct({
  NoBidReasonCode: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "NoBidAction" });

const HeaderTagAction = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "HeaderTagAction" });

const OpenRtbAttributeModuleParameters = Schema.Struct({
  FilterType: Schema.Literals(["INCLUDE", "EXCLUDE"]),
  FilterConfiguration: Schema.Array(Filter),
  Action: Schema.Union(
    [
      Schema.Struct({ NoBid: NoBidAction }),
      Schema.Struct({ HeaderTag: HeaderTagAction }),
    ],
    { mode: "oneOf" },
  ),
  HoldbackPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "OpenRtbAttributeModuleParameters" });

const ModuleParameters = Schema.Union(
  [
    Schema.Struct({ NoBid: NoBidModuleParameters }),
    Schema.Struct({ OpenRtbAttribute: OpenRtbAttributeModuleParameters }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ModuleParameters" });

const ModuleConfiguration = Schema.Struct({
  Version: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Name: Schema.String.check(resourcePattern_6),
  DependsOn: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)),
  ),
  ModuleParameters: Schema.optionalKey(ModuleParameters),
}).annotate({ identifier: "ModuleConfiguration" });

const ModuleConfigurationList = Schema.Array(ModuleConfiguration).annotate({
  identifier: "ModuleConfigurationList",
});

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(Tags),
  GatewayId: GatewayId,
  PeerGatewayId: GatewayId,
  LinkAttributes: Schema.optionalKey(LinkAttributes),
  HttpResponderAllowed: Schema.optionalKey(HttpResponderAllowed),
  LinkLogSettings: LinkLogSettings,
  ModuleConfigurationList: Schema.optionalKey(ModuleConfigurationList),
});

const LinkId = Schema.String.check(
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^link-[a-z0-9-]{1,25}$",
    identifier: "LinkId",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+$",
    identifier: "Arn",
  }),
);

const LinkStatus = Schema.Literals([
  "PENDING_CREATION",
  "PENDING_REQUEST",
  "REQUESTED",
  "ACCEPTED",
  "ACTIVE",
  "REJECTED",
  "FAILED",
  "PENDING_DELETION",
  "DELETED",
  "PENDING_UPDATE",
  "PENDING_ISOLATION",
  "ISOLATED",
  "PENDING_RESTORATION",
  "UNKNOWN_TO_SDK_VERSION",
]).annotate({ identifier: "LinkStatus" });

const CreatedTimestamp = Schema.String.annotate({
  identifier: "CreatedTimestamp",
});

const UpdatedTimestamp = Schema.String.annotate({
  identifier: "UpdatedTimestamp",
});

const LinkDirection = Schema.Literals(["REQUEST", "RESPONSE"]).annotate({
  identifier: "LinkDirection",
});

export type AWSLinkProps = typeof AWSLinkPropsSchema.Type;

export const AWSLinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rtbfabric",
  resource: "link",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSLinkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLinkResourceSchema,
);

export type AWSLinkOutputs = typeof AWSLinkOutputsSchema.Type;

export const AWSLinkOutputsSchema = Schema.Struct({
  LinkId: Schema.optionalKey(LinkId),
  Arn: Schema.optionalKey(Arn),
  LinkStatus: Schema.optionalKey(LinkStatus),
  CreatedTimestamp: Schema.optionalKey(CreatedTimestamp),
  UpdatedTimestamp: Schema.optionalKey(UpdatedTimestamp),
  LinkDirection: Schema.optionalKey(LinkDirection),
});

export type AWSLinkRequest = typeof AWSLinkRequestSchema.Type;

export const AWSLinkRequestSchema = ResourceInputProperties;

/**
 * The AWSLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rtbfabric"),
  resource: Schema.tag("link"),
});

/**
 * The AWSLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLinkResource<Props = AWSLinkProps> extends ResourceDeclaration<
  typeof AWSLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The LinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkId() {
    return this.readOutput(
      "LinkId",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.LinkId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LinkStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkStatus() {
    return this.readOutput(
      "LinkStatus",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.LinkStatus),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.CreatedTimestamp),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.UpdatedTimestamp),
    );
  }
  /**
   * The LinkDirection getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkDirection() {
    return this.readOutput(
      "LinkDirection",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.LinkDirection),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLinkDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLinkResource(fields);
}

/**
 * The AWSLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLink = Effect.fn("AWSLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLinkResourceTypeSchema, {
    propsSchema: AWSLinkPropsSchema,
    requestSchema: AWSLinkRequestSchema,
    outputsSchema: AWSLinkOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLinkResource = createAWSLinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
