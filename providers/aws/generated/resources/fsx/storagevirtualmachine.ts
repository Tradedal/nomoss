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

const SelfManagedActiveDirectoryConfiguration = Schema.Struct({
  FileSystemAdministratorsGroup: Schema.optionalKey(Schema.String),
  UserName: Schema.optionalKey(Schema.String),
  DomainName: Schema.optionalKey(Schema.String),
  OrganizationalUnitDistinguishedName: Schema.optionalKey(Schema.String),
  DomainJoinServiceAccountSecret: Schema.optionalKey(Schema.String),
  DnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
  Password: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SelfManagedActiveDirectoryConfiguration" });

const ActiveDirectoryConfiguration = Schema.Struct({
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfiguration,
  ),
  NetBiosName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ActiveDirectoryConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SvmAdminPassword: Schema.optionalKey(Schema.String),
  ActiveDirectoryConfiguration: Schema.optionalKey(
    ActiveDirectoryConfiguration,
  ),
  RootVolumeSecurityStyle: Schema.optionalKey(Schema.String),
  FileSystemId: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSStorageVirtualMachineProps =
  typeof AWSStorageVirtualMachinePropsSchema.Type;

export const AWSStorageVirtualMachineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fsx",
    resource: "storagevirtualmachine",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RootVolumeSecurityStyle"], ["FileSystemId"]],
    },
    primaryIdentifier: ["/properties/StorageVirtualMachineId"],
  });

export const AWSStorageVirtualMachinePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStorageVirtualMachineResourceSchema,
);

export type AWSStorageVirtualMachineOutputs =
  typeof AWSStorageVirtualMachineOutputsSchema.Type;

export const AWSStorageVirtualMachineOutputsSchema = Schema.Struct({
  ResourceARN: Schema.optionalKey(Schema.String),
  UUID: Schema.optionalKey(Schema.String),
  StorageVirtualMachineId: Schema.optionalKey(Schema.String),
});

export type AWSStorageVirtualMachineRequest =
  typeof AWSStorageVirtualMachineRequestSchema.Type;

export const AWSStorageVirtualMachineRequestSchema = ResourceInputProperties;

/**
 * The AWSStorageVirtualMachineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStorageVirtualMachineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("storagevirtualmachine"),
});

/**
 * The AWSStorageVirtualMachineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStorageVirtualMachineResource<
  Props = AWSStorageVirtualMachineProps,
> extends ResourceDeclaration<
  typeof AWSStorageVirtualMachineResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceARN() {
    return this.readOutput(
      "ResourceARN",
      Schema.requiredKey(
        AWSStorageVirtualMachineOutputsSchema.fields.ResourceARN,
      ),
    );
  }
  /**
   * The UUID getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UUID() {
    return this.readOutput(
      "UUID",
      Schema.requiredKey(AWSStorageVirtualMachineOutputsSchema.fields.UUID),
    );
  }
  /**
   * The StorageVirtualMachineId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageVirtualMachineId() {
    return this.readOutput(
      "StorageVirtualMachineId",
      Schema.requiredKey(
        AWSStorageVirtualMachineOutputsSchema.fields.StorageVirtualMachineId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSStorageVirtualMachineOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSStorageVirtualMachineOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStorageVirtualMachineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStorageVirtualMachineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStorageVirtualMachineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStorageVirtualMachineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStorageVirtualMachineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStorageVirtualMachineResource(fields);
}

/**
 * The AWSStorageVirtualMachine function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStorageVirtualMachine = Effect.fn("AWSStorageVirtualMachine")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStorageVirtualMachineProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStorageVirtualMachinePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStorageVirtualMachineResourceTypeSchema,
      {
        propsSchema: AWSStorageVirtualMachinePropsSchema,
        requestSchema: AWSStorageVirtualMachineRequestSchema,
        outputsSchema: AWSStorageVirtualMachineOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStorageVirtualMachineResource =
      createAWSStorageVirtualMachineDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
