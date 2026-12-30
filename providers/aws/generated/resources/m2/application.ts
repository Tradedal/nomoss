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
  new globalThis.RegExp("^\\S{1,2000}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]|):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,80}$", "u"),
);

const Definition = Schema.Union(
  [
    Schema.Struct({
      S3Location: Schema.String.check(resourcePattern_1),
    }).annotate({ title: "S3Location" }),
    Schema.Struct({
      Content: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(65000),
      ),
    }).annotate({ title: "Content" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Definition" });

const EngineType = Schema.Literals(["microfocus", "bluage"]).annotate({
  identifier: "EngineType",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "TagMap",
  }),
);

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "TagMap_1",
  }),
);

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "m2",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EngineType"], ["Name"], ["KmsKeyId"], ["RoleArn"]],
    },
    primaryIdentifier: ["/properties/ApplicationArn"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Definition: Schema.optionalKey(Definition),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(500)),
    ),
    EngineType: EngineType,
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting application-related resources.",
      }).check(Schema.isMaxCodePoints(2048)),
    ),
    Name: Schema.String.check(resourcePattern_3),
    RoleArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  ApplicationId: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  Definition: Schema.optionalKey(Definition),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500)),
  ),
  EngineType: EngineType,
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting application-related resources.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.String.check(resourcePattern_3),
  RoleArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("m2"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationArn),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
