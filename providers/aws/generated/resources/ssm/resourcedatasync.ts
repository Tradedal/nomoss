// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface S3Destination {
  readonly KMSKeyArn?: string;
  readonly BucketPrefix?: string;
  readonly BucketName: string;
  readonly BucketRegion: string;
  readonly SyncFormat: string;
}
const S3Destination = Schema.Struct({
  KMSKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  BucketPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  BucketName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  BucketRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  SyncFormat: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "S3Destination" });
interface AwsOrganizationsSource {
  readonly OrganizationalUnits?: globalThis.ReadonlyArray<string>;
  readonly OrganizationSourceType: string;
}
const AwsOrganizationsSource = Schema.Struct({
  OrganizationalUnits: Schema.optionalKey(Schema.Array(Schema.String)),
  OrganizationSourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
}).annotate({ identifier: "AwsOrganizationsSource" });
interface SyncSource {
  readonly IncludeFutureRegions?: boolean;
  readonly SourceRegions: globalThis.ReadonlyArray<string>;
  readonly SourceType: string;
  readonly AwsOrganizationsSource?: AwsOrganizationsSource;
}
const SyncSource = Schema.Struct({
  IncludeFutureRegions: Schema.optionalKey(Schema.Boolean),
  SourceRegions: Schema.Array(Schema.String),
  SourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  AwsOrganizationsSource: Schema.optionalKey(AwsOrganizationsSource),
}).annotate({ identifier: "SyncSource" });
export interface AWSResourceDataSyncProps {
  readonly S3Destination?: S3Destination;
  readonly KMSKeyArn?: string;
  readonly SyncSource?: SyncSource;
  readonly BucketName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly BucketRegion?: string;
  readonly SyncFormat?: string;
  readonly SyncName: string;
  readonly SyncType?: string;
  readonly BucketPrefix?: string;
}
export const AWSResourceDataSyncResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "resourcedatasync",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KMSKeyArn"],
        ["SyncFormat"],
        ["BucketPrefix"],
        ["SyncName"],
        ["BucketRegion"],
        ["BucketName"],
        ["S3Destination"],
        ["SyncType"],
      ],
    },
    primaryIdentifier: ["/properties/SyncName"],
  });
export const AWSResourceDataSyncPropsSchema = annotateResourceSchema(
  Schema.Struct({
    S3Destination: Schema.optionalKey(S3Destination),
    KMSKeyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    SyncSource: Schema.optionalKey(SyncSource),
    BucketName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["BucketName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ]),
    ),
    BucketRegion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    SyncFormat: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    SyncName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    SyncType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    BucketPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  }),
  AWSResourceDataSyncResourceSchema,
);
export interface AWSResourceDataSyncOutputs {
  readonly SyncName: string;
}
export const AWSResourceDataSyncOutputsSchema = Schema.Struct({
  SyncName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});
export interface AWSResourceDataSyncRequest {
  readonly S3Destination?: S3Destination;
  readonly KMSKeyArn?: string;
  readonly SyncSource?: SyncSource;
  readonly BucketName?: string;
  readonly BucketRegion?: string;
  readonly SyncFormat?: string;
  readonly SyncName: string;
  readonly SyncType?: string;
  readonly BucketPrefix?: string;
}
export const AWSResourceDataSyncRequestSchema = Schema.Struct({
  S3Destination: Schema.optionalKey(S3Destination),
  KMSKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  SyncSource: Schema.optionalKey(SyncSource),
  BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SyncFormat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  SyncName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  BucketPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});
/**
 * The AWSResourceDataSyncRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourceDataSyncRelationshipIssues = [];
export const AWSResourceDataSyncResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("resourcedatasync"),
});
/**
 * The AWSResourceDataSyncResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSResourceDataSyncResource<
  Props = AWSResourceDataSyncProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "resourcedatasync";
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
        service: "ssm",
        resource: "resourcedatasync",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get SyncName(): Required<AWSResourceDataSyncOutputs>["SyncName"] {
    const value: Required<AWSResourceDataSyncOutputs>["SyncName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SyncName",
        AWSResourceDataSyncOutputsSchema.fields.SyncName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSResourceDataSyncOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourceDataSyncOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSResourceDataSyncDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDataSyncResource<Props> {
  const resource: AWSResourceDataSyncResource<Props> =
    new AWSResourceDataSyncResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSResourceDataSync resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResourceDataSync = Effect.fn("AWSResourceDataSync")(
  function* (input: { logicalId: string; props: AWSResourceDataSyncProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourceDataSyncPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourceDataSyncResourceTypeSchema, {
      propsSchema: AWSResourceDataSyncPropsSchema,
      requestSchema: AWSResourceDataSyncRequestSchema,
      outputsSchema: AWSResourceDataSyncOutputsSchema,
      props,
    });
    const resource: AWSResourceDataSyncResource =
      createAWSResourceDataSyncDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
