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

const VpcSettings = Schema.Struct({
  SubnetIds: Schema.Array(Schema.String).check(Schema.isUnique()),
  VpcId: Schema.String,
}).annotate({ identifier: "VpcSettings" });

const ResourceInputProperties = Schema.Struct({
  CreateAlias: Schema.optionalKey(Schema.Boolean),
  Edition: Schema.optionalKey(Schema.String),
  EnableSso: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  Password: Schema.String,
  ShortName: Schema.optionalKey(Schema.String),
  VpcSettings: VpcSettings,
});

export type AWSMicrosoftADProps = typeof AWSMicrosoftADPropsSchema.Type;

export const AWSMicrosoftADResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "directoryservice",
    resource: "microsoftad",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["VpcSettings"],
        ["Edition"],
        ["Name"],
        ["Password"],
        ["ShortName"],
        ["CreateAlias"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSMicrosoftADPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMicrosoftADResourceSchema,
);

export type AWSMicrosoftADOutputs = typeof AWSMicrosoftADOutputsSchema.Type;

export const AWSMicrosoftADOutputsSchema = Schema.Struct({
  Alias: Schema.optionalKey(Schema.String),
  DnsIpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSMicrosoftADRequest = typeof AWSMicrosoftADRequestSchema.Type;

export const AWSMicrosoftADRequestSchema = ResourceInputProperties;

/**
 * The AWSMicrosoftADResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMicrosoftADResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directoryservice"),
  resource: Schema.tag("microsoftad"),
});

/**
 * The AWSMicrosoftADResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMicrosoftADResource<
  Props = AWSMicrosoftADProps,
> extends ResourceDeclaration<
  typeof AWSMicrosoftADResourceTypeSchema.Type,
  Props
> {
  /**
   * The Alias getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Alias() {
    return this.readOutput(
      "Alias",
      Schema.requiredKey(AWSMicrosoftADOutputsSchema.fields.Alias),
    );
  }
  /**
   * The DnsIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DnsIpAddresses() {
    return this.readOutput(
      "DnsIpAddresses",
      Schema.requiredKey(AWSMicrosoftADOutputsSchema.fields.DnsIpAddresses),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMicrosoftADOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMicrosoftADOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMicrosoftADOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMicrosoftADDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMicrosoftADDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMicrosoftADResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMicrosoftADResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMicrosoftADResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMicrosoftADResource(fields);
}

/**
 * The AWSMicrosoftAD function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMicrosoftAD = Effect.fn("AWSMicrosoftAD")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMicrosoftADProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMicrosoftADPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMicrosoftADResourceTypeSchema,
    {
      propsSchema: AWSMicrosoftADPropsSchema,
      requestSchema: AWSMicrosoftADRequestSchema,
      outputsSchema: AWSMicrosoftADOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMicrosoftADResource = createAWSMicrosoftADDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
