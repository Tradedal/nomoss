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

export type AWSDomainNameProps = typeof AWSDomainNamePropsSchema.Type;

export const AWSDomainNameResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "domainname",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["DomainName"], ["CertificateArn"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainNamePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(253),
      resourcePattern_3,
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    CertificateArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("certificatemanager"),
            resource: Schema.Literal("certificate"),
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
      Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(2048),
        resourcePattern_4,
      ),
    ]),
    Tags: Schema.optionalKey(Tags),
  }),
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

export const AWSDomainNameRequestSchema = Schema.Struct({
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

/**
 * The AWSDomainNameResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("domainname"),
});

/**
 * The AWSDomainNameResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainNameResource<
  Props = AWSDomainNameProps,
> extends ResourceDeclaration<
  typeof AWSDomainNameResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppSyncDomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppSyncDomainName() {
    return this.readOutput(
      "AppSyncDomainName",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.AppSyncDomainName),
    );
  }
  /**
   * The HostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneId() {
    return this.readOutput(
      "HostedZoneId",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.HostedZoneId),
    );
  }
  /**
   * The DomainNameArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainNameArn() {
    return this.readOutput(
      "DomainNameArn",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainNameArn),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSDomainNameOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainNameOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDomainNameOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainNameDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainNameDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainNameResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainNameResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainNameResource(fields);
}

/**
 * The AWSDomainName function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainNameProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainNamePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainNameResourceTypeSchema,
    {
      propsSchema: AWSDomainNamePropsSchema,
      requestSchema: AWSDomainNameRequestSchema,
      outputsSchema: AWSDomainNameOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainNameResource = createAWSDomainNameDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
