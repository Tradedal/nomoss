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
    "^(?!svc-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:certificate\\/[0-9a-z-]+)?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^svc-[0-9a-z]{17}$", "u"),
);

const DnsEntry = Schema.Struct({
  DomainName: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DnsEntry" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AuthType: Schema.optionalKey(Schema.Literals(["NONE", "AWS_IAM"])),
  DnsEntry: Schema.optionalKey(DnsEntry),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(40),
      resourcePattern_1,
    ),
  ),
  CertificateArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  IdleTimeoutSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  CustomDomainName: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "vpclattice",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["CustomDomainName"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(21),
      resourcePattern_4,
    ),
  ),
  LastUpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE",
      "CREATE_IN_PROGRESS",
      "DELETE_IN_PROGRESS",
      "CREATE_FAILED",
      "DELETE_FAILED",
    ]),
  ),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = ResourceInputProperties;

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Id),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
