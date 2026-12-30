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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("\\d{12}", "u"),
);

const BucketOwner = Schema.String.annotate({
  description: "The AWS account number that owns the S3 bucket.",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "BucketOwner",
  }),
);

const BucketName = Schema.String.annotate({
  description:
    "The name of the S3 bucket where RDP connection recordings are stored.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp (?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
    identifier: "BucketName",
  }),
);

const S3Bucket = Schema.Struct({
  BucketOwner: BucketOwner,
  BucketName: BucketName,
}).annotate({
  description: "The S3 bucket where RDP connection recordings are stored.",
  identifier: "S3Bucket",
});

const S3Buckets = Schema.Array(S3Bucket)
  .annotate({
    description: "The S3 bucket where RDP connection recordings are stored.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "S3Buckets",
    }),
  );

const RecordingDestinations = Schema.Struct({ S3Buckets: S3Buckets }).annotate({
  description: "Determines where recordings of RDP connections are stored.",
  identifier: "RecordingDestinations",
});

const KMSKeyArn = Schema.String.annotate({
  description:
    "The ARN of a AWS KMS key that is used to encrypt data while it is being processed by the service. This key must exist in the same AWS Region as the node you start an RDP connection to.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KMSKeyArn",
  }),
);

const ResourceInputProperties = Schema.Struct({
  ConnectionRecordingPreferences: Schema.optionalKey(
    Schema.Struct({
      RecordingDestinations: RecordingDestinations,
      KMSKeyArn: KMSKeyArn,
    }).annotate({
      description:
        "The set of preferences used for recording RDP connections in the requesting AWS account and AWS Region. This includes details such as which S3 bucket recordings are stored in.",
    }),
  ),
});

export type AWSPreferencesProps = typeof AWSPreferencesPropsSchema.Type;

export const AWSPreferencesResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ssmguiconnect",
    resource: "preferences",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  },
);

export const AWSPreferencesPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPreferencesResourceSchema,
);

export type AWSPreferencesOutputs = typeof AWSPreferencesOutputsSchema.Type;

export const AWSPreferencesOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Account Id that the preference is associated with, used as the unique identifier for this resource.",
    }).check(resourcePattern_3),
  ),
});

export type AWSPreferencesRequest = typeof AWSPreferencesRequestSchema.Type;

export const AWSPreferencesRequestSchema = ResourceInputProperties;

/**
 * The AWSPreferencesResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPreferencesResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmguiconnect"),
  resource: Schema.tag("preferences"),
});

/**
 * The AWSPreferencesResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPreferencesResource<
  Props = AWSPreferencesProps,
> extends ResourceDeclaration<
  typeof AWSPreferencesResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSPreferencesOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPreferencesOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPreferencesOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPreferencesDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPreferencesDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPreferencesResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPreferencesResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPreferencesResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPreferencesResource(fields);
}

/**
 * The AWSPreferences function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPreferences = Effect.fn("AWSPreferences")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPreferencesProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPreferencesPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPreferencesResourceTypeSchema,
    {
      propsSchema: AWSPreferencesPropsSchema,
      requestSchema: AWSPreferencesRequestSchema,
      outputsSchema: AWSPreferencesOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPreferencesResource = createAWSPreferencesDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
