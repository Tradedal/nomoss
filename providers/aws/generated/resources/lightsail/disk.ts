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
  new globalThis.RegExp("^[0-9]{2}:00$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][\\w\\-.]*[a-zA-Z0-9]$", "u"),
);

const Location = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone in which to create your disk. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
    }),
  ),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Region Name in which to create your disk.",
    }),
  ),
}).annotate({ description: "Location of a resource.", identifier: "Location" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const AutoSnapshotAddOn = Schema.Struct({
  SnapshotTimeOfDay: Schema.optionalKey(
    Schema.String.annotate({
      description: "The daily time when an automatic snapshot will be created.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "An object that represents additional parameters when enabling or modifying the automatic snapshot add-on",
  identifier: "AutoSnapshotAddOn",
});

const AddOn = Schema.Struct({
  AddOnType: Schema.String.annotate({ description: "The add-on type" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "Enabling",
      "Disabling",
      "Enabled",
      "Terminating",
      "Terminated",
      "Disabled",
      "Failed",
    ]).annotate({ description: "Status of the Addon" }),
  ),
  AutoSnapshotAddOnRequest: Schema.optionalKey(AutoSnapshotAddOn),
}).annotate({
  description: "A addon associate with a resource.",
  identifier: "AddOn",
});

const ResourceInputProperties = Schema.Struct({
  DiskName: Schema.String.annotate({
    description: "The names to use for your new Lightsail disk.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_2,
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Location: Schema.optionalKey(Location),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  AddOns: Schema.optionalKey(
    Schema.Array(AddOn).annotate({
      description:
        "An array of objects representing the add-ons to enable for the new instance.",
    }),
  ),
  SizeInGb: Schema.Number.annotate({
    description: "Size of the Lightsail disk",
  }).check(Schema.isInt()),
});

export type AWSDiskProps = typeof AWSDiskPropsSchema.Type;

export const AWSDiskResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "disk",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DiskName"], ["AvailabilityZone"], ["SizeInGb"]],
  },
  primaryIdentifier: ["/properties/DiskName"],
});

export const AWSDiskPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDiskResourceSchema,
);

export type AWSDiskOutputs = typeof AWSDiskOutputsSchema.Type;

export const AWSDiskOutputsSchema = Schema.Struct({
  AttachedTo: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the attached Lightsail Instance",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({ description: "Path of the  attached Disk" }),
  ),
  IsAttached: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Check is Disk is attached state" }),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({ description: "Iops of the Lightsail disk" }).check(
      Schema.isInt(),
    ),
  ),
  AttachmentState: Schema.optionalKey(
    Schema.String.annotate({
      description: "Attachment State of the Lightsail disk",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "State of the Lightsail disk" }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Resource type of Lightsail instance.",
    }),
  ),
  SupportCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Support code to help identify any issues",
    }),
  ),
  DiskArn: Schema.optionalKey(Schema.String),
  DiskName: Schema.String.annotate({
    description: "The names to use for your new Lightsail disk.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_2,
  ),
});

export type AWSDiskRequest = typeof AWSDiskRequestSchema.Type;

export const AWSDiskRequestSchema = ResourceInputProperties;

/**
 * The AWSDiskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDiskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("disk"),
});

/**
 * The AWSDiskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDiskResource<Props = AWSDiskProps> extends ResourceDeclaration<
  typeof AWSDiskResourceTypeSchema.Type,
  Props
> {
  /**
   * The AttachedTo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachedTo() {
    return this.readOutput(
      "AttachedTo",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.AttachedTo),
    );
  }
  /**
   * The Path getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Path() {
    return this.readOutput(
      "Path",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.Path),
    );
  }
  /**
   * The IsAttached getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsAttached() {
    return this.readOutput(
      "IsAttached",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.IsAttached),
    );
  }
  /**
   * The Iops getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Iops() {
    return this.readOutput(
      "Iops",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.Iops),
    );
  }
  /**
   * The AttachmentState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentState() {
    return this.readOutput(
      "AttachmentState",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.AttachmentState),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.State),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.ResourceType),
    );
  }
  /**
   * The SupportCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportCode() {
    return this.readOutput(
      "SupportCode",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.SupportCode),
    );
  }
  /**
   * The DiskArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiskArn() {
    return this.readOutput(
      "DiskArn",
      Schema.requiredKey(AWSDiskOutputsSchema.fields.DiskArn),
    );
  }
  /**
   * The DiskName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiskName() {
    return this.readOutput("DiskName", AWSDiskOutputsSchema.fields.DiskName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDiskOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDiskOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDiskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDiskDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDiskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDiskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDiskResource(fields);
}

/**
 * The AWSDisk function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDisk = Effect.fn("AWSDisk")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDiskProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDiskPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSDiskResourceTypeSchema, {
    propsSchema: AWSDiskPropsSchema,
    requestSchema: AWSDiskRequestSchema,
    outputsSchema: AWSDiskOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSDiskResource = createAWSDiskDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
