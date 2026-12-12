import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import type { LogGroup } from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { type AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Record,
  Schema,
} from "effect";
import type { AWSLogGroupRequestSchema } from "../../generated/resources/logs/loggroup.js";

type Props = typeof AWSLogGroupRequestSchema.Type;
type Target = { readonly Arn: AwsArn; readonly LogGroupName: string };
const policy = Schema.fromJsonString(Schema.JsonObject);
const encode = Schema.encodeEffect(policy);
const decode = Schema.decodeUnknownEffect(policy);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const indexPolicy = Schema.decodeUnknownEffect(
  Schema.Array(Schema.JsonObject).check(Schema.isMaxLength(1)),
);

const optionalChange = <A>(
  desired: A | undefined,
  previous: A | undefined,
  observed: A | undefined,
) =>
  Option.fromUndefinedOr(desired).pipe(
    Option.map((value) => !Equal.equals(value, observed)),
    Option.getOrElse(() => previous !== undefined && observed !== undefined),
  );

const flagChange = (
  desired: boolean | undefined,
  previous: boolean | undefined,
  observed: boolean | undefined,
) =>
  (desired !== undefined || previous !== undefined) &&
  (desired === true) !== (observed === true);

const flags = (desired: Props, previous: Props, observed: LogGroup) => ({
  retention: optionalChange(
    desired.RetentionInDays,
    previous.RetentionInDays,
    observed.retentionInDays,
  ),
  key: optionalChange(desired.KmsKeyId, previous.KmsKeyId, observed.kmsKeyId),
  protection: flagChange(
    desired.DeletionProtectionEnabled,
    previous.DeletionProtectionEnabled,
    observed.deletionProtectionEnabled,
  ),
  bearer: flagChange(
    desired.BearerTokenAuthenticationEnabled,
    previous.BearerTokenAuthenticationEnabled,
    observed.bearerTokenAuthenticationEnabled,
  ),
});

/**
 * Logs applies these settings after the group exists. A removed declaration
 * resets a setting only if the stack managed it before the update.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutRetentionPolicy, PutDataProtectionPolicy and PutIndexPolicy)
 */
