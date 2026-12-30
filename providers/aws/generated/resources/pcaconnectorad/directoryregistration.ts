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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:directory-registration(\\/[\\w-]+)$",
    "u",
  ),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "Tags" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "Tags_1" });

export type AWSDirectoryRegistrationProps =
  typeof AWSDirectoryRegistrationPropsSchema.Type;

export const AWSDirectoryRegistrationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pcaconnectorad",
    resource: "directoryregistration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DirectoryId"]],
    },
    primaryIdentifier: ["/properties/DirectoryRegistrationArn"],
  });

export const AWSDirectoryRegistrationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DirectoryId: Schema.String.check(resourcePattern_2),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSDirectoryRegistrationResourceSchema,
);

export type AWSDirectoryRegistrationOutputs =
  typeof AWSDirectoryRegistrationOutputsSchema.Type;

export const AWSDirectoryRegistrationOutputsSchema = Schema.Struct({
  DirectoryRegistrationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_3,
    ),
  ),
});

export type AWSDirectoryRegistrationRequest =
  typeof AWSDirectoryRegistrationRequestSchema.Type;

export const AWSDirectoryRegistrationRequestSchema = Schema.Struct({
  DirectoryId: Schema.String.check(resourcePattern_2),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSDirectoryRegistrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDirectoryRegistrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcaconnectorad"),
  resource: Schema.tag("directoryregistration"),
});

/**
 * The AWSDirectoryRegistrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDirectoryRegistrationResource<
  Props = AWSDirectoryRegistrationProps,
> extends ResourceDeclaration<
  typeof AWSDirectoryRegistrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The DirectoryRegistrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectoryRegistrationArn() {
    return this.readOutput(
      "DirectoryRegistrationArn",
      Schema.requiredKey(
        AWSDirectoryRegistrationOutputsSchema.fields.DirectoryRegistrationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDirectoryRegistrationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDirectoryRegistrationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDirectoryRegistrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDirectoryRegistrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDirectoryRegistrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDirectoryRegistrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDirectoryRegistrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDirectoryRegistrationResource(fields);
}

/**
 * The AWSDirectoryRegistration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDirectoryRegistration = Effect.fn("AWSDirectoryRegistration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDirectoryRegistrationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDirectoryRegistrationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDirectoryRegistrationResourceTypeSchema,
      {
        propsSchema: AWSDirectoryRegistrationPropsSchema,
        requestSchema: AWSDirectoryRegistrationRequestSchema,
        outputsSchema: AWSDirectoryRegistrationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDirectoryRegistrationResource =
      createAWSDirectoryRegistrationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
