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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\d\\w\\-_/!().*']+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[ _\\-\\d\\w]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const EncryptionContextMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "EncryptionContextMap" });

const Unit = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Unit",
});

const Event = Schema.Literals([
  "WebsiteInteract",
  "FileDownloadFromSecureBrowserToRemoteDisk",
  "FileTransferFromRemoteToLocalDisk",
  "FileTransferFromLocalToRemoteDisk",
  "FileUploadFromRemoteDiskToSecureBrowser",
  "ContentPasteToWebsite",
  "ContentTransferFromLocalToRemoteClipboard",
  "ContentCopyFromWebsite",
  "UrlLoad",
  "TabOpen",
  "TabClose",
  "PrintJobSubmit",
  "SessionConnect",
  "SessionStart",
  "SessionDisconnect",
  "SessionEnd",
  "UrlBlockByContentFilter",
]).annotate({ identifier: "Event" });

const EventFilter = Schema.Union(
  [
    Schema.Struct({ All: Unit }).annotate({ title: "All" }),
    Schema.Struct({
      Include: Schema.Array(Event).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
        Schema.isUnique(),
      ),
    }).annotate({ title: "Include" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EventFilter" });

const LogFileFormat = Schema.Literals(["JSONLines", "Json"]).annotate({
  identifier: "LogFileFormat",
});

const FolderStructure = Schema.Literals(["Flat", "NestedByDate"]).annotate({
  identifier: "FolderStructure",
});

const S3LogConfiguration = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  BucketOwner: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  LogFileFormat: LogFileFormat,
  FolderStructure: FolderStructure,
}).annotate({ identifier: "S3LogConfiguration" });

const LogConfiguration = Schema.Struct({
  S3: Schema.optionalKey(S3LogConfiguration),
}).annotate({ identifier: "LogConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_5),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSSessionLoggerProps = typeof AWSSessionLoggerPropsSchema.Type;

export const AWSSessionLoggerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "sessionlogger",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AdditionalEncryptionContext"], ["CustomerManagedKey"]],
    },
    primaryIdentifier: ["/properties/SessionLoggerArn"],
  });

export const AWSSessionLoggerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_6,
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_7,
      ),
    ),
    EventFilter: EventFilter,
    LogConfiguration: LogConfiguration,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSessionLoggerResourceSchema,
);

export type AWSSessionLoggerOutputs = typeof AWSSessionLoggerOutputsSchema.Type;

export const AWSSessionLoggerOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_8,
      ),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  SessionLoggerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
});

export type AWSSessionLoggerRequest = typeof AWSSessionLoggerRequestSchema.Type;

export const AWSSessionLoggerRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_7,
    ),
  ),
  EventFilter: EventFilter,
  LogConfiguration: LogConfiguration,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSessionLoggerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSessionLoggerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("sessionlogger"),
});

/**
 * The AWSSessionLoggerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSessionLoggerResource<
  Props = AWSSessionLoggerProps,
> extends ResourceDeclaration<
  typeof AWSSessionLoggerResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociatedPortalArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedPortalArns() {
    return this.readOutput(
      "AssociatedPortalArns",
      Schema.requiredKey(
        AWSSessionLoggerOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSSessionLoggerOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The SessionLoggerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SessionLoggerArn() {
    return this.readOutput(
      "SessionLoggerArn",
      Schema.requiredKey(AWSSessionLoggerOutputsSchema.fields.SessionLoggerArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSessionLoggerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSessionLoggerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSessionLoggerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSessionLoggerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSessionLoggerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSessionLoggerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSessionLoggerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSessionLoggerResource(fields);
}

/**
 * The AWSSessionLogger function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSessionLogger = Effect.fn("AWSSessionLogger")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSessionLoggerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSessionLoggerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSessionLoggerResourceTypeSchema,
      {
        propsSchema: AWSSessionLoggerPropsSchema,
        requestSchema: AWSSessionLoggerRequestSchema,
        outputsSchema: AWSSessionLoggerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSessionLoggerResource =
      createAWSSessionLoggerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
