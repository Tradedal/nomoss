import { makeS3Client } from "@nomoss/aws/s3";
import * as S3 from "@nomoss/aws/s3/schemas";
import { Context, Effect, Equal, Layer, Option, Schema } from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  checksumAlgorithm,
  defined,
} from "./bucketRequests.js";

const notification = (Filter?: {
  readonly S3Key: {
    readonly Rules: ReadonlyArray<{
      readonly Name: string;
      readonly Value: string;
    }>;
  };
}) => Filter && { Key: { FilterRules: Filter.S3Key.Rules } };

/**
 * Bucket settings have separate native reset operations. Preparation and
 * apply keep the app's request to remove a setting distinct from an
 * unchanged declaration.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketSettings extends Context.Service<S3BucketSettings>()(
  "@nomoss/aws/management/s3/bucketSettings/S3BucketSettings",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      /**
       * The prepare service method validates requests for settings that
       * each have one configuration per bucket. A previously declared setting
       * becomes eligible for removal when the application omits it.
       *
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect and toType)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (all and transposeOption)
       */
      const prepare = Effect.fn("S3BucketSettings.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const setting = <K extends keyof AWSBucketRequest, A>(
          key: K,
          prepare: (
            value: NonNullable<AWSBucketRequest[K]>,
          ) => Effect.Effect<A, Schema.SchemaError>,
        ) => {
          const changed = !Equal.equals(desired[key], previous[key]);
          const value = Option.fromUndefinedOr(desired[key]);

          return value.pipe(
            Option.filter(() => changed),
            Option.map(prepare),
            Effect.transposeOption,
            Effect.map((request) => ({
              request,
              clear: changed && Option.isNone(value),
            })),
          );
        };

        return yield* Effect.all({
          AccelerateConfiguration: setting(
            "AccelerateConfiguration",
            ({ AccelerationStatus: Status }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketAccelerateConfigurationRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                AccelerateConfiguration: { Status },
              }),
          ),

          BucketEncryption: setting(
            "BucketEncryption",
            ({ ServerSideEncryptionConfiguration }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketEncryptionRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                ServerSideEncryptionConfiguration: {
                  Rules: ServerSideEncryptionConfiguration.map(
                    ({
                      BucketKeyEnabled,
                      ServerSideEncryptionByDefault,
                      BlockedEncryptionTypes,
                    }) =>
                      defined({
                        BucketKeyEnabled,
                        ApplyServerSideEncryptionByDefault:
                          ServerSideEncryptionByDefault,
                        BlockedEncryptionTypes,
                      }),
                  ),
                },
              }),
          ),

          CorsConfiguration: setting("CorsConfiguration", ({ CorsRules }) =>
            Schema.decodeUnknownEffect(Schema.toType(S3.PutBucketCorsRequest))({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              CORSConfiguration: {
                CORSRules: CorsRules.map(
                  ({
                    AllowedHeaders,
                    AllowedMethods,
                    AllowedOrigins,
                    ExposedHeaders,
                    Id,
                    MaxAge,
                  }) =>
                    defined({
                      ID: Id,
                      AllowedHeaders,
                      AllowedMethods,
                      AllowedOrigins,
                      ExposedHeaders,
                      MaxAgeSeconds: MaxAge,
                    }),
                ),
              },
            }),
          ),

          LoggingConfiguration: setting(
            "LoggingConfiguration",
            ({ DestinationBucketName, LogFilePrefix, TargetObjectKeyFormat }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketLoggingRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                BucketLoggingStatus: {
                  LoggingEnabled: defined({
                    TargetBucket: DestinationBucketName ?? target.Bucket,
                    TargetPrefix: LogFilePrefix ?? "",
                    TargetObjectKeyFormat,
                  }),
                },
              }),
          ),

          NotificationConfiguration: setting(
            "NotificationConfiguration",
            ({
              EventBridgeConfiguration,
              LambdaConfigurations,
              QueueConfigurations,
              TopicConfigurations,
            }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketNotificationConfigurationRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                NotificationConfiguration: defined({
                  EventBridgeConfiguration: Option.liftPredicate(
                    EventBridgeConfiguration?.EventBridgeEnabled,
                    (enabled) => enabled === true,
                  ).pipe(
                    Option.map(() => ({})),
                    Option.getOrUndefined,
                  ),
                  LambdaFunctionConfigurations: LambdaConfigurations?.map(
                    ({ Function: LambdaFunctionArn, Event, Filter }) =>
                      defined({
                        LambdaFunctionArn,
                        Events: [Event],
                        Filter: notification(Filter),
                      }),
                  ),
                  QueueConfigurations: QueueConfigurations?.map(
                    ({ Queue: QueueArn, Event, Filter }) =>
                      defined({
                        QueueArn,
                        Events: [Event],
                        Filter: notification(Filter),
                      }),
                  ),
                  TopicConfigurations: TopicConfigurations?.map(
                    ({ Topic: TopicArn, Event, Filter }) =>
                      defined({
                        TopicArn,
                        Events: [Event],
                        Filter: notification(Filter),
                      }),
                  ),
                }),
              }),
          ),

          ReplicationConfiguration: setting(
            "ReplicationConfiguration",
            ({ Role, Rules }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketReplicationRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                ReplicationConfiguration: {
                  Role,
                  Rules: Rules.map((rule) =>
                    defined({
                      DeleteMarkerReplication: rule.DeleteMarkerReplication,
                      Destination: rule.Destination,
                      ID: rule.Id,
                      Prefix: rule.Prefix,
                      Priority: rule.Priority,
                      SourceSelectionCriteria: rule.SourceSelectionCriteria,
                      Status: rule.Status,
                      Filter:
                        rule.Filter &&
                        defined({
                          Prefix: rule.Filter.Prefix,
                          Tag: rule.Filter.TagFilter,
                          And:
                            rule.Filter.And &&
                            defined({
                              Prefix: rule.Filter.And.Prefix,
                              Tags: rule.Filter.And.TagFilters,
                            }),
                        }),
                    }),
                  ),
                },
              }),
          ),

          WebsiteConfiguration: setting(
            "WebsiteConfiguration",
            ({
              ErrorDocument,
              IndexDocument,
              RedirectAllRequestsTo,
              RoutingRules,
            }) =>
              Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketWebsiteRequest),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                WebsiteConfiguration: defined({
                  ErrorDocument: Option.fromUndefinedOr(ErrorDocument).pipe(
                    Option.map((Key) => ({ Key })),
                    Option.getOrUndefined,
                  ),
                  IndexDocument: Option.fromUndefinedOr(IndexDocument).pipe(
                    Option.map((Suffix) => ({ Suffix })),
                    Option.getOrUndefined,
                  ),
                  RedirectAllRequestsTo,
                  RoutingRules: RoutingRules?.map(
                    ({
                      RedirectRule: Redirect,
                      RoutingRuleCondition: Condition,
                    }) => defined({ Redirect, Condition }),
                  ),
                }),
              }),
          ),
        });
      });

      type BucketSettings = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The apply service method uses the native reset for each managed
       * setting. S3 logging, for example, clears through an empty logging status;
       * CORS clears through DeleteBucketCors.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketLogging and DeleteBucketCors)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (when)
       */
      const apply = Effect.fn("S3BucketSettings.apply")(function* (
        target: BucketTarget,
        settings: BucketSettings,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        yield* Option.match(settings.AccelerateConfiguration.request, {
          onSome: s3.putBucketAccelerateConfiguration,
          onNone: () =>
            s3
              .putBucketAccelerateConfiguration({
                Bucket,
                ExpectedBucketOwner,
                AccelerateConfiguration: { Status: "Suspended" },
              })
              .pipe(
                Effect.when(
                  Effect.succeed(settings.AccelerateConfiguration.clear),
                ),
              ),
        });

        yield* Option.match(settings.BucketEncryption.request, {
          onSome: s3.putBucketEncryption,
          onNone: () =>
            s3
              .deleteBucketEncryption(target)
              .pipe(
                Effect.when(Effect.succeed(settings.BucketEncryption.clear)),
              ),
        });

        yield* Option.match(settings.CorsConfiguration.request, {
          onSome: s3.putBucketCors,
          onNone: () =>
            s3
              .deleteBucketCors(target)
              .pipe(
                Effect.when(Effect.succeed(settings.CorsConfiguration.clear)),
              ),
        });

        yield* Option.match(settings.LoggingConfiguration.request, {
          onSome: s3.putBucketLogging,
          onNone: () =>
            s3
              .putBucketLogging({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                BucketLoggingStatus: {},
              })
              .pipe(
                Effect.when(
                  Effect.succeed(settings.LoggingConfiguration.clear),
                ),
              ),
        });

        yield* Option.match(settings.NotificationConfiguration.request, {
          onSome: s3.putBucketNotificationConfiguration,
          onNone: () =>
            s3
              .putBucketNotificationConfiguration({
                Bucket,
                ExpectedBucketOwner,
                NotificationConfiguration: {},
              })
              .pipe(
                Effect.when(
                  Effect.succeed(settings.NotificationConfiguration.clear),
                ),
              ),
        });

        yield* Option.match(settings.ReplicationConfiguration.request, {
          onSome: s3.putBucketReplication,
          onNone: () =>
            s3
              .deleteBucketReplication(target)
              .pipe(
                Effect.when(
                  Effect.succeed(settings.ReplicationConfiguration.clear),
                ),
              ),
        });

        yield* Option.match(settings.WebsiteConfiguration.request, {
          onSome: s3.putBucketWebsite,
          onNone: () =>
            s3
              .deleteBucketWebsite(target)
              .pipe(
                Effect.when(
                  Effect.succeed(settings.WebsiteConfiguration.clear),
                ),
              ),
        });
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketSettingsLayer = Layer.effect(
  S3BucketSettings,
  S3BucketSettings.make,
);
