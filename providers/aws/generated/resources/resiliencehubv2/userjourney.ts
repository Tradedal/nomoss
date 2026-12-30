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
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 _\\-]{1,59}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,255}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  SystemIdentifier: Schema.String.annotate({
    description: "The system ARN or system ID that owns this user journey.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Name: Schema.String.annotate({
    description: "The name of the user journey.",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the user journey.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  PolicyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the resilience policy to associate with this user journey.",
    }).check(resourcePattern_2),
  ),
});

export type AWSUserJourneyProps = typeof AWSUserJourneyPropsSchema.Type;

export const AWSUserJourneyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "resiliencehubv2",
    resource: "userjourney",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SystemIdentifier"], ["Name"]],
    },
    primaryIdentifier: [
      "/properties/SystemIdentifier",
      "/properties/UserJourneyId",
    ],
  },
);

export const AWSUserJourneyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserJourneyResourceSchema,
);

export type AWSUserJourneyOutputs = typeof AWSUserJourneyOutputsSchema.Type;

export const AWSUserJourneyOutputsSchema = Schema.Struct({
  UserJourneyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The server-generated user journey ID.",
    }).check(resourcePattern_3),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the user journey was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the user journey was last updated.",
      format: "date-time",
    }),
  ),
  SystemIdentifier: Schema.String.annotate({
    description: "The system ARN or system ID that owns this user journey.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
});

export type AWSUserJourneyRequest = typeof AWSUserJourneyRequestSchema.Type;

export const AWSUserJourneyRequestSchema = ResourceInputProperties;

/**
 * The AWSUserJourneyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserJourneyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehubv2"),
  resource: Schema.tag("userjourney"),
});

/**
 * The AWSUserJourneyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserJourneyResource<
  Props = AWSUserJourneyProps,
> extends ResourceDeclaration<
  typeof AWSUserJourneyResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserJourneyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserJourneyId() {
    return this.readOutput(
      "UserJourneyId",
      Schema.requiredKey(AWSUserJourneyOutputsSchema.fields.UserJourneyId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSUserJourneyOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSUserJourneyOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The SystemIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SystemIdentifier() {
    return this.readOutput(
      "SystemIdentifier",
      AWSUserJourneyOutputsSchema.fields.SystemIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserJourneyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserJourneyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserJourneyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserJourneyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserJourneyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserJourneyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserJourneyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserJourneyResource(fields);
}

/**
 * The AWSUserJourney function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserJourney = Effect.fn("AWSUserJourney")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserJourneyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserJourneyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserJourneyResourceTypeSchema,
    {
      propsSchema: AWSUserJourneyPropsSchema,
      requestSchema: AWSUserJourneyRequestSchema,
      outputsSchema: AWSUserJourneyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserJourneyResource = createAWSUserJourneyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
