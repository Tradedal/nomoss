// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*:acm:[a-z0-9-]*:\\d{12}:certificate\\/[0-9A-Za-z_/-]*$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this Domain Name.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) for this Domain Name.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  CertificateArn: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  Tags: Schema.optionalKey(Tags),
});

export type AWSDomainNameProps = typeof AWSDomainNamePropsSchema.Type;

export const AWSDomainNameResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "domainname",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"], ["CertificateArn"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainNamePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainNameResourceSchema,
);

export type AWSDomainNameOutputs = typeof AWSDomainNameOutputsSchema.Type;

export const AWSDomainNameOutputsSchema = Schema.Struct({
  AppSyncDomainName: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
  DomainNameArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the Domain Name.",
    }),
  ),
  DomainName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_3,
  ),
});

export type AWSDomainNameRequest = typeof AWSDomainNameRequestSchema.Type;

export const AWSDomainNameRequestSchema = ResourceInputProperties;

export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("domainname"),
});

/**
 * The AWSDomainNameResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDomainNameResource<
  Props = AWSDomainNameProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "domainname";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "appsync",
        resource: "domainname",
      },
    });
  }
  /**
   * The AppSyncDomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AppSyncDomainName(): Required<AWSDomainNameOutputs>["AppSyncDomainName"] {
    const value: Required<AWSDomainNameOutputs>["AppSyncDomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AppSyncDomainName",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.AppSyncDomainName),
      );
    return value;
  }
  /**
   * The HostedZoneId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get HostedZoneId(): Required<AWSDomainNameOutputs>["HostedZoneId"] {
    const value: Required<AWSDomainNameOutputs>["HostedZoneId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "HostedZoneId",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.HostedZoneId),
      );
    return value;
  }
  /**
   * The DomainNameArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainNameArn(): Required<AWSDomainNameOutputs>["DomainNameArn"] {
    const value: Required<AWSDomainNameOutputs>["DomainNameArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainNameArn",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainNameArn),
      );
    return value;
  }
  /**
   * The DomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainName(): Required<AWSDomainNameOutputs>["DomainName"] {
    const value: Required<AWSDomainNameOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSDomainNameOutputsSchema.fields.DomainName,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDomainNameOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDomainNameOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDomainNameDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDomainNameDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameResource<Props> {
  const resource: AWSDomainNameResource<Props> =
    new AWSDomainNameResource<Props>(key, props, binding);
  return resource;
}

export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDomainNameProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDomainNamePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDomainNameResourceTypeSchema, {
    propsSchema: AWSDomainNamePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDomainNameRequestSchema,
    outputsSchema: AWSDomainNameOutputsSchema,
    props,
  });
  const resource: AWSDomainNameResource = createAWSDomainNameDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
