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
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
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

const BudgetParameter = Schema.Struct({
  Type: Schema.Literals([
    "CALENDAR_DAY",
    "CALENDAR_MONTH",
    "CALENDAR_WEEK",
    "LIFETIME",
  ]),
  Budget: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  AutoRefresh: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
}).annotate({ identifier: "BudgetParameter" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An arbitrary set of tags (key-value pairs) for this cleanrooms privacy budget template.",
    }),
  ),
  AutoRefresh: Schema.Literals(["CALENDAR_MONTH", "NONE"]),
  PrivacyBudgetType: Schema.Literals(["DIFFERENTIAL_PRIVACY", "ACCESS_BUDGET"]),
  Parameters: Schema.Struct({
    Epsilon: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(20),
      ),
    ),
    UsersNoisePerQuery: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(100),
      ),
    ),
    BudgetParameters: Schema.optionalKey(
      Schema.Array(BudgetParameter).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(2),
      ),
    ),
    ResourceArn: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(200)),
    ),
  }),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
});

export type AWSPrivacyBudgetTemplateProps =
  typeof AWSPrivacyBudgetTemplatePropsSchema.Type;

export const AWSPrivacyBudgetTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "privacybudgettemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["MembershipIdentifier"],
        ["PrivacyBudgetType"],
        ["AutoRefresh"],
        ["Parameters", "ResourceArn"],
      ],
    },
    primaryIdentifier: [
      "/properties/PrivacyBudgetTemplateIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSPrivacyBudgetTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrivacyBudgetTemplateResourceSchema,
);

export type AWSPrivacyBudgetTemplateOutputs =
  typeof AWSPrivacyBudgetTemplateOutputsSchema.Type;

export const AWSPrivacyBudgetTemplateOutputsSchema = Schema.Struct({
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  PrivacyBudgetTemplateIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(200))),
  MembershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
});

export type AWSPrivacyBudgetTemplateRequest =
  typeof AWSPrivacyBudgetTemplateRequestSchema.Type;

export const AWSPrivacyBudgetTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSPrivacyBudgetTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrivacyBudgetTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("privacybudgettemplate"),
});

/**
 * The AWSPrivacyBudgetTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrivacyBudgetTemplateResource<
  Props = AWSPrivacyBudgetTemplateProps,
> extends ResourceDeclaration<
  typeof AWSPrivacyBudgetTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The CollaborationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationArn() {
    return this.readOutput(
      "CollaborationArn",
      Schema.requiredKey(
        AWSPrivacyBudgetTemplateOutputsSchema.fields.CollaborationArn,
      ),
    );
  }
  /**
   * The CollaborationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationIdentifier() {
    return this.readOutput(
      "CollaborationIdentifier",
      Schema.requiredKey(
        AWSPrivacyBudgetTemplateOutputsSchema.fields.CollaborationIdentifier,
      ),
    );
  }
  /**
   * The PrivacyBudgetTemplateIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrivacyBudgetTemplateIdentifier() {
    return this.readOutput(
      "PrivacyBudgetTemplateIdentifier",
      Schema.requiredKey(
        AWSPrivacyBudgetTemplateOutputsSchema.fields
          .PrivacyBudgetTemplateIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPrivacyBudgetTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipArn() {
    return this.readOutput(
      "MembershipArn",
      Schema.requiredKey(
        AWSPrivacyBudgetTemplateOutputsSchema.fields.MembershipArn,
      ),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      AWSPrivacyBudgetTemplateOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPrivacyBudgetTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPrivacyBudgetTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPrivacyBudgetTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrivacyBudgetTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrivacyBudgetTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrivacyBudgetTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrivacyBudgetTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrivacyBudgetTemplateResource(fields);
}

/**
 * The AWSPrivacyBudgetTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrivacyBudgetTemplate = Effect.fn("AWSPrivacyBudgetTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPrivacyBudgetTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPrivacyBudgetTemplatePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPrivacyBudgetTemplateResourceTypeSchema,
      {
        propsSchema: AWSPrivacyBudgetTemplatePropsSchema,
        requestSchema: AWSPrivacyBudgetTemplateRequestSchema,
        outputsSchema: AWSPrivacyBudgetTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPrivacyBudgetTemplateResource =
      createAWSPrivacyBudgetTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
