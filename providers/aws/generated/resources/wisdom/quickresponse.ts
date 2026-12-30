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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(application\\/x\\.quickresponse;format=(plain|markdown))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const ChannelType = Schema.Literals(["Chat", "Email"]).annotate({
  identifier: "ChannelType",
});

const QuickResponseContentProvider = Schema.Struct({
  Content: Schema.optionalKey(
    Schema.String.annotate({
      description: "The content of the quick response.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({
  description: "The container of quick response content.",
  identifier: "QuickResponseContentProvider",
});

const GroupingValue = Schema.String.annotate({
  description: "The value that define the group of Amazon Q in Connect users.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "GroupingValue",
  }),
);

const GroupingConfiguration = Schema.Struct({
  Criteria: Schema.String.annotate({
    description: "The criteria used for grouping Amazon Q in Connect users.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Values: Schema.Array(GroupingValue)
    .annotate({
      description:
        "The list of values that define different groups of Amazon Q in Connect users.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "The configuration information of the user groups that the quick response is accessible to.",
  identifier: "GroupingConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The media type of the quick response content.\n- Use application/x.quickresponse;format=plain for quick response written in plain text.\n- Use application/x.quickresponse;format=markdown for quick response written in richtext.",
    }).check(resourcePattern_2),
  ),
  KnowledgeBaseArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the knowledge base.",
  }).check(resourcePattern_3),
  Name: Schema.String.annotate({
    description: "The name of the quick response.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Channels: Schema.optionalKey(
    Schema.Array(ChannelType).annotate({
      description:
        "The Amazon Connect contact channels this quick response applies to.",
    }),
  ),
  Content: QuickResponseContentProvider,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the quick response.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  GroupingConfiguration: Schema.optionalKey(GroupingConfiguration),
  IsActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the quick response is active.",
    }),
  ),
  Language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language code value for the language in which the quick response is written. The supported language codes include de_DE, en_US, es_ES, fr_FR, id_ID, it_IT, ja_JP, ko_KR, pt_BR, zh_CN, zh_TW",
    }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(5)),
  ),
  ShortcutKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The shortcut key of the quick response. The value should be unique across the knowledge base.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const Status = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "CREATED",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
  "DELETED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
]).annotate({
  description: "The status of the quick response data.",
  identifier: "Status",
});

const QuickResponseContents = Schema.Struct({
  Markdown: Schema.optionalKey(QuickResponseContentProvider),
  PlainText: Schema.optionalKey(QuickResponseContentProvider),
}).annotate({
  description:
    "The content of the quick response stored in different media types.",
  identifier: "QuickResponseContents",
});

export type AWSQuickResponseProps = typeof AWSQuickResponsePropsSchema.Type;

export const AWSQuickResponseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "quickresponse",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KnowledgeBaseArn"]],
    },
    primaryIdentifier: ["/properties/QuickResponseArn"],
  });

export const AWSQuickResponsePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSQuickResponseResourceSchema,
);

export type AWSQuickResponseOutputs = typeof AWSQuickResponseOutputsSchema.Type;

export const AWSQuickResponseOutputsSchema = Schema.Struct({
  QuickResponseId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the quick response.",
    }).check(resourcePattern_4),
  ),
  QuickResponseArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the quick response.",
    }).check(resourcePattern_3),
  ),
  Status: Schema.optionalKey(Status),
  Contents: Schema.optionalKey(QuickResponseContents),
});

export type AWSQuickResponseRequest = typeof AWSQuickResponseRequestSchema.Type;

export const AWSQuickResponseRequestSchema = ResourceInputProperties;

/**
 * The AWSQuickResponseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQuickResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("quickresponse"),
});

/**
 * The AWSQuickResponseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQuickResponseResource<
  Props = AWSQuickResponseProps,
> extends ResourceDeclaration<
  typeof AWSQuickResponseResourceTypeSchema.Type,
  Props
> {
  /**
   * The QuickResponseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QuickResponseId() {
    return this.readOutput(
      "QuickResponseId",
      Schema.requiredKey(AWSQuickResponseOutputsSchema.fields.QuickResponseId),
    );
  }
  /**
   * The QuickResponseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QuickResponseArn() {
    return this.readOutput(
      "QuickResponseArn",
      Schema.requiredKey(AWSQuickResponseOutputsSchema.fields.QuickResponseArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSQuickResponseOutputsSchema.fields.Status),
    );
  }
  /**
   * The Contents getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Contents() {
    return this.readOutput(
      "Contents",
      Schema.requiredKey(AWSQuickResponseOutputsSchema.fields.Contents),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQuickResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQuickResponseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQuickResponseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQuickResponseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQuickResponseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQuickResponseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQuickResponseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQuickResponseResource(fields);
}

/**
 * The AWSQuickResponse function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQuickResponse = Effect.fn("AWSQuickResponse")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQuickResponseProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSQuickResponsePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQuickResponseResourceTypeSchema,
      {
        propsSchema: AWSQuickResponsePropsSchema,
        requestSchema: AWSQuickResponseRequestSchema,
        outputsSchema: AWSQuickResponseOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQuickResponseResource =
      createAWSQuickResponseDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
