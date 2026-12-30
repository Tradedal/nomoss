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
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("\\w+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9]{26}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\-:/]+", "u"),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "Tags",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "Tags_1",
  }),
);

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "servicecatalogappregistry",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the application. ",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the application. ",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the application. ",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  ApplicationTagKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the AWS application tag, which is awsApplication. Applications created before 11/13/2023 or applications without the AWS application tag resource group return no value.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  ApplicationTagValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the AWS application tag, which is the identifier of an associated resource. Applications created before 11/13/2023 or applications without the AWS application tag resource group return no value. ",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_5),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the application. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the application. ",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(Tags_1),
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
  service: Schema.tag("servicecatalogappregistry"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationName),
    );
  }
  /**
   * The ApplicationTagKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationTagKey() {
    return this.readOutput(
      "ApplicationTagKey",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationTagKey),
    );
  }
  /**
   * The ApplicationTagValue getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationTagValue() {
    return this.readOutput(
      "ApplicationTagValue",
      Schema.requiredKey(
        AWSApplicationOutputsSchema.fields.ApplicationTagValue,
      ),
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
