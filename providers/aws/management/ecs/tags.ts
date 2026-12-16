import { makeECSClient } from "@nomoss/aws-sdk/ecs";
import { Tag } from "@nomoss/aws-sdk/ecs/schemas";
import { Effect, Match, Schema, Stream } from "effect";
import type { AWSTaskDefinitionRequest } from "../../generated/resources/ecs/taskdefinition.js";
import { resourceRequest } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";

const tag = Tag.pipe(
  Schema.fieldsAssign({ key: Schema.requiredKey(Tag.fields.key) }),
);

export const observedTags = Schema.Array(tag);
export const declaredTag = resourceRequest(tag);

/**
 * ECS returns lowercase tag fields. The saved declaration uses CloudFormation
 * names, and only keys from that declaration may be removed on update.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (TagResource and UntagResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
 */
export const makeEcsTags = Effect.fnUntraced(function* () {
  const sdk = yield* makeECSClient;
  const service = yield* AwsResourceTags;

  const tags = service.forResource({
    declared: Schema.Array(declaredTag),
    observed: observedTags,
    key: ({ key }) => key,
    equivalent: ({ value: a = "" }, { value: b = "" }) => a === b,
  });

  return Effect.fnUntraced(function* (
    desired: AWSTaskDefinitionRequest["Tags"] = [],
    previous: AWSTaskDefinitionRequest["Tags"] = [],
  ) {
    const next = yield* tags.prepare(desired);
    const prior = yield* tags.prepare(previous);

    const comparison = tags.reconcile(next, prior);

    const apply = (resourceArn: string, live: typeof observedTags.Type) =>
      comparison.planWrites.incremental(Effect.succeed(live)).pipe(
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              RemoveTags: ({ tags }) =>
                sdk.untagResource({
                  resourceArn,
                  tagKeys: tags.map(({ key }) => key),
                }),
              UpsertTags: ({ tags }) => sdk.tagResource({ resourceArn, tags }),
            }),
          ),
        ),
      );

    return { apply, matches: comparison.matches };
  });
});