export class LogGroupConfiguration extends Context.Service<LogGroupConfiguration>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/logGroupConfiguration",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;

      const prepare = Effect.fn("LogGroupConfiguration.prepare")(function* (
        props: Props,
      ) {
        const indexes = yield* Option.fromUndefinedOr(
          props.FieldIndexPolicies,
        ).pipe(
          Option.map(indexPolicy),
          Effect.transposeOption,
          Effect.map(Option.flatMap(Arr.head)),
        );

        return {
          props,
          indexes,
          dataProtection: Option.fromUndefinedOr(props.DataProtectionPolicy),
          resourcePolicy: Option.fromUndefinedOr(props.ResourcePolicyDocument),
        };
      });

      const writeSettings = Effect.fn("LogGroupConfiguration.writeSettings")(
        function* (
          target: Target,
          desired: Props,
          previous: Props,
          observed: LogGroup,
        ) {
          const logGroupName = target.LogGroupName;
          const logGroupIdentifier = target.Arn;
          const changed = flags(desired, previous, observed);

          yield* Effect.suspend(() =>
            Option.match(Option.fromUndefinedOr(desired.RetentionInDays), {
              onNone: () => logs.deleteRetentionPolicy({ logGroupName }),
              onSome: (retentionInDays) =>
                logs.putRetentionPolicy({ logGroupName, retentionInDays }),
            }),
          ).pipe(Effect.when(Effect.succeed(changed.retention)));

          yield* Effect.suspend(() =>
            Option.match(Option.fromUndefinedOr(desired.KmsKeyId), {
              onNone: () => logs.disassociateKmsKey({ logGroupName }),
              onSome: (kmsKeyId) =>
                logs.associateKmsKey({ logGroupName, kmsKeyId }),
            }),
          ).pipe(Effect.when(Effect.succeed(changed.key)));

          yield* logs
            .putLogGroupDeletionProtection({
              logGroupIdentifier,
              deletionProtectionEnabled:
                desired.DeletionProtectionEnabled === true,
            })
            .pipe(Effect.when(Effect.succeed(changed.protection)));

          yield* logs
            .putBearerTokenAuthentication({
              logGroupIdentifier,
              bearerTokenAuthenticationEnabled:
                desired.BearerTokenAuthenticationEnabled === true,
            })
            .pipe(Effect.when(Effect.succeed(changed.bearer)));
        },
      );

      const readDataProtection = (logGroupIdentifier: AwsArn) =>
        logs.getDataProtectionPolicy({ logGroupIdentifier }).pipe(
          Effect.flatMap(({ policyDocument }) =>
            Option.fromUndefinedOr(policyDocument).pipe(
              Option.map(decode),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const readIndexes = (Arn: AwsArn) =>
        logs.describeIndexPolicies({ logGroupIdentifiers: [Arn] }).pipe(
          Effect.flatMap(({ indexPolicies }) =>
            Option.fromUndefinedOr(indexPolicies).pipe(
              Option.flatMap((policies) =>
                Arr.findFirst(policies, ({ source }) => source === "LOG_GROUP"),
              ),
              Option.flatMap(({ policyDocument }) =>
                Option.fromUndefinedOr(policyDocument),
              ),
              Option.map(decode),
              Effect.transposeOption,
            ),
          ),
        );

      const readResourcePolicy = (Arn: AwsArn) =>
        logs
          .describeResourcePolicies({
            resourceArn: Arn,
            policyScope: "RESOURCE",
          })
          .pipe(
            Effect.flatMap(({ resourcePolicies }) =>
              Option.fromUndefinedOr(resourcePolicies).pipe(
                Option.flatMap((policies) =>
                  Arr.findFirst(
                    policies,
                    ({ resourceArn }) => resourceArn === Arn,
                  ),
                ),
                Option.map((entry) =>
                  decode(entry.policyDocument).pipe(
                    Effect.map((document) => ({ entry, document })),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
          );

      const reconcile = Effect.fn("LogGroupConfiguration.reconcile")(function* (
        target: Target,
        desiredProps: Props,
        previousProps: Props,
      ) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(desiredProps),
          previous: prepare(previousProps),
        });
        const logGroupIdentifier = target.Arn;
        const manageData =
          Option.isSome(desired.dataProtection) ||
          Option.isSome(previous.dataProtection);
        const manageIndexes =
          Option.isSome(desired.indexes) || Option.isSome(previous.indexes);
        const manageResource =
          Option.isSome(desired.resourcePolicy) ||
          Option.isSome(previous.resourcePolicy);

        const applyDocuments = Effect.fn(
          "LogGroupConfiguration.applyDocuments",
        )(function* () {
          yield* readDataProtection(logGroupIdentifier).pipe(
            Effect.flatMap((observed) =>
              Option.match(desired.dataProtection, {
                onNone: () =>
                  logs
                    .deleteDataProtectionPolicy({ logGroupIdentifier })
                    .pipe(Effect.catchIf(missing, () => Effect.void)),
                onSome: (document) =>
                  encode(document).pipe(
                    Effect.flatMap((policyDocument) =>
                      logs.putDataProtectionPolicy({
                        logGroupIdentifier,
                        policyDocument,
                      }),
                    ),
                  ),
              }).pipe(
                Effect.when(
                  Effect.succeed(
                    !Equal.equals(observed, desired.dataProtection),
                  ),
                ),
              ),
            ),
            Effect.when(Effect.succeed(manageData)),
          );

          yield* readIndexes(logGroupIdentifier).pipe(
            Effect.flatMap((observed) =>
              Option.match(desired.indexes, {
                onNone: () =>
                  logs
                    .deleteIndexPolicy({ logGroupIdentifier })
                    .pipe(Effect.catchIf(missing, () => Effect.void)),
                onSome: (document) =>
                  encode(document).pipe(
                    Effect.flatMap((policyDocument) =>
                      logs.putIndexPolicy({
                        logGroupIdentifier,
                        policyDocument,
                      }),
                    ),
                  ),
              }).pipe(
                Effect.when(
                  Effect.succeed(!Equal.equals(observed, desired.indexes)),
                ),
              ),
            ),
            Effect.when(Effect.succeed(manageIndexes)),
          );

          yield* readResourcePolicy(target.Arn).pipe(
            Effect.flatMap((observed) => {
              const resourceArn = target.Arn;
              const expectedRevisionId = Option.flatMap(observed, ({ entry }) =>
                Option.fromUndefinedOr(entry.revisionId),
              ).pipe(Option.getOrUndefined);

              return Option.match(desired.resourcePolicy, {
                onNone: () =>
                  logs
                    .deleteResourcePolicy({ resourceArn, expectedRevisionId })
                    .pipe(Effect.catchIf(missing, () => Effect.void)),
                onSome: (document) =>
                  encode(document).pipe(
                    Effect.flatMap((policyDocument) =>
                      logs.putResourcePolicy({
                        resourceArn,
                        policyName: "NomossLogDelivery",
                        expectedRevisionId,
                        policyDocument,
                      }),
                    ),
                  ),
              }).pipe(
                Effect.when(
                  Effect.succeed(
                    !Equal.equals(
                      Option.map(observed, ({ document }) => document),
                      desired.resourcePolicy,
                    ),
                  ),
                ),
              );
            }),
            Effect.when(Effect.succeed(manageResource)),
          );
        });

        const confirm = (observed: LogGroup) =>
          Effect.all([
            readDataProtection(logGroupIdentifier).pipe(
              Effect.map((actual) =>
                Equal.equals(actual, desired.dataProtection),
              ),
              Effect.when(Effect.succeed(manageData)),
            ),
            readIndexes(logGroupIdentifier).pipe(
              Effect.map((actual) => Equal.equals(actual, desired.indexes)),
              Effect.when(Effect.succeed(manageIndexes)),
            ),
            readResourcePolicy(target.Arn).pipe(
              Effect.map((actual) =>
                Equal.equals(
                  Option.map(actual, ({ document }) => document),
                  desired.resourcePolicy,
                ),
              ),
              Effect.when(Effect.succeed(manageResource)),
            ),
          ]).pipe(
            Effect.map(
              (documents) =>
                Arr.every(documents, (result) =>
                  Option.getOrElse(result, () => true),
                ) &&
                Arr.every(
                  Record.values(flags(desiredProps, previousProps, observed)),
                  (change) => !change,
                ),
            ),
          );

        return { applyDocuments, confirm };
      });

      return { writeSettings, reconcile };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LogGroupConfiguration,
    LogGroupConfiguration.make,
  );
}
