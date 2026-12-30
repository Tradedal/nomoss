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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const InstanceId = Schema.String.annotate({
  description: "Amazon Connect instance identifier",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    identifier: "InstanceId",
  }),
);

const IntegrationArn = Schema.String.annotate({
  description: "ARN of Integration being associated with the instance",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(140).annotate({
    expected: "a string with at most 140 code points",
    identifier: "IntegrationArn",
  }),
);

const IntegrationType = Schema.Literals([
  "LEX_BOT",
  "LAMBDA_FUNCTION",
  "APPLICATION",
  "CASES_DOMAIN",
  "WISDOM_ASSISTANT",
  "WISDOM_KNOWLEDGE_BASE",
  "WISDOM_QUICK_RESPONSES",
  "FILE_SCANNER",
  "MESSAGE_PROCESSOR",
  "Q_MESSAGE_TEMPLATES",
  "SES_IDENTITY",
]).annotate({
  description:
    "Specifies the integration type to be associated with the instance",
  identifier: "IntegrationType",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "The tags used to organize, track, or control access for this resource.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const IntegrationAssociationId = Schema.String.annotate({
  description: "Identifier of the association with Connect Instance",
  identifier: "IntegrationAssociationId",
});

export type AWSIntegrationAssociationProps =
  typeof AWSIntegrationAssociationPropsSchema.Type;

export const AWSIntegrationAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "integrationassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"], ["IntegrationArn"], ["IntegrationType"]],
    },
    primaryIdentifier: [
      "/properties/InstanceId",
      "/properties/IntegrationType",
      "/properties/IntegrationArn",
    ],
  });

export const AWSIntegrationAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceId: Schema.Union([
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
      InstanceId,
    ]),
    IntegrationArn: IntegrationArn,
    IntegrationType: IntegrationType,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSIntegrationAssociationResourceSchema,
);

export type AWSIntegrationAssociationOutputs =
  typeof AWSIntegrationAssociationOutputsSchema.Type;

export const AWSIntegrationAssociationOutputsSchema = Schema.Struct({
  IntegrationAssociationId: Schema.optionalKey(IntegrationAssociationId),
  InstanceId: InstanceId,
  IntegrationType: IntegrationType,
  IntegrationArn: IntegrationArn,
});

export type AWSIntegrationAssociationRequest =
  typeof AWSIntegrationAssociationRequestSchema.Type;

export const AWSIntegrationAssociationRequestSchema = Schema.Struct({
  InstanceId: InstanceId,
  IntegrationArn: IntegrationArn,
  IntegrationType: IntegrationType,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSIntegrationAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("integrationassociation"),
});

/**
 * The AWSIntegrationAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationAssociationResource<
  Props = AWSIntegrationAssociationProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IntegrationAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationAssociationId() {
    return this.readOutput(
      "IntegrationAssociationId",
      Schema.requiredKey(
        AWSIntegrationAssociationOutputsSchema.fields.IntegrationAssociationId,
      ),
    );
  }
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSIntegrationAssociationOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The IntegrationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationType() {
    return this.readOutput(
      "IntegrationType",
      AWSIntegrationAssociationOutputsSchema.fields.IntegrationType,
    );
  }
  /**
   * The IntegrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationArn() {
    return this.readOutput(
      "IntegrationArn",
      AWSIntegrationAssociationOutputsSchema.fields.IntegrationArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIntegrationAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIntegrationAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIntegrationAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntegrationAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationAssociationResource(fields);
}

/**
 * The AWSIntegrationAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegrationAssociation = Effect.fn("AWSIntegrationAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIntegrationAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSIntegrationAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIntegrationAssociationResourceTypeSchema,
      {
        propsSchema: AWSIntegrationAssociationPropsSchema,
        requestSchema: AWSIntegrationAssociationRequestSchema,
        outputsSchema: AWSIntegrationAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIntegrationAssociationResource =
      createAWSIntegrationAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
