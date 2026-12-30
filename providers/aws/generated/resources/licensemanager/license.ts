// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const IssuerData = Schema.Struct({
  Name: Schema.String,
  SignKey: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IssuerData" });

const ValidityDateFormat = Schema.Struct({
  Begin: Schema.String.annotate({
    description: "Validity begin date for the license.",
    format: "date-time",
  }),
  End: Schema.String.annotate({
    description: "Validity begin date for the license.",
    format: "date-time",
  }),
}).annotate({ identifier: "ValidityDateFormat" });

const Entitlement = Schema.Struct({
  Name: Schema.String,
  Value: Schema.optionalKey(Schema.String),
  MaxCount: Schema.optionalKey(Schema.Int),
  Overage: Schema.optionalKey(Schema.Boolean),
  Unit: Schema.String,
  AllowCheckIn: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Entitlement" });

const ProvisionalConfiguration = Schema.Struct({
  MaxTimeToLiveInMinutes: Schema.Int,
}).annotate({ identifier: "ProvisionalConfiguration" });

const BorrowConfiguration = Schema.Struct({
  MaxTimeToLiveInMinutes: Schema.Int,
  AllowEarlyCheckIn: Schema.Boolean,
}).annotate({ identifier: "BorrowConfiguration" });

const ConsumptionConfiguration = Schema.Struct({
  RenewType: Schema.optionalKey(Schema.String),
  ProvisionalConfiguration: Schema.optionalKey(ProvisionalConfiguration),
  BorrowConfiguration: Schema.optionalKey(BorrowConfiguration),
}).annotate({ identifier: "ConsumptionConfiguration" });

const Metadata = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Metadata" });

const LicenseStatus = Schema.String.annotate({ identifier: "LicenseStatus" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ProductSKU: Schema.String.annotate({
    description: "ProductSKU of the license.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  Issuer: IssuerData,
  LicenseName: Schema.String.annotate({
    description: "Name for the created license.",
  }),
  ProductName: Schema.String.annotate({
    description: "Product name for the created license.",
  }),
  HomeRegion: Schema.String.annotate({
    description: "Home region for the created license.",
  }),
  Validity: ValidityDateFormat,
  Entitlements: Schema.Array(Entitlement).check(Schema.isUnique()),
  Beneficiary: Schema.String.annotate({
    description: "Beneficiary of the license.",
  }),
  ConsumptionConfiguration: ConsumptionConfiguration,
  LicenseMetadata: Schema.optionalKey(
    Schema.Array(Metadata).check(Schema.isUnique()),
  ),
  Status: Schema.optionalKey(LicenseStatus),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "A list of tags to attach." }),
  ),
});

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Arn",
  }),
);

export type AWSLicenseProps = typeof AWSLicensePropsSchema.Type;

export const AWSLicenseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "licensemanager",
  resource: "license",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/LicenseArn"],
});

export const AWSLicensePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLicenseResourceSchema,
);

export type AWSLicenseOutputs = typeof AWSLicenseOutputsSchema.Type;

export const AWSLicenseOutputsSchema = Schema.Struct({
  LicenseArn: Schema.optionalKey(Arn),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The version of the license." }),
  ),
});

export type AWSLicenseRequest = typeof AWSLicenseRequestSchema.Type;

export const AWSLicenseRequestSchema = ResourceInputProperties;

/**
 * The AWSLicenseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLicenseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("licensemanager"),
  resource: Schema.tag("license"),
});

/**
 * The AWSLicenseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLicenseResource<
  Props = AWSLicenseProps,
> extends ResourceDeclaration<typeof AWSLicenseResourceTypeSchema.Type, Props> {
  /**
   * The LicenseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LicenseArn() {
    return this.readOutput(
      "LicenseArn",
      Schema.requiredKey(AWSLicenseOutputsSchema.fields.LicenseArn),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSLicenseOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLicenseOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLicenseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLicenseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLicenseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLicenseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLicenseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLicenseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLicenseResource(fields);
}

/**
 * The AWSLicense function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLicense = Effect.fn("AWSLicense")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLicenseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLicensePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLicenseResourceTypeSchema,
    {
      propsSchema: AWSLicensePropsSchema,
      requestSchema: AWSLicenseRequestSchema,
      outputsSchema: AWSLicenseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLicenseResource = createAWSLicenseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
