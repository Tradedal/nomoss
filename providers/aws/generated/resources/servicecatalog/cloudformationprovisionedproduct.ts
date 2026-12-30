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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-([a-z]+-)+[1-9]", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9]{1,64}$", "u"),
);

const ProvisioningParameter = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  Value: Schema.String.check(Schema.isMaxCodePoints(4096)),
}).annotate({ identifier: "ProvisioningParameter" });

const ProvisioningPreferences = Schema.Struct({
  StackSetAccounts: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1)).check(
      Schema.isUnique(),
    ),
  ),
  StackSetFailureToleranceCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  StackSetFailureTolerancePercentage: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  StackSetMaxConcurrencyCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  StackSetMaxConcurrencyPercentage: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  StackSetOperationType: Schema.optionalKey(
    Schema.Literals(["CREATE", "UPDATE", "DELETE"]),
  ),
  StackSetRegions: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2)).check(
      Schema.isUnique(),
    ),
  ),
}).annotate({ identifier: "ProvisioningPreferences" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AcceptLanguage: Schema.optionalKey(Schema.Literals(["en", "jp", "zh"])),
  NotificationArns: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMaxLength(5), Schema.isUnique()),
  ),
  PathId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  PathName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  ProductName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ProvisionedProductName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ProvisioningArtifactId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  ProvisioningArtifactName: Schema.optionalKey(Schema.String),
  ProvisioningParameters: Schema.optionalKey(
    Schema.Array(ProvisioningParameter),
  ),
  ProvisioningPreferences: Schema.optionalKey(ProvisioningPreferences),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const OutputType = Schema.String.annotate({ identifier: "OutputType" });

export type AWSCloudFormationProvisionedProductProps =
  typeof AWSCloudFormationProvisionedProductPropsSchema.Type;

export const AWSCloudFormationProvisionedProductResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "cloudformationprovisionedproduct",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["NotificationArns"], ["ProvisionedProductName"]],
    },
    primaryIdentifier: ["/properties/ProvisionedProductId"],
  });

export const AWSCloudFormationProvisionedProductPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSCloudFormationProvisionedProductResourceSchema,
  );

export type AWSCloudFormationProvisionedProductOutputs =
  typeof AWSCloudFormationProvisionedProductOutputsSchema.Type;

export const AWSCloudFormationProvisionedProductOutputsSchema = Schema.Struct({
  RecordId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
  CloudformationStackArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Outputs: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_4), OutputType)
      .annotate({ description: "List of key-value pair outputs." })
      .check(Schema.isMaxProperties(100)),
  ),
  ProvisionedProductId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
});

export type AWSCloudFormationProvisionedProductRequest =
  typeof AWSCloudFormationProvisionedProductRequestSchema.Type;

export const AWSCloudFormationProvisionedProductRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCloudFormationProvisionedProductResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudFormationProvisionedProductResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("servicecatalog"),
    resource: Schema.tag("cloudformationprovisionedproduct"),
  });

/**
 * The AWSCloudFormationProvisionedProductResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudFormationProvisionedProductResource<
  Props = AWSCloudFormationProvisionedProductProps,
> extends ResourceDeclaration<
  typeof AWSCloudFormationProvisionedProductResourceTypeSchema.Type,
  Props
> {
  /**
   * The RecordId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecordId() {
    return this.readOutput(
      "RecordId",
      Schema.requiredKey(
        AWSCloudFormationProvisionedProductOutputsSchema.fields.RecordId,
      ),
    );
  }
  /**
   * The CloudformationStackArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudformationStackArn() {
    return this.readOutput(
      "CloudformationStackArn",
      Schema.requiredKey(
        AWSCloudFormationProvisionedProductOutputsSchema.fields
          .CloudformationStackArn,
      ),
    );
  }
  /**
   * The Outputs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Outputs() {
    return this.readOutput(
      "Outputs",
      Schema.requiredKey(
        AWSCloudFormationProvisionedProductOutputsSchema.fields.Outputs,
      ),
    );
  }
  /**
   * The ProvisionedProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisionedProductId() {
    return this.readOutput(
      "ProvisionedProductId",
      Schema.requiredKey(
        AWSCloudFormationProvisionedProductOutputsSchema.fields
          .ProvisionedProductId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCloudFormationProvisionedProductOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudFormationProvisionedProductOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudFormationProvisionedProductDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudFormationProvisionedProductDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCloudFormationProvisionedProductResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudFormationProvisionedProductResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudFormationProvisionedProductResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudFormationProvisionedProductResource(fields);
}

/**
 * The AWSCloudFormationProvisionedProduct function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudFormationProvisionedProduct = Effect.fn(
  "AWSCloudFormationProvisionedProduct",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCloudFormationProvisionedProductProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCloudFormationProvisionedProductPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCloudFormationProvisionedProductResourceTypeSchema,
    {
      propsSchema: AWSCloudFormationProvisionedProductPropsSchema,
      requestSchema: AWSCloudFormationProvisionedProductRequestSchema,
      outputsSchema: AWSCloudFormationProvisionedProductOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCloudFormationProvisionedProductResource =
    createAWSCloudFormationProvisionedProductDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
