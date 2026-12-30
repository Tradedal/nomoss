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
  new globalThis.RegExp("^(arn:aws.*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([a-fA-F\\d:\\.]+\\/\\d{1,3})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$", "u"),
);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^(arn:aws.*)$",
    identifier: "ResourceArn",
  }),
);

const ServerCertificate = Schema.Struct({
  ResourceArn: Schema.optionalKey(ResourceArn),
}).annotate({ identifier: "ServerCertificate" });

const Address = Schema.Struct({
  AddressDefinition: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
}).annotate({ identifier: "Address" });

const PortRangeBound = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "PortRangeBound",
  }),
);

const PortRange = Schema.Struct({
  FromPort: PortRangeBound,
  ToPort: PortRangeBound,
}).annotate({ identifier: "PortRange" });

const ProtocolNumber = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(255).annotate({
    expected: "a value less than or equal to 255",
    identifier: "ProtocolNumber",
  }),
);

const ServerCertificateScope = Schema.Struct({
  Sources: Schema.optionalKey(Schema.Array(Address)),
  Destinations: Schema.optionalKey(Schema.Array(Address)),
  SourcePorts: Schema.optionalKey(Schema.Array(PortRange)),
  DestinationPorts: Schema.optionalKey(Schema.Array(PortRange)),
  Protocols: Schema.optionalKey(Schema.Array(ProtocolNumber)),
}).annotate({ identifier: "ServerCertificateScope" });

const RevokedStatusAction = Schema.Literals([
  "PASS",
  "DROP",
  "REJECT",
]).annotate({ identifier: "RevokedStatusAction" });

const UnknownStatusAction = Schema.Literals([
  "PASS",
  "DROP",
  "REJECT",
]).annotate({ identifier: "UnknownStatusAction" });

const ServerCertificateConfiguration = Schema.Struct({
  ServerCertificates: Schema.optionalKey(
    Schema.Array(ServerCertificate).check(Schema.isUnique()),
  ),
  Scopes: Schema.optionalKey(Schema.Array(ServerCertificateScope)),
  CertificateAuthorityArn: Schema.optionalKey(ResourceArn),
  CheckCertificateRevocationStatus: Schema.optionalKey(
    Schema.Struct({
      RevokedStatusAction: Schema.optionalKey(RevokedStatusAction),
      UnknownStatusAction: Schema.optionalKey(UnknownStatusAction),
    }),
  ),
}).annotate({ identifier: "ServerCertificateConfiguration" });

const TLSInspectionConfiguration = Schema.Struct({
  ServerCertificateConfigurations: Schema.optionalKey(
    Schema.Array(ServerCertificateConfiguration),
  ),
}).annotate({ identifier: "TLSInspectionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TLSInspectionConfigurationName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  TLSInspectionConfiguration: TLSInspectionConfiguration,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSTLSInspectionConfigurationProps =
  typeof AWSTLSInspectionConfigurationPropsSchema.Type;

export const AWSTLSInspectionConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkfirewall",
    resource: "tlsinspectionconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TLSInspectionConfigurationName"]],
    },
    primaryIdentifier: ["/properties/TLSInspectionConfigurationArn"],
  });

export const AWSTLSInspectionConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTLSInspectionConfigurationResourceSchema,
);

export type AWSTLSInspectionConfigurationOutputs =
  typeof AWSTLSInspectionConfigurationOutputsSchema.Type;

export const AWSTLSInspectionConfigurationOutputsSchema = Schema.Struct({
  TLSInspectionConfigurationArn: Schema.optionalKey(ResourceArn),
  TLSInspectionConfigurationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
  ),
});

export type AWSTLSInspectionConfigurationRequest =
  typeof AWSTLSInspectionConfigurationRequestSchema.Type;

export const AWSTLSInspectionConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTLSInspectionConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTLSInspectionConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("tlsinspectionconfiguration"),
});

/**
 * The AWSTLSInspectionConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTLSInspectionConfigurationResource<
  Props = AWSTLSInspectionConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSTLSInspectionConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TLSInspectionConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TLSInspectionConfigurationArn() {
    return this.readOutput(
      "TLSInspectionConfigurationArn",
      Schema.requiredKey(
        AWSTLSInspectionConfigurationOutputsSchema.fields
          .TLSInspectionConfigurationArn,
      ),
    );
  }
  /**
   * The TLSInspectionConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TLSInspectionConfigurationId() {
    return this.readOutput(
      "TLSInspectionConfigurationId",
      Schema.requiredKey(
        AWSTLSInspectionConfigurationOutputsSchema.fields
          .TLSInspectionConfigurationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTLSInspectionConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTLSInspectionConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTLSInspectionConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTLSInspectionConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTLSInspectionConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTLSInspectionConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTLSInspectionConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTLSInspectionConfigurationResource(fields);
}

/**
 * The AWSTLSInspectionConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTLSInspectionConfiguration = Effect.fn(
  "AWSTLSInspectionConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTLSInspectionConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTLSInspectionConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTLSInspectionConfigurationResourceTypeSchema,
    {
      propsSchema: AWSTLSInspectionConfigurationPropsSchema,
      requestSchema: AWSTLSInspectionConfigurationRequestSchema,
      outputsSchema: AWSTLSInspectionConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTLSInspectionConfigurationResource =
    createAWSTLSInspectionConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
