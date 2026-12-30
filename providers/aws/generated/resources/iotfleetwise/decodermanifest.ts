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
  new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!.*\\.\\.)[a-zA-Z0-9_\\-#:.]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u"),
);

const CanInterface = Schema.Struct({
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ProtocolName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
  ProtocolVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
}).annotate({ identifier: "CanInterface" });

const CanNetworkInterface = Schema.Struct({
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  Type: Schema.Literal("CAN_INTERFACE"),
  CanInterface: CanInterface,
}).annotate({ identifier: "CanNetworkInterface" });

const ObdInterface = Schema.Struct({
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  RequestMessageId: Schema.Union([Schema.Int, Schema.String]),
  ObdStandard: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  ),
  PidRequestIntervalSeconds: Schema.optionalKey(
    Schema.Union([Schema.Int, Schema.String]),
  ),
  DtcRequestIntervalSeconds: Schema.optionalKey(
    Schema.Union([Schema.Int, Schema.String]),
  ),
  UseExtendedIds: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.String]),
  ),
  HasTransmissionEcu: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.String]),
  ),
}).annotate({ identifier: "ObdInterface" });

const ObdNetworkInterface = Schema.Struct({
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  Type: Schema.Literal("OBD_INTERFACE"),
  ObdInterface: ObdInterface,
}).annotate({ identifier: "ObdNetworkInterface" });

const CustomDecodingInterface = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
}).annotate({ identifier: "CustomDecodingInterface" });

const CustomDecodingNetworkInterface = Schema.Struct({
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  Type: Schema.Literal("CUSTOM_DECODING_INTERFACE"),
  CustomDecodingInterface: CustomDecodingInterface,
}).annotate({ identifier: "CustomDecodingNetworkInterface" });

const SignalValueType = Schema.Literals(["INTEGER", "FLOATING_POINT"]).annotate(
  { identifier: "SignalValueType" },
);

const CanSignal = Schema.Struct({
  MessageId: Schema.Union([Schema.Int, Schema.String]),
  IsBigEndian: Schema.Union([Schema.Boolean, Schema.String]),
  IsSigned: Schema.Union([Schema.Boolean, Schema.String]),
  StartBit: Schema.Union([Schema.Int, Schema.String]),
  Offset: Schema.Union([Schema.Finite, Schema.String]),
  Factor: Schema.Union([Schema.Finite, Schema.String]),
  Length: Schema.Union([Schema.Int, Schema.String]),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  SignalValueType: Schema.optionalKey(SignalValueType),
}).annotate({ identifier: "CanSignal" });

const CanSignalDecoder = Schema.Struct({
  FullyQualifiedName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
  ),
  Type: Schema.Literal("CAN_SIGNAL"),
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  CanSignal: CanSignal,
}).annotate({ identifier: "CanSignalDecoder" });

const ObdSignal = Schema.Struct({
  PidResponseLength: Schema.Union([Schema.Int, Schema.String]),
  ServiceMode: Schema.Union([Schema.Int, Schema.String]),
  Pid: Schema.Union([Schema.Int, Schema.String]),
  Scaling: Schema.Union([Schema.Finite, Schema.String]),
  Offset: Schema.Union([Schema.Finite, Schema.String]),
  StartByte: Schema.Union([Schema.Int, Schema.String]),
  ByteLength: Schema.Union([Schema.Int, Schema.String]),
  BitRightShift: Schema.optionalKey(Schema.Union([Schema.Int, Schema.String])),
  BitMaskLength: Schema.optionalKey(Schema.Union([Schema.Int, Schema.String])),
  IsSigned: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.String])),
  SignalValueType: Schema.optionalKey(SignalValueType),
}).annotate({ identifier: "ObdSignal" });

const ObdSignalDecoder = Schema.Struct({
  FullyQualifiedName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
  ),
  Type: Schema.Literal("OBD_SIGNAL"),
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  ObdSignal: ObdSignal,
}).annotate({ identifier: "ObdSignalDecoder" });

const CustomDecodingSignal = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_2,
  ),
}).annotate({ identifier: "CustomDecodingSignal" });

const CustomDecodingSignalDecoder = Schema.Struct({
  FullyQualifiedName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
  ),
  Type: Schema.Literal("CUSTOM_DECODING_SIGNAL"),
  InterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  CustomDecodingSignal: CustomDecodingSignal,
}).annotate({ identifier: "CustomDecodingSignalDecoder" });

const ManifestStatus = Schema.Literals(["ACTIVE", "DRAFT"]).annotate({
  identifier: "ManifestStatus",
});

const DefaultForUnmappedSignalsType = Schema.Literal(
  "CUSTOM_DECODING",
).annotate({ identifier: "DefaultForUnmappedSignalsType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  ModelManifestArn: Schema.String,
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(
      Schema.Union(
        [
          CanNetworkInterface,
          ObdNetworkInterface,
          CustomDecodingNetworkInterface,
        ],
        { mode: "oneOf" },
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(5000)),
  ),
  SignalDecoders: Schema.optionalKey(
    Schema.Array(
      Schema.Union(
        [CanSignalDecoder, ObdSignalDecoder, CustomDecodingSignalDecoder],
        { mode: "oneOf" },
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(5000)),
  ),
  Status: Schema.optionalKey(ManifestStatus),
  DefaultForUnmappedSignals: Schema.optionalKey(DefaultForUnmappedSignalsType),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSDecoderManifestProps = typeof AWSDecoderManifestPropsSchema.Type;

export const AWSDecoderManifestResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotfleetwise",
    resource: "decodermanifest",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ModelManifestArn"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSDecoderManifestPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDecoderManifestResourceSchema,
);

export type AWSDecoderManifestOutputs =
  typeof AWSDecoderManifestOutputsSchema.Type;

export const AWSDecoderManifestOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
});

export type AWSDecoderManifestRequest =
  typeof AWSDecoderManifestRequestSchema.Type;

export const AWSDecoderManifestRequestSchema = ResourceInputProperties;

/**
 * The AWSDecoderManifestResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDecoderManifestResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("decodermanifest"),
});

/**
 * The AWSDecoderManifestResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDecoderManifestResource<
  Props = AWSDecoderManifestProps,
> extends ResourceDeclaration<
  typeof AWSDecoderManifestResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDecoderManifestOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSDecoderManifestOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(
        AWSDecoderManifestOutputsSchema.fields.LastModificationTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDecoderManifestOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDecoderManifestOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDecoderManifestOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDecoderManifestDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDecoderManifestDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDecoderManifestResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDecoderManifestResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDecoderManifestResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDecoderManifestResource(fields);
}

/**
 * The AWSDecoderManifest function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDecoderManifest = Effect.fn("AWSDecoderManifest")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDecoderManifestProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDecoderManifestPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDecoderManifestResourceTypeSchema,
      {
        propsSchema: AWSDecoderManifestPropsSchema,
        requestSchema: AWSDecoderManifestRequestSchema,
        outputsSchema: AWSDecoderManifestOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDecoderManifestResource =
      createAWSDecoderManifestDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
