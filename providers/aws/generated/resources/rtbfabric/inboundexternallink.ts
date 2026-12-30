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
  new globalThis.RegExp("^link-[a-z0-9-]{1,25}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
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

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(Tags),
  GatewayId: GatewayId,
  LinkAttributes: Schema.optionalKey(LinkAttributes),
  LinkLogSettings: LinkLogSettings,
});

const LinkId = Schema.String.check(
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^link-[a-z0-9-]{1,25}$",
    identifier: "LinkId",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+\\/link\\/[a-zA-Z0-9-]+$",
    identifier: "Arn",
  }),
);

const DomainName = Schema.String.check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
    identifier: "DomainName",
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

export type AWSInboundExternalLinkProps =
  typeof AWSInboundExternalLinkPropsSchema.Type;

export const AWSInboundExternalLinkResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rtbfabric",
    resource: "inboundexternallink",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSInboundExternalLinkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInboundExternalLinkResourceSchema,
);

export type AWSInboundExternalLinkOutputs =
  typeof AWSInboundExternalLinkOutputsSchema.Type;

export const AWSInboundExternalLinkOutputsSchema = Schema.Struct({
  LinkId: Schema.optionalKey(LinkId),
  Arn: Schema.optionalKey(Arn),
  DomainName: Schema.optionalKey(DomainName),
  LinkStatus: Schema.optionalKey(LinkStatus),
  CreatedTimestamp: Schema.optionalKey(CreatedTimestamp),
  UpdatedTimestamp: Schema.optionalKey(UpdatedTimestamp),
});

export type AWSInboundExternalLinkRequest =
  typeof AWSInboundExternalLinkRequestSchema.Type;

export const AWSInboundExternalLinkRequestSchema = ResourceInputProperties;

/**
 * The AWSInboundExternalLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInboundExternalLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rtbfabric"),
  resource: Schema.tag("inboundexternallink"),
});

/**
 * The AWSInboundExternalLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInboundExternalLinkResource<
  Props = AWSInboundExternalLinkProps,
> extends ResourceDeclaration<
  typeof AWSInboundExternalLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The LinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkId() {
    return this.readOutput(
      "LinkId",
      Schema.requiredKey(AWSInboundExternalLinkOutputsSchema.fields.LinkId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInboundExternalLinkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(AWSInboundExternalLinkOutputsSchema.fields.DomainName),
    );
  }
  /**
   * The LinkStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkStatus() {
    return this.readOutput(
      "LinkStatus",
      Schema.requiredKey(AWSInboundExternalLinkOutputsSchema.fields.LinkStatus),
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
        AWSInboundExternalLinkOutputsSchema.fields.CreatedTimestamp,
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
        AWSInboundExternalLinkOutputsSchema.fields.UpdatedTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInboundExternalLinkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInboundExternalLinkOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInboundExternalLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInboundExternalLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInboundExternalLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInboundExternalLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInboundExternalLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInboundExternalLinkResource(fields);
}

/**
 * The AWSInboundExternalLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInboundExternalLink = Effect.fn("AWSInboundExternalLink")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInboundExternalLinkProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInboundExternalLinkPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInboundExternalLinkResourceTypeSchema,
      {
        propsSchema: AWSInboundExternalLinkPropsSchema,
        requestSchema: AWSInboundExternalLinkRequestSchema,
        outputsSchema: AWSInboundExternalLinkOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInboundExternalLinkResource =
      createAWSInboundExternalLinkDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
