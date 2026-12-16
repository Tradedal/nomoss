import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import {
  CompositeAlarm,
  PutCompositeAlarmInput,
  Tag,
} from "@nomoss/aws-sdk/cloudwatch/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSCompositeAlarmRequestSchema } from "../../generated/resources/cloudwatch/compositealarm.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { unorderedStrings } from "./settings.js";
import { cloudWatchTagging } from "./tagging.js";

const identity = Schema.Struct({
  AlarmName: PutCompositeAlarmInput.fields.AlarmName.pipe(
    Schema.brand("AwsCloudWatchAlarmName"),
  ),
  Arn: AwsArn,
});
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const makeRequest = Schema.decodeUnknownEffect(PutCompositeAlarmInput);
const configurationKeys = Struct.keys(
  Struct.omit(PutCompositeAlarmInput.fields, ["AlarmName", "Tags"]),
);
const alarmFields = CompositeAlarm.fields;
/**
 * An omitted action list has no recipients. CloudWatch enables actions by
 * default, and we compare the effective settings after reading them back.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (PutCompositeAlarmInput)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultTypeKey and toEquivalence)
 */
const actions = (field: typeof alarmFields.AlarmActions) =>
  field.schema.pipe(
    Schema.overrideToEquivalence(() => unorderedStrings),
    Schema.withDecodingDefaultTypeKey(Effect.succeed([])),
  );

const configurationDefaults = {
  AlarmActions: actions(alarmFields.AlarmActions),
  OKActions: actions(alarmFields.OKActions),
  InsufficientDataActions: actions(alarmFields.InsufficientDataActions),
  ActionsEnabled: alarmFields.ActionsEnabled.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed(true)),
  ),
};
const configuration = CompositeAlarm.mapFields(
  Struct.pick(configurationKeys),
).pipe(Schema.fieldsAssign(configurationDefaults));
const decodeConfiguration = Schema.decodeUnknownEffect(configuration);
const equivalentAlarm = Schema.toEquivalence(configuration);
const observation = identity.pipe(
  Schema.fieldsAssign({
    Alarm: Schema.optionalKey(Schema.toType(configuration)),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

class CloudWatchCompositeAlarmAlreadyExists extends Data.TaggedError(
  "CloudWatchCompositeAlarmAlreadyExists",
)<{ readonly AlarmName: string }> {}

const normalize = (
  alarm: PutCompositeAlarmInput | CompositeAlarm,
  key: typeof identity.Type,
) => {
  const localArnPrefix = Str.takeLeft(key.Arn.length - key.AlarmName.length)(
    key.Arn,
  );

  return decodeConfiguration(alarm).pipe(
    Effect.map((settings) =>
      Struct.evolve(settings, {
        ActionsSuppressor: (name) =>
          Match.value(name).pipe(
            Match.when(undefined, () => undefined),
            Match.when(Str.startsWith(localArnPrefix), (arn) =>
              arn.substring(localArnPrefix.length),
            ),
            Match.orElse((value) => value),
          ),
      }),
    ),
  );
};

/**
 * The CloudWatchCompositeAlarmPolicy service manages the rule and actions of
 * a composite alarm independently of its current alarm state. AWS keeps
 * the state when it replaces the configuration, and refuses to remove an
 * alarm involved in a cycle until an alarm rule breaks the dependency.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (PutCompositeAlarm and DescribeAlarms)
 */
export class CloudWatchCompositeAlarmPolicy extends Context.Service<CloudWatchCompositeAlarmPolicy>()(
  "@nomoss/aws-provider/management/cloudwatch/compositeAlarm/CloudWatchCompositeAlarmPolicy",
  {
    make: Effect.gen(function* () {
      const cloudwatch = yield* makeCloudWatchClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const environment = yield* AwsEnvironment;
      const tags = yield* cloudWatchTagging;
      const resolve = yield* Effect.cached(environment.resolve());

      const lookup = ({ AlarmName }: typeof identity.Type) =>
        cloudwatch
          .describeAlarms({
            AlarmNames: [AlarmName],
            AlarmTypes: ["CompositeAlarm"],
          })
          .pipe(
            Effect.flatMap(({ CompositeAlarms }) =>
              Arr.findFirst(
                CompositeAlarms ?? [],
                (alarm) => alarm.AlarmName === AlarmName,
              ).pipe(
                Option.map((Alarm) =>
                  decodeIdentity({ AlarmName, Arn: Alarm.AlarmArn }).pipe(
                    Effect.flatMap((key) =>
                      normalize(Alarm, key).pipe(
                        Effect.zipWith(
                          tags.read(key.Arn),
                          (Alarm, Tags): typeof observation.Type => ({
                            ...key,
                            Alarm,
                            Tags,
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
          );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Arn", "AlarmName"]),
          ownership: {
            matches: (saved, seen) => saved.Arn === seen.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );
      const prepareTags = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSCompositeAlarmRequestSchema)
          .pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? [])));

      const prepare = Effect.fn("CloudWatchCompositeAlarmPolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const props = yield* model.decodeProps(
            node,
            AWSCompositeAlarmRequestSchema,
          );
          const AlarmName = yield* resolveAwsResourceName(
            nameFor,
            node,
            props.AlarmName,
          );

          const aws = yield* resolve;
          const Arn = yield* environment.formatArn(aws, {
            service: "cloudwatch",
            resource: `alarm:${AlarmName}`,
          });
          const key = yield* decodeIdentity({ Arn, AlarmName });
          const { Tags, ...settings } = props;
          const request = yield* makeRequest({ ...settings, AlarmName });
          const expected = yield* normalize(request, key);

          const owned = yield* tags.prepare(Tags ?? []);
          const previous = yield* Option.match(update, {
            onNone: () => Effect.succeed({}),
            onSome: ({ current }) => prepareTags(current),
          });

          return {
            key,
            request,
            expected,
            owned,
            changes: tags.reconcile(owned, previous),
          };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ key, request, owned }) =>
          cloudwatch
            .describeAlarms({
              AlarmNames: [key.AlarmName],
              AlarmTypes: ["CompositeAlarm", "MetricAlarm", "LogAlarm"],
            })
            .pipe(
              Effect.filterOrFail(
                ({ CompositeAlarms, MetricAlarms, LogAlarms }) =>
                  Arr.every(
                    [
                      CompositeAlarms ?? [],
                      MetricAlarms ?? [],
                      LogAlarms ?? [],
                    ],
                    (alarms) => alarms.length === 0,
                  ),
                () => new CloudWatchCompositeAlarmAlreadyExists(key),
              ),
              Effect.andThen(
                cloudwatch.putCompositeAlarm({
                  ...request,
                  Tags: Record.values(owned),
                }),
              ),
              Effect.map(() => key),
            ),
        update: ({ request, changes }, saved) =>
          cloudwatch
            .putCompositeAlarm({
              ...request,
              AlarmName: saved.AlarmName,
            })
            .pipe(
              Effect.andThen(tags.write(saved.Arn, saved.Tags ?? [], changes)),
            ),
        matches: ({ expected, changes }, { Alarm, Tags }) =>
          Alarm !== undefined &&
          equivalentAlarm(expected, Alarm) &&
          changes.matches(Tags ?? []),
        destroy: ({ AlarmName }) =>
          cloudwatch.deleteAlarms({ AlarmNames: [AlarmName] }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchCompositeAlarmPolicy,
    CloudWatchCompositeAlarmPolicy.make,
  );
}
