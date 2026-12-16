import { makeStepFunctionsClient } from "@nomoss/aws-sdk/sfn";
import {
  CreateActivityInput,
  EncryptionConfiguration,
} from "@nomoss/aws-sdk/sfn/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Record, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSActivityRequestSchema } from "../../generated/resources/stepfunctions/activity.js";
import { stepFunctionsTagging, stepFunctionsTagList } from "./tagging.js";

const identity = Schema.Struct({ Arn: AwsArn });

const observation = identity.pipe(
  Schema.fieldsAssign({ tags: Schema.optionalKey(stepFunctionsTagList) }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);

const requestSchema = CreateActivityInput.pipe(
  Schema.fieldsAssign({
    encryptionConfiguration: Schema.optionalKey(
      EncryptionConfiguration.pipe(
        Schema.encodeKeys({
          type: "Type",
          kmsKeyId: "KmsKeyId",
          kmsDataKeyReusePeriodSeconds: "KmsDataKeyReusePeriodSeconds",
        }),
      ),
    ),
  }),
  Schema.encodeKeys({
    name: "Name",
    encryptionConfiguration: "EncryptionConfiguration",
  }),
);

const decodeRequest = Schema.decodeUnknownEffect(requestSchema);

const missing = AwsServiceError.hasCode("ActivityDoesNotExist");

/**
 * Step Functions reuses the ARN when an activity name is reused. Creation
 * includes a stack claim as a tag, and a read checks that claim before the
 * stack changes the activity's tags or deletes it.
 *
 * @see ../../../../refs/aws-api-models/models/sfn/service/2016-11-23/sfn-2016-11-23.json (CreateActivity, DescribeActivity, and DeleteActivity)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class StepFunctionsActivityPolicy extends Context.Service<StepFunctionsActivityPolicy>()(
  "@nomoss/aws-provider/management/stepfunctions/activity/StepFunctionsActivityPolicy",
  {
    make: Effect.gen(function* () {
      const states = yield* makeStepFunctionsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;
      const tags = yield* stepFunctionsTagging;

      const lookup = ({ Arn }: typeof identity.Type, node: ResourceNode) =>
        states.describeActivity({ activityArn: Arn }).pipe(
          Effect.andThen(tags.read(Arn)),
          Effect.flatMap((live) =>
            tags.verifyOwner(node, Arn, live).pipe(
              Effect.map((): typeof observation.Type => ({
                Arn,
                tags: live,
              })),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: Struct.pick(["Arn"]) },
        "2 minutes",
      );

      const previousTags = (current: ResourceNode) =>
        model
          .decodeProps(current, AWSActivityRequestSchema)
          .pipe(
            Effect.flatMap(({ Tags }) => tags.prepare(current, Tags ?? [])),
          );

      const prepare = Effect.fn("StepFunctionsActivityPolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const { Tags, ...props } = yield* model.decodeProps(
            node,
            AWSActivityRequestSchema,
          );

          const request = yield* decodeRequest(props);

          const aws = yield* environment.resolve();
          const Arn = yield* environment.formatArn(aws, {
            service: "states",
            resource: `activity:${request.name}`,
          });

          const owned = yield* tags.prepare(node, Tags ?? []);

          const previous = yield* Option.match(update, {
            onNone: () => Effect.succeed({}),
            onSome: ({ current }) => previousTags(current),
          });

          return {
            node,
            Arn,
            request,
            owned,
            changes: tags.reconcile(owned, previous),
          };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ node, Arn, request, owned }) =>
          lookup({ Arn }, node).pipe(
            Effect.andThen(
              states.createActivity({ ...request, tags: Record.values(owned) }),
            ),
            Effect.flatMap(({ activityArn }) =>
              decodeIdentity({ Arn: activityArn }),
            ),
          ),

        update: ({ changes }, saved) =>
          tags.write(saved.Arn, saved.tags ?? [], changes),

        matches: ({ changes }, seen) => changes.matches(seen.tags ?? []),

        destroy: ({ Arn }) =>
          states
            .deleteActivity({ activityArn: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    StepFunctionsActivityPolicy,
    StepFunctionsActivityPolicy.make,
  );
}
