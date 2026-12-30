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
  new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^s-([0-9a-f]{17})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^p-([0-9a-f]{17})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(|\\/.*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("arn:.*role\\/.*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("(|\\/.*)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^a-([0-9a-f]{17})$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The name assigned to the tag that you create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Contains one or more values that you assigned to the key name you create.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "Creates a key-value pair for a specific resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A textual description for the agreement.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  ServerId: Schema.String.annotate({
    description: "A unique identifier for the server.",
  }).check(
    Schema.isMinCodePoints(19),
    Schema.isMaxCodePoints(19),
    resourcePattern_2,
  ),
  LocalProfileId: Schema.String.annotate({
    description: "A unique identifier for the local profile.",
  }).check(
    Schema.isMinCodePoints(19),
    Schema.isMaxCodePoints(19),
    resourcePattern_3,
  ),
  PartnerProfileId: Schema.String.annotate({
    description: "A unique identifier for the partner profile.",
  }).check(
    Schema.isMinCodePoints(19),
    Schema.isMaxCodePoints(19),
    resourcePattern_3,
  ),
  BaseDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the base directory for the agreement.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  ),
  AccessRole: Schema.String.annotate({
    description: "Specifies the access role for the agreement.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
      description: "Specifies the status of the agreement.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to group and search for agreements. Tags are metadata attached to agreements for any purpose.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  PreserveFilename: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Specifies whether to preserve the filename received for this agreement.",
    }),
  ),
  EnforceMessageSigning: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Specifies whether to enforce an AS2 message is signed for this agreement.",
    }),
  ),
  CustomDirectories: Schema.optionalKey(
    Schema.Struct({
      FailedFilesDirectory: Schema.String.annotate({
        description:
          "Specifies a location to store the failed files for an AS2 message.",
      }).check(resourcePattern_6),
      MdnFilesDirectory: Schema.String.annotate({
        description:
          "Specifies a location to store the MDN file for an AS2 message.",
      }).check(resourcePattern_6),
      PayloadFilesDirectory: Schema.String.annotate({
        description:
          "Specifies a location to store the payload file for an AS2 message.",
      }).check(resourcePattern_6),
      StatusFilesDirectory: Schema.String.annotate({
        description:
          "Specifies a location to store the status file for an AS2 message.",
      }).check(resourcePattern_6),
      TemporaryFilesDirectory: Schema.String.annotate({
        description:
          "Specifies a location to store the temporary processing file for an AS2 message.",
      }).check(resourcePattern_6),
    }).annotate({
      description:
        "Specifies a separate directory for each type of file to store for an AS2 message.",
    }),
  ),
});

export type AWSAgreementProps = typeof AWSAgreementPropsSchema.Type;

export const AWSAgreementResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "agreement",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ServerId"]],
  },
  primaryIdentifier: ["/properties/AgreementId", "/properties/ServerId"],
});

export const AWSAgreementPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAgreementResourceSchema,
);

export type AWSAgreementOutputs = typeof AWSAgreementOutputsSchema.Type;

export const AWSAgreementOutputsSchema = Schema.Struct({
  AgreementId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the agreement.",
    }).check(
      Schema.isMinCodePoints(19),
      Schema.isMaxCodePoints(19),
      resourcePattern_7,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the agreement.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_8,
    ),
  ),
  ServerId: Schema.String.annotate({
    description: "A unique identifier for the server.",
  }).check(
    Schema.isMinCodePoints(19),
    Schema.isMaxCodePoints(19),
    resourcePattern_2,
  ),
});

export type AWSAgreementRequest = typeof AWSAgreementRequestSchema.Type;

export const AWSAgreementRequestSchema = ResourceInputProperties;

/**
 * The AWSAgreementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgreementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("agreement"),
});

/**
 * The AWSAgreementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgreementResource<
  Props = AWSAgreementProps,
> extends ResourceDeclaration<
  typeof AWSAgreementResourceTypeSchema.Type,
  Props
> {
  /**
   * The AgreementId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgreementId() {
    return this.readOutput(
      "AgreementId",
      Schema.requiredKey(AWSAgreementOutputsSchema.fields.AgreementId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAgreementOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ServerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerId() {
    return this.readOutput(
      "ServerId",
      AWSAgreementOutputsSchema.fields.ServerId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgreementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAgreementOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgreementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgreementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAgreementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgreementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgreementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgreementResource(fields);
}

/**
 * The AWSAgreement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgreement = Effect.fn("AWSAgreement")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgreementProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgreementPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAgreementResourceTypeSchema,
    {
      propsSchema: AWSAgreementPropsSchema,
      requestSchema: AWSAgreementRequestSchema,
      outputsSchema: AWSAgreementOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAgreementResource = createAWSAgreementDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
