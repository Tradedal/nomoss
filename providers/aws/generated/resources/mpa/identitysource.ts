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
    "^arn:.+:sso:::instance\\/(?:sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const IamIdentityCenter = Schema.Struct({
  InstanceArn: Schema.String.check(resourcePattern_1),
  Region: Schema.String,
  ApprovalPortalUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IamIdentityCenter" });

const IdentitySourceParameters = Schema.Struct({
  IamIdentityCenter: IamIdentityCenter,
}).annotate({ identifier: "IdentitySourceParameters" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

const ResourceInputProperties = Schema.Struct({
  IdentitySourceParameters: IdentitySourceParameters,
  Tags: Schema.optionalKey(Tags),
});

const IdentitySourceArn = Schema.String.annotate({
  identifier: "IdentitySourceArn",
});

export type AWSIdentitySourceProps = typeof AWSIdentitySourcePropsSchema.Type;

export const AWSIdentitySourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mpa",
    resource: "identitysource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["IdentitySourceParameters"],
        ["IdentitySourceParameters", "IamIdentityCenter"],
        ["IdentitySourceParameters", "IamIdentityCenter", "InstanceArn"],
        ["IdentitySourceParameters", "IamIdentityCenter", "Region"],
      ],
    },
    primaryIdentifier: ["/properties/IdentitySourceArn"],
  });

export const AWSIdentitySourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdentitySourceResourceSchema,
);

export type AWSIdentitySourceOutputs =
  typeof AWSIdentitySourceOutputsSchema.Type;

export const AWSIdentitySourceOutputsSchema = Schema.Struct({
  IdentitySourceArn: Schema.optionalKey(IdentitySourceArn),
  IdentitySourceType: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Status: Schema.optionalKey(Schema.String),
  StatusCode: Schema.optionalKey(Schema.String),
  StatusMessage: Schema.optionalKey(Schema.String),
});

export type AWSIdentitySourceRequest =
  typeof AWSIdentitySourceRequestSchema.Type;

export const AWSIdentitySourceRequestSchema = ResourceInputProperties;

/**
 * The AWSIdentitySourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentitySourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mpa"),
  resource: Schema.tag("identitysource"),
});

/**
 * The AWSIdentitySourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentitySourceResource<
  Props = AWSIdentitySourceProps,
> extends ResourceDeclaration<
  typeof AWSIdentitySourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentitySourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentitySourceArn() {
    return this.readOutput(
      "IdentitySourceArn",
      Schema.requiredKey(
        AWSIdentitySourceOutputsSchema.fields.IdentitySourceArn,
      ),
    );
  }
  /**
   * The IdentitySourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentitySourceType() {
    return this.readOutput(
      "IdentitySourceType",
      Schema.requiredKey(
        AWSIdentitySourceOutputsSchema.fields.IdentitySourceType,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSIdentitySourceOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSIdentitySourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusCode() {
    return this.readOutput(
      "StatusCode",
      Schema.requiredKey(AWSIdentitySourceOutputsSchema.fields.StatusCode),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSIdentitySourceOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdentitySourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdentitySourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdentitySourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentitySourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentitySourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentitySourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentitySourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentitySourceResource(fields);
}

/**
 * The AWSIdentitySource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentitySource = Effect.fn("AWSIdentitySource")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdentitySourceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIdentitySourcePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdentitySourceResourceTypeSchema,
      {
        propsSchema: AWSIdentitySourcePropsSchema,
        requestSchema: AWSIdentitySourceRequestSchema,
        outputsSchema: AWSIdentitySourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdentitySourceResource =
      createAWSIdentitySourceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
