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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "ACTIVE",
  "ARCHIVED",
]).annotate({ description: "The state of the contact flow." });

const ResourceInputAlternatives_1 = Schema.Literals([
  "CONTACT_FLOW",
  "CUSTOMER_QUEUE",
  "CUSTOMER_HOLD",
  "CUSTOMER_WHISPER",
  "AGENT_HOLD",
  "AGENT_WHISPER",
  "OUTBOUND_WHISPER",
  "AGENT_TRANSFER",
  "QUEUE_TRANSFER",
  "CAMPAIGN",
]).annotate({ description: "The type of the contact flow." });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. . You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSContactFlowProps = typeof AWSContactFlowPropsSchema.Type;

export const AWSContactFlowResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "connect",
    resource: "contactflow",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Type"]],
    },
    primaryIdentifier: ["/properties/ContactFlowArn"],
  },
);

export const AWSContactFlowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of the Amazon Connect instance (ARN).",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the contact flow.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    Content: Schema.String.annotate({
      description: "The content of the contact flow in JSON format.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the contact flow.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    State: Schema.optionalKey(ResourceInputAlternatives),
    Type: ResourceInputAlternatives_1,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSContactFlowResourceSchema,
);

export type AWSContactFlowOutputs = typeof AWSContactFlowOutputsSchema.Type;

export const AWSContactFlowOutputsSchema = Schema.Struct({
  ContactFlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow (ARN).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_3,
    ),
  ),
});

export type AWSContactFlowRequest = typeof AWSContactFlowRequestSchema.Type;

export const AWSContactFlowRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance (ARN).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Name: Schema.String.annotate({
    description: "The name of the contact flow.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Content: Schema.String.annotate({
    description: "The content of the contact flow in JSON format.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the contact flow.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  State: Schema.optionalKey(ResourceInputAlternatives),
  Type: ResourceInputAlternatives_1,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSContactFlowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactFlowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("contactflow"),
});

/**
 * The AWSContactFlowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactFlowResource<
  Props = AWSContactFlowProps,
> extends ResourceDeclaration<
  typeof AWSContactFlowResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactFlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactFlowArn() {
    return this.readOutput(
      "ContactFlowArn",
      Schema.requiredKey(AWSContactFlowOutputsSchema.fields.ContactFlowArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactFlowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContactFlowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContactFlowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactFlowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactFlowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactFlowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactFlowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactFlowResource(fields);
}

/**
 * The AWSContactFlow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactFlow = Effect.fn("AWSContactFlow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContactFlowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSContactFlowPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContactFlowResourceTypeSchema,
    {
      propsSchema: AWSContactFlowPropsSchema,
      requestSchema: AWSContactFlowRequestSchema,
      outputsSchema: AWSContactFlowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContactFlowResource = createAWSContactFlowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
