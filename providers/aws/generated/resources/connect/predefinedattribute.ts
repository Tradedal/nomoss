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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Value = Schema.String.annotate({
  description: "Textual or numeric value that describes an attribute.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "Value",
  }),
);

const StringList = Schema.Array(Value)
  .annotate({ description: "Predefined attribute values of type string list." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(500).annotate({
      expected: "a value with a length of at most 500",
      identifier: "StringList",
    }),
  );

const Purpose = Schema.String.annotate({
  description:
    "A label allowing customers to categorize a predefined attribute.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "Purpose",
  }),
);

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description: "The name of the predefined attribute.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Values: Schema.optionalKey(
    Schema.Struct({ StringList: Schema.optionalKey(StringList) }).annotate({
      description: "The values of a predefined attribute.",
    }),
  ),
  Purposes: Schema.optionalKey(
    Schema.Array(Purpose)
      .annotate({
        description: "The assigned purposes of the predefined attribute.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
  AttributeConfiguration: Schema.optionalKey(
    Schema.Struct({
      EnableValueValidationOnAssociation: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Enables customers to enforce strict validation on the specific values that this predefined attribute can hold.",
        }),
      ),
      IsReadOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Allows the predefined attribute to show up and be managed in the Amazon Connect UI.",
        }),
      ),
    }).annotate({
      description:
        "Custom metadata associated to a Predefined attribute that controls how the attribute behaves when used by upstream services.",
    }),
  ),
});

export type AWSPredefinedAttributeProps =
  typeof AWSPredefinedAttributePropsSchema.Type;

export const AWSPredefinedAttributeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "predefinedattribute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["Name"]],
    },
    primaryIdentifier: ["/properties/InstanceArn", "/properties/Name"],
  });

export const AWSPredefinedAttributePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPredefinedAttributeResourceSchema,
);

export type AWSPredefinedAttributeOutputs =
  typeof AWSPredefinedAttributeOutputsSchema.Type;

export const AWSPredefinedAttributeOutputsSchema = Schema.Struct({
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "Last modified region." }).check(
      resourcePattern_2,
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: "Last modified time." }).check(
      Schema.isFinite(),
    ),
  ),
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description: "The name of the predefined attribute.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
});

export type AWSPredefinedAttributeRequest =
  typeof AWSPredefinedAttributeRequestSchema.Type;

export const AWSPredefinedAttributeRequestSchema = ResourceInputProperties;

/**
 * The AWSPredefinedAttributeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPredefinedAttributeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("predefinedattribute"),
});

/**
 * The AWSPredefinedAttributeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPredefinedAttributeResource<
  Props = AWSPredefinedAttributeProps,
> extends ResourceDeclaration<
  typeof AWSPredefinedAttributeResourceTypeSchema.Type,
  Props
> {
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(
        AWSPredefinedAttributeOutputsSchema.fields.LastModifiedRegion,
      ),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSPredefinedAttributeOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      AWSPredefinedAttributeOutputsSchema.fields.InstanceArn,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSPredefinedAttributeOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPredefinedAttributeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSPredefinedAttributeOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPredefinedAttributeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPredefinedAttributeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPredefinedAttributeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPredefinedAttributeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPredefinedAttributeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPredefinedAttributeResource(fields);
}

/**
 * The AWSPredefinedAttribute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPredefinedAttribute = Effect.fn("AWSPredefinedAttribute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPredefinedAttributeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPredefinedAttributePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPredefinedAttributeResourceTypeSchema,
      {
        propsSchema: AWSPredefinedAttributePropsSchema,
        requestSchema: AWSPredefinedAttributeRequestSchema,
        outputsSchema: AWSPredefinedAttributeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPredefinedAttributeResource =
      createAWSPredefinedAttributeDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
