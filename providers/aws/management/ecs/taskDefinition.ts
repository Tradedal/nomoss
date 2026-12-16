import { makeECSClient } from "@nomoss/aws-sdk/ecs";
import {
  type DescribeTaskDefinitionResponse,
  RegisterTaskDefinitionRequest,
} from "@nomoss/aws-sdk/ecs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSTaskDefinitionRequestSchema } from "../../generated/resources/ecs/taskdefinition.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { registration } from "./requests.js";
import { makeEcsTags, observedTags } from "./tags.js";

const identity = Schema.Struct({
  TaskDefinitionArn: AwsArn.pipe(Schema.brand("AwsEcsTaskDefinitionArn")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({ tags: Schema.optionalKey(observedTags) }),
);

const observe = ({
  taskDefinition,
  tags = [],
}: DescribeTaskDefinitionResponse) =>
  Schema.decodeUnknownEffect(observation)({
    TaskDefinitionArn: taskDefinition?.taskDefinitionArn,
    tags,
  });

/**
 * A registration owns one revision. Only its tags can change in place.
 * Deregistration prevents new launches while tasks already using the revision
 * continue running.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (RegisterTaskDefinition and DeregisterTaskDefinition)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export class EcsTaskDefinitionPolicy extends Context.Service<EcsTaskDefinitionPolicy>()(
  "@nomoss/aws-provider/management/ecs/taskDefinition/EcsTaskDefinitionPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeECSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const prepareTags = yield* makeEcsTags();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ TaskDefinitionArn }) =>
            sdk
              .describeTaskDefinition({
                taskDefinition: TaskDefinitionArn,
                include: ["TAGS"],
              })
              .pipe(
                Effect.flatMap((response) =>
                  observe(response).pipe(
                    Effect.when(
                      Effect.succeed(
                        response.taskDefinition?.status === "ACTIVE",
                      ),
                    ),
                  ),
                ),
                Effect.catchIf(
                  (error) =>
                    Schema.is(AwsServiceError)(error) &&
                    error.code === "ClientException" &&
                    error.message.includes(
                      "Unable to describe task definition",
                    ),
                  () => Effect.succeedNone,
                ),
              ),
          projectOutputs: (found) => Struct.pick(found, ["TaskDefinitionArn"]),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSTaskDefinitionRequestSchema,
            );

            const previous = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSTaskDefinitionRequestSchema),
              ),
              Effect.transposeOption,
            );

            const tags = yield* prepareTags(
              props.Tags,
              Option.getOrUndefined(previous)?.Tags,
            );

            const Family = yield* resolveAwsResourceName(
              generate,
              node,
              props.Family,
            );

            const request = yield* Schema.decodeUnknownEffect(registration)(
              {
                ...props,
                Family,
              },
              { onExcessProperty: "error" },
            ).pipe(
              Effect.flatMap(
                Schema.decodeEffect(RegisterTaskDefinitionRequest),
              ),
            );

            return { request, tags };
          }),

        create: ({ request }) =>
          sdk.registerTaskDefinition(request).pipe(Effect.flatMap(observe)),

        update: ({ tags }, found) =>
          tags.apply(found.TaskDefinitionArn, found.tags ?? []),

        matches: ({ tags }, found) => tags.matches(found.tags ?? []),

        destroy: ({ TaskDefinitionArn }) =>
          sdk.deregisterTaskDefinition({ taskDefinition: TaskDefinitionArn }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EcsTaskDefinitionPolicy,
    EcsTaskDefinitionPolicy.make,
  );
}
