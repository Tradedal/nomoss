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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key identifier, or name, of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A custom key-value pair associated with a resource within your organization.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of tags that you want to attach to the newly created OU.",
  })
  .check(Schema.isUnique());

export type AWSOrganizationalUnitProps =
  typeof AWSOrganizationalUnitPropsSchema.Type;

export const AWSOrganizationalUnitResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "organizations",
    resource: "organizationalunit",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ParentId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOrganizationalUnitPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The friendly name of this OU.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    ParentId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("organizations"),
            resource: Schema.Literal("organization"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RootId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("organizations"),
            resource: Schema.Literal("organizationalunit"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The unique identifier (ID) of the parent root or OU that you want to create the new OU in.",
      }).check(Schema.isMaxCodePoints(100), resourcePattern_2),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSOrganizationalUnitResourceSchema,
);

export type AWSOrganizationalUnitOutputs =
  typeof AWSOrganizationalUnitOutputsSchema.Type;

export const AWSOrganizationalUnitOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of this OU.",
    }).check(resourcePattern_3),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier (ID) associated with this OU.",
    }).check(Schema.isMaxCodePoints(68), resourcePattern_4),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description: "The path in the organization where this OU exists.",
    }).check(resourcePattern_5),
  ),
});

export type AWSOrganizationalUnitRequest =
  typeof AWSOrganizationalUnitRequestSchema.Type;

export const AWSOrganizationalUnitRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The friendly name of this OU.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ParentId: Schema.String.annotate({
    description:
      "The unique identifier (ID) of the parent root or OU that you want to create the new OU in.",
  }).check(Schema.isMaxCodePoints(100), resourcePattern_2),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSOrganizationalUnitResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationalUnitResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("organizations"),
  resource: Schema.tag("organizationalunit"),
});

/**
 * The AWSOrganizationalUnitResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationalUnitResource<
  Props = AWSOrganizationalUnitProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationalUnitResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOrganizationalUnitOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOrganizationalUnitOutputsSchema.fields.Id),
    );
  }
  /**
   * The Path getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Path() {
    return this.readOutput(
      "Path",
      Schema.requiredKey(AWSOrganizationalUnitOutputsSchema.fields.Path),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOrganizationalUnitOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSOrganizationalUnitOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationalUnitDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationalUnitDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOrganizationalUnitResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationalUnitResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationalUnitResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationalUnitResource(fields);
}

/**
 * The AWSOrganizationalUnit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationalUnit = Effect.fn("AWSOrganizationalUnit")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOrganizationalUnitProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOrganizationalUnitPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOrganizationalUnitResourceTypeSchema,
      {
        propsSchema: AWSOrganizationalUnitPropsSchema,
        requestSchema: AWSOrganizationalUnitRequestSchema,
        outputsSchema: AWSOrganizationalUnitOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOrganizationalUnitResource =
      createAWSOrganizationalUnitDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
