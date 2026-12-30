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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:browser-profile\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z]{1,40})?$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^((aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}))?$",
    "u",
  ),
);

const BrowserProfileName = Schema.String.annotate({
  description: "The name of the browser profile.",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9_]{0,47}$",
    identifier: "BrowserProfileName",
  }),
);

const BrowserProfileDescription = Schema.String.annotate({
  description: "The description of the browser profile.",
  identifier: "BrowserProfileDescription",
});

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const BrowserProfileId = Schema.String.annotate({
  description: "The id of the browser profile.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
    identifier: "BrowserProfileId",
  }),
);

const BrowserProfileArn = Schema.String.annotate({
  description: "The ARN of a BrowserProfile resource.",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:browser-profile\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
    identifier: "BrowserProfileArn",
  }),
);

const BrowserProfileStatus = Schema.Literals([
  "READY",
  "DELETING",
  "DELETED",
  "SAVING",
]).annotate({
  description: "Status of browser profile",
  identifier: "BrowserProfileStatus",
});

const CreatedAt = Schema.String.annotate({
  description: "Timestamp when the browser profile was created.",
  format: "date-time",
  identifier: "CreatedAt",
});

const LastUpdatedAt = Schema.String.annotate({
  description: "Timestamp when the browser profile was last updated.",
  format: "date-time",
  identifier: "LastUpdatedAt",
});

const LastSavedAt = Schema.String.annotate({
  description: "Timestamp when the browser profile was last saved.",
  format: "date-time",
  identifier: "LastSavedAt",
});

const LastSavedBrowserSessionId = Schema.String.annotate({
  description: "ID of the last saved browser session.",
}).check(
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^([0-9a-zA-Z]{1,40})?$",
    identifier: "LastSavedBrowserSessionId",
  }),
);

const LastSavedBrowserId = Schema.String.annotate({
  description: "ID of the last saved browser.",
}).check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^((aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}))?$",
    identifier: "LastSavedBrowserId",
  }),
);

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSBrowserProfileProps = typeof AWSBrowserProfilePropsSchema.Type;

export const AWSBrowserProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "browserprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"]],
    },
    primaryIdentifier: ["/properties/ProfileId"],
  });

export const AWSBrowserProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: BrowserProfileName,
    Description: Schema.optionalKey(BrowserProfileDescription),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSBrowserProfileResourceSchema,
);

export type AWSBrowserProfileOutputs =
  typeof AWSBrowserProfileOutputsSchema.Type;

export const AWSBrowserProfileOutputsSchema = Schema.Struct({
  ProfileId: Schema.optionalKey(BrowserProfileId),
  ProfileArn: Schema.optionalKey(BrowserProfileArn),
  Status: Schema.optionalKey(BrowserProfileStatus),
  CreatedAt: Schema.optionalKey(CreatedAt),
  LastUpdatedAt: Schema.optionalKey(LastUpdatedAt),
  LastSavedAt: Schema.optionalKey(LastSavedAt),
  LastSavedBrowserSessionId: Schema.optionalKey(LastSavedBrowserSessionId),
  LastSavedBrowserId: Schema.optionalKey(LastSavedBrowserId),
});

export type AWSBrowserProfileRequest =
  typeof AWSBrowserProfileRequestSchema.Type;

export const AWSBrowserProfileRequestSchema = Schema.Struct({
  Name: BrowserProfileName,
  Description: Schema.optionalKey(BrowserProfileDescription),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSBrowserProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBrowserProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("browserprofile"),
});

/**
 * The AWSBrowserProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBrowserProfileResource<
  Props = AWSBrowserProfileProps,
> extends ResourceDeclaration<
  typeof AWSBrowserProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileId() {
    return this.readOutput(
      "ProfileId",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.ProfileId),
    );
  }
  /**
   * The ProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileArn() {
    return this.readOutput(
      "ProfileArn",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.ProfileArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The LastSavedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSavedAt() {
    return this.readOutput(
      "LastSavedAt",
      Schema.requiredKey(AWSBrowserProfileOutputsSchema.fields.LastSavedAt),
    );
  }
  /**
   * The LastSavedBrowserSessionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSavedBrowserSessionId() {
    return this.readOutput(
      "LastSavedBrowserSessionId",
      Schema.requiredKey(
        AWSBrowserProfileOutputsSchema.fields.LastSavedBrowserSessionId,
      ),
    );
  }
  /**
   * The LastSavedBrowserId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSavedBrowserId() {
    return this.readOutput(
      "LastSavedBrowserId",
      Schema.requiredKey(
        AWSBrowserProfileOutputsSchema.fields.LastSavedBrowserId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBrowserProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBrowserProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBrowserProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBrowserProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBrowserProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBrowserProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBrowserProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBrowserProfileResource(fields);
}

/**
 * The AWSBrowserProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBrowserProfile = Effect.fn("AWSBrowserProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBrowserProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBrowserProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBrowserProfileResourceTypeSchema,
      {
        propsSchema: AWSBrowserProfilePropsSchema,
        requestSchema: AWSBrowserProfileRequestSchema,
        outputsSchema: AWSBrowserProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBrowserProfileResource =
      createAWSBrowserProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
