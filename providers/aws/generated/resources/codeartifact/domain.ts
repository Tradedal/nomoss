// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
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

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "An array of key-value pairs to apply to this resource.",
});

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codeartifact",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"], ["EncryptionKey"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.String.annotate({
      description: "The name of the domain.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(50),
      resourcePattern_1,
    ),
    PermissionsPolicyDocument: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The access control resource policy on the provided domain.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  Owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The 12-digit account ID of the AWS account that owns the domain. This field is used for GetAtt",
    }).check(resourcePattern_2),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the domain. This field is used for GetAtt",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(50),
      resourcePattern_1,
    ),
  ),
  EncryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an AWS Key Management Service (AWS KMS) key associated with a domain.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the domain." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The name of the domain.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_1,
  ),
  PermissionsPolicyDocument: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "The access control resource policy on the provided domain.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codeartifact"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The Owner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Owner() {
    return this.readOutput(
      "Owner",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Owner),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Name),
    );
  }
  /**
   * The EncryptionKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionKey() {
    return this.readOutput(
      "EncryptionKey",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.EncryptionKey),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
