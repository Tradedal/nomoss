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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(SECURITY_CONTROL|STANDARD_CONTROL)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
      }).check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSHubProps = typeof AWSHubPropsSchema.Type;

export const AWSHubResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securityhub",
  resource: "hub",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ARN"],
});

export const AWSHubPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EnableDefaultStandards: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to enable the security standards that Security Hub has designated as automatically enabled.",
      }),
    ),
    ControlFindingGenerator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to SECURITY_CONTROL, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.  If the value for this field is set to STANDARD_CONTROL, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.",
      }).check(resourcePattern_2),
    ),
    AutoEnableControls: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to automatically enable new controls when they are added to standards that are enabled",
      }),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSHubResourceSchema,
);

export type AWSHubOutputs = typeof AWSHubOutputsSchema.Type;

export const AWSHubOutputsSchema = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "An ARN is automatically created for the customer.",
    }).check(resourcePattern_3),
  ),
  SubscribedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when Security Hub was enabled in the account.",
    }),
  ),
});

export type AWSHubRequest = typeof AWSHubRequestSchema.Type;

export const AWSHubRequestSchema = Schema.Struct({
  EnableDefaultStandards: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to enable the security standards that Security Hub has designated as automatically enabled.",
    }),
  ),
  ControlFindingGenerator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to SECURITY_CONTROL, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.  If the value for this field is set to STANDARD_CONTROL, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.",
    }).check(resourcePattern_2),
  ),
  AutoEnableControls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to automatically enable new controls when they are added to standards that are enabled",
    }),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSHubResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHubResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("hub"),
});

/**
 * The AWSHubResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHubResource<Props = AWSHubProps> extends ResourceDeclaration<
  typeof AWSHubResourceTypeSchema.Type,
  Props
> {
  /**
   * The ARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ARN() {
    return this.readOutput(
      "ARN",
      Schema.requiredKey(AWSHubOutputsSchema.fields.ARN),
    );
  }
  /**
   * The SubscribedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscribedAt() {
    return this.readOutput(
      "SubscribedAt",
      Schema.requiredKey(AWSHubOutputsSchema.fields.SubscribedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHubOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSHubOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHubDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHubDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSHubResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHubResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHubResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHubResource(fields);
}

/**
 * The AWSHub function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHub = Effect.fn("AWSHub")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHubProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHubPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSHubResourceTypeSchema, {
    propsSchema: AWSHubPropsSchema,
    requestSchema: AWSHubRequestSchema,
    outputsSchema: AWSHubOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSHubResource = createAWSHubDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
