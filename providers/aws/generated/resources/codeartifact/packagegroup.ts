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
  new globalThis.RegExp("^([a-z][a-z0-9\\-]{0,48}[a-z0-9])$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const RestrictionType = Schema.Struct({
  RestrictionMode: Schema.Literals([
    "ALLOW",
    "BLOCK",
    "ALLOW_SPECIFIC_REPOSITORIES",
    "INHERIT",
  ]),
  Repositories: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "RestrictionType" });

const Restrictions = Schema.Struct({
  Publish: Schema.optionalKey(RestrictionType),
  ExternalUpstream: Schema.optionalKey(RestrictionType),
  InternalUpstream: Schema.optionalKey(RestrictionType),
}).annotate({ identifier: "Restrictions" });

const OriginConfiguration = Schema.Struct({
  Restrictions: Restrictions,
}).annotate({ identifier: "OriginConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The name of the domain that contains the package group.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_1,
  ),
  DomainOwner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The 12-digit account ID of the AWS account that owns the domain.",
    }).check(resourcePattern_2),
  ),
  Pattern: Schema.String.annotate({
    description: "The package group pattern that is used to gather packages.",
  }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(520)),
  ContactInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact info of the package group.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The text description of the package group.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  OriginConfiguration: Schema.optionalKey(OriginConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to the package group.",
    }),
  ),
});

export type AWSPackageGroupProps = typeof AWSPackageGroupPropsSchema.Type;

export const AWSPackageGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codeartifact",
    resource: "packagegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["Pattern"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSPackageGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPackageGroupResourceSchema,
);

export type AWSPackageGroupOutputs = typeof AWSPackageGroupOutputsSchema.Type;

export const AWSPackageGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the package group.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSPackageGroupRequest = typeof AWSPackageGroupRequestSchema.Type;

export const AWSPackageGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSPackageGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPackageGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codeartifact"),
  resource: Schema.tag("packagegroup"),
});

/**
 * The AWSPackageGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPackageGroupResource<
  Props = AWSPackageGroupProps,
> extends ResourceDeclaration<
  typeof AWSPackageGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPackageGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPackageGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPackageGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPackageGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPackageGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPackageGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPackageGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPackageGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPackageGroupResource(fields);
}

/**
 * The AWSPackageGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPackageGroup = Effect.fn("AWSPackageGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPackageGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPackageGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPackageGroupResourceTypeSchema,
    {
      propsSchema: AWSPackageGroupPropsSchema,
      requestSchema: AWSPackageGroupRequestSchema,
      outputsSchema: AWSPackageGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPackageGroupResource = createAWSPackageGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
