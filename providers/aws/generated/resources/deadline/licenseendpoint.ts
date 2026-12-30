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
  new globalThis.RegExp("^le-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):deadline:[a-z0-9-]+:[0-9]{12}:license-endpoint\\/le-[0-9a-z]{32}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  SecurityGroupIds: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  SubnetIds: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  VpcId: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const LicenseEndpointStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "DELETE_IN_PROGRESS",
  "READY",
  "NOT_READY",
]).annotate({ identifier: "LicenseEndpointStatus" });

export type AWSLicenseEndpointProps = typeof AWSLicenseEndpointPropsSchema.Type;

export const AWSLicenseEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "licenseendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecurityGroupIds"], ["SubnetIds"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSLicenseEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLicenseEndpointResourceSchema,
);

export type AWSLicenseEndpointOutputs =
  typeof AWSLicenseEndpointOutputsSchema.Type;

export const AWSLicenseEndpointOutputsSchema = Schema.Struct({
  DnsName: Schema.optionalKey(Schema.String),
  LicenseEndpointId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Status: Schema.optionalKey(LicenseEndpointStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
});

export type AWSLicenseEndpointRequest =
  typeof AWSLicenseEndpointRequestSchema.Type;

export const AWSLicenseEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSLicenseEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLicenseEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("licenseendpoint"),
});

/**
 * The AWSLicenseEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLicenseEndpointResource<
  Props = AWSLicenseEndpointProps,
> extends ResourceDeclaration<
  typeof AWSLicenseEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The DnsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsName() {
    return this.readOutput(
      "DnsName",
      Schema.requiredKey(AWSLicenseEndpointOutputsSchema.fields.DnsName),
    );
  }
  /**
   * The LicenseEndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LicenseEndpointId() {
    return this.readOutput(
      "LicenseEndpointId",
      Schema.requiredKey(
        AWSLicenseEndpointOutputsSchema.fields.LicenseEndpointId,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSLicenseEndpointOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSLicenseEndpointOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLicenseEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLicenseEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLicenseEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLicenseEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLicenseEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLicenseEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLicenseEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLicenseEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLicenseEndpointResource(fields);
}

/**
 * The AWSLicenseEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLicenseEndpoint = Effect.fn("AWSLicenseEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLicenseEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLicenseEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLicenseEndpointResourceTypeSchema,
      {
        propsSchema: AWSLicenseEndpointPropsSchema,
        requestSchema: AWSLicenseEndpointRequestSchema,
        outputsSchema: AWSLicenseEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLicenseEndpointResource =
      createAWSLicenseEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
