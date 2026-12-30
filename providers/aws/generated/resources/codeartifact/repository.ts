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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([A-Za-z0-9][A-Za-z0-9._\\-]{1,99})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([a-z][a-z0-9\\-]{0,48}[a-z0-9])$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "A list of external connections associated with the repository.",
});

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

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "An array of key-value pairs to apply to this resource.",
});

export type AWSRepositoryProps = typeof AWSRepositoryPropsSchema.Type;

export const AWSRepositoryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codeartifact",
  resource: "repository",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RepositoryName"], ["DomainName"], ["DomainOwner"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRepositoryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RepositoryName: Schema.String.annotate({
      description: "The name of the repository.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("codeartifact"),
            resource: Schema.Literal("domain"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the domain that contains the repository.",
      }).check(
        Schema.isMinCodePoints(2),
        Schema.isMaxCodePoints(50),
        resourcePattern_2,
      ),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A text description of the repository.",
      }).check(Schema.isMaxCodePoints(1000)),
    ),
    ExternalConnections: Schema.optionalKey(ResourceInputItems),
    Upstreams: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("codeartifact"),
                resource: Schema.Literal("repository"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RepositoryName"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "A list of upstream repositories associated with the repository.",
      }),
    ),
    PermissionsPolicyDocument: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The access control resource policy on the provided repository.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSRepositoryResourceSchema,
);

export type AWSRepositoryOutputs = typeof AWSRepositoryOutputsSchema.Type;

export const AWSRepositoryOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the repository. This is used for GetAtt",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
  DomainOwner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The 12-digit account ID of the AWS account that owns the domain.",
    }).check(resourcePattern_3),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the repository." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSRepositoryRequest = typeof AWSRepositoryRequestSchema.Type;

export const AWSRepositoryRequestSchema = Schema.Struct({
  RepositoryName: Schema.String.annotate({
    description: "The name of the repository.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  DomainName: Schema.String.annotate({
    description: "The name of the domain that contains the repository.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A text description of the repository.",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  ExternalConnections: Schema.optionalKey(ResourceInputItems),
  Upstreams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of upstream repositories associated with the repository.",
    }),
  ),
  PermissionsPolicyDocument: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The access control resource policy on the provided repository.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSRepositoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codeartifact"),
  resource: Schema.tag("repository"),
});

/**
 * The AWSRepositoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRepositoryResource<
  Props = AWSRepositoryProps,
> extends ResourceDeclaration<
  typeof AWSRepositoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Name),
    );
  }
  /**
   * The DomainOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainOwner() {
    return this.readOutput(
      "DomainOwner",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.DomainOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRepositoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRepositoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRepositoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRepositoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRepositoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRepositoryResource(fields);
}

/**
 * The AWSRepository function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRepository = Effect.fn("AWSRepository")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRepositoryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRepositoryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRepositoryResourceTypeSchema,
    {
      propsSchema: AWSRepositoryPropsSchema,
      requestSchema: AWSRepositoryRequestSchema,
      outputsSchema: AWSRepositoryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRepositoryResource = createAWSRepositoryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
