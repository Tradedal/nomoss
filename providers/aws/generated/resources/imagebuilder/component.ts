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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ResourceInputAlternatives = Schema.Literals([
  "Windows",
  "Linux",
  "macOS",
]).annotate({ description: "The platform of the component." });

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "The operating system (OS) version supported by the component.",
});

const LatestVersion = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest version ARN of the created component.",
    }),
  ),
  Major: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created component, with the same major version.",
    }),
  ),
  Minor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created component, with the same minor version.",
    }),
  ),
  Patch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created component, with the same patch version.",
    }),
  ),
}).annotate({
  description: "The latest version references of the component.",
  identifier: "LatestVersion",
});

export type AWSComponentProps = typeof AWSComponentPropsSchema.Type;

export const AWSComponentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "imagebuilder",
  resource: "component",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Version"],
      ["ChangeDescription"],
      ["Description"],
      ["Platform"],
      ["Data"],
      ["Uri"],
      ["KmsKeyId"],
      ["SupportedOsVersions"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSComponentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "The name of the component." }),
    Version: Schema.String.annotate({
      description: "The version of the component.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the component.",
      }),
    ),
    ChangeDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "The change description of the component.",
      }),
    ),
    Platform: ResourceInputAlternatives,
    Data: Schema.optionalKey(
      Schema.String.annotate({
        description: "The data of the component.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(16000)),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The KMS key identifier used to encrypt the component.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "The tags associated with the component." }),
    ),
    Uri: Schema.optionalKey(
      Schema.String.annotate({ description: "The uri of the component." }),
    ),
    SupportedOsVersions: Schema.optionalKey(ResourceInputItems),
  }),
  AWSComponentResourceSchema,
);

export type AWSComponentOutputs = typeof AWSComponentOutputsSchema.Type;

export const AWSComponentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the component.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["BUILD", "TEST"]).annotate({
      description:
        "The type of the component denotes whether the component is used to build the image or only to test it. ",
    }),
  ),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The encryption status of the component.",
    }),
  ),
  LatestVersion: Schema.optionalKey(LatestVersion),
});

export type AWSComponentRequest = typeof AWSComponentRequestSchema.Type;

export const AWSComponentRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the component." }),
  Version: Schema.String.annotate({
    description: "The version of the component.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the component.",
    }),
  ),
  ChangeDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The change description of the component.",
    }),
  ),
  Platform: ResourceInputAlternatives,
  Data: Schema.optionalKey(
    Schema.String.annotate({ description: "The data of the component." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16000),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key identifier used to encrypt the component.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags associated with the component." }),
  ),
  Uri: Schema.optionalKey(
    Schema.String.annotate({ description: "The uri of the component." }),
  ),
  SupportedOsVersions: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSComponentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComponentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("component"),
});

/**
 * The AWSComponentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComponentResource<
  Props = AWSComponentProps,
> extends ResourceDeclaration<
  typeof AWSComponentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.Type),
    );
  }
  /**
   * The Encrypted getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Encrypted() {
    return this.readOutput(
      "Encrypted",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.Encrypted),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComponentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComponentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComponentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComponentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComponentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComponentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComponentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComponentResource(fields);
}

/**
 * The AWSComponent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComponent = Effect.fn("AWSComponent")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSComponentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSComponentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSComponentResourceTypeSchema,
    {
      propsSchema: AWSComponentPropsSchema,
      requestSchema: AWSComponentRequestSchema,
      outputsSchema: AWSComponentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSComponentResource = createAWSComponentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
