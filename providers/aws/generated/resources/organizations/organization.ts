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
  new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[^\\s@]+@[^\\s@]+\\.[^\\s@]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^r-[0-9a-z]{4,32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  FeatureSet: Schema.optionalKey(
    Schema.Literals(["ALL", "CONSOLIDATED_BILLING"]).annotate({
      description:
        "Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.",
    }),
  ),
});

export type AWSOrganizationProps = typeof AWSOrganizationPropsSchema.Type;

export const AWSOrganizationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "organizations",
    resource: "organization",
    operation: "create",
    stateSecretOutputKeys: ["ManagementAccountEmail"],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOrganizationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOrganizationResourceSchema,
);

export type AWSOrganizationOutputs = typeof AWSOrganizationOutputsSchema.Type;

export const AWSOrganizationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier (ID) of an organization.",
    }).check(resourcePattern_1),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of an organization.",
    }).check(resourcePattern_2),
  ),
  ManagementAccountArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.",
    }).check(resourcePattern_3),
  ),
  ManagementAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier (ID) of the management account of an organization.",
    }).check(resourcePattern_4),
  ),
  ManagementAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email address that is associated with the AWS account that is designated as the management account for the organization.",
    }).check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
  RootId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier (ID) for the root.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_6),
  ),
});

export type AWSOrganizationRequest = typeof AWSOrganizationRequestSchema.Type;

export const AWSOrganizationRequestSchema = ResourceInputProperties;

/**
 * The AWSOrganizationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("organizations"),
  resource: Schema.tag("organization"),
});

/**
 * The AWSOrganizationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationResource<
  Props = AWSOrganizationProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOrganizationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOrganizationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ManagementAccountArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagementAccountArn() {
    return this.readOutput(
      "ManagementAccountArn",
      Schema.requiredKey(
        AWSOrganizationOutputsSchema.fields.ManagementAccountArn,
      ),
    );
  }
  /**
   * The ManagementAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagementAccountId() {
    return this.readOutput(
      "ManagementAccountId",
      Schema.requiredKey(
        AWSOrganizationOutputsSchema.fields.ManagementAccountId,
      ),
    );
  }
  /**
   * The ManagementAccountEmail getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagementAccountEmail() {
    return this.readOutput(
      "ManagementAccountEmail",
      Schema.requiredKey(
        AWSOrganizationOutputsSchema.fields.ManagementAccountEmail,
      ),
    );
  }
  /**
   * The RootId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RootId() {
    return this.readOutput(
      "RootId",
      Schema.requiredKey(AWSOrganizationOutputsSchema.fields.RootId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOrganizationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOrganizationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOrganizationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOrganizationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationResource(fields);
}

/**
 * The AWSOrganization function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganization = Effect.fn("AWSOrganization")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOrganizationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationResourceTypeSchema,
    {
      propsSchema: AWSOrganizationPropsSchema,
      requestSchema: AWSOrganizationRequestSchema,
      outputsSchema: AWSOrganizationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationResource = createAWSOrganizationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
