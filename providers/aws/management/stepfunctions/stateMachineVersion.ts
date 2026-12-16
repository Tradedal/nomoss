import { makeStepFunctionsClient } from "@nomoss/aws-sdk/sfn";
import {
  type ListStateMachineVersionsInput,
  PublishStateMachineVersionInput,
  PublishStateMachineVersionOutput,
} from "@nomoss/aws-sdk/sfn/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSStateMachineVersionRequestSchema } from "../../generated/resources/stepfunctions/statemachineversion.js";

const identity = Schema.Struct({
  Arn: AwsArn,
  CreationDate: PublishStateMachineVersionOutput.fields.creationDate,
});

const observation = identity.pipe(
  Schema.fieldsAssign({ revision: Schema.optionalKey(Schema.String) }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);

const request = PublishStateMachineVersionInput.pipe(
  Schema.encodeKeys({
    stateMachineArn: "StateMachineArn",
    revisionId: "StateMachineRevisionId",
    description: "Description",
  }),
);

const decodeRequest = Schema.decodeUnknownEffect(request);

const missing = AwsServiceError.hasCode("StateMachineDoesNotExist");

class StateMachineRevisionAlreadyPublished extends Data.TaggedError(
  "StateMachineRevisionAlreadyPublished",
)<{ readonly stateMachineArn: string; readonly revisionId: string }> {}

/**
 * A version is an immutable snapshot of one state machine revision. AWS
 * returns the existing version when publishing that revision again, so the
 * stack checks for a previously published version before claiming ownership.
 *
 * @see ../../../../refs/aws-api-models/models/sfn/service/2016-11-23/sfn-2016-11-23.json (PublishStateMachineVersion, ListStateMachineVersions, and DescribeStateMachine)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 */
export class StepFunctionsStateMachineVersionPolicy extends Context.Service<StepFunctionsStateMachineVersionPolicy>()(
  "@nomoss/aws-provider/management/stepfunctions/stateMachineVersion/StepFunctionsStateMachineVersionPolicy",
  {
    make: Effect.gen(function* () {
      const states = yield* makeStepFunctionsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const versions = (stateMachineArn: string) =>
        Stream.paginate(
          { stateMachineArn } satisfies ListStateMachineVersionsInput,
          (input: ListStateMachineVersionsInput) =>
            states
              .listStateMachineVersions(input)
              .pipe(
                Effect.map(
                  ({ stateMachineVersions, nextToken }) =>
                    [
                      stateMachineVersions,
                      Option.fromUndefinedOr(nextToken).pipe(
                        Option.map((nextToken) => ({ ...input, nextToken })),
                      ),
                    ] as const,
                ),
              ),
        );

      const lookup = ({ Arn }: typeof identity.Type) =>
        versions(Arn.substring(0, Arn.lastIndexOf(":"))).pipe(
          Stream.filter(
            ({ stateMachineVersionArn }) => stateMachineVersionArn === Arn,
          ),
          Stream.mapEffect(({ creationDate }) =>
            states.describeStateMachine({ stateMachineArn: Arn }).pipe(
              Effect.flatMap(({ stateMachineArn, revisionId }) =>
                Schema.decodeUnknownEffect(observation)(
                  Record.filter(
                    {
                      Arn: stateMachineArn,
                      CreationDate: creationDate,
                      revision: revisionId,
                    },
                    Predicate.isNotUndefined,
                  ),
                ),
              ),
            ),
          ),
          Stream.runHead,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Arn", "CreationDate"]),

          ownership: {
            matches: (saved, live) =>
              saved.Arn === live.Arn &&
              saved.CreationDate === live.CreationDate,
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

      const readRevision = (stateMachineArn: string) =>
        states
          .describeStateMachine({ stateMachineArn })
          .pipe(
            Effect.flatMap(({ revisionId }) =>
              Schema.decodeUnknownEffect(Schema.NonEmptyString)(revisionId),
            ),
          );

      const prepare = Effect.fn(
        "StepFunctionsStateMachineVersionPolicy.prepare",
      )(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSStateMachineVersionRequestSchema,
        );

        const desired = yield* decodeRequest(props);

        const revisionId = yield* Option.match(
          Option.fromUndefinedOr(desired.revisionId),
          {
            onSome: Effect.succeed,
            onNone: () => readRevision(desired.stateMachineArn),
          },
        );

        return { ...desired, revisionId };
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: (desired) =>
          versions(desired.stateMachineArn).pipe(
            Stream.mapEffect(({ stateMachineVersionArn }) =>
              states.describeStateMachine({
                stateMachineArn: stateMachineVersionArn,
              }),
            ),
            Stream.filter(
              ({ revisionId }) => revisionId === desired.revisionId,
            ),
            Stream.runHead,
            Effect.filterOrFail(
              Option.isNone,
              () => new StateMachineRevisionAlreadyPublished(desired),
            ),
            Effect.andThen(states.publishStateMachineVersion(desired)),
            Effect.flatMap(({ stateMachineVersionArn, creationDate }) =>
              decodeIdentity({
                Arn: stateMachineVersionArn,
                CreationDate: creationDate,
              }),
            ),
          ),

        matches: (desired, seen) => desired.revisionId === seen.revision,

        destroy: ({ Arn }) =>
          states
            .deleteStateMachineVersion({ stateMachineVersionArn: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    StepFunctionsStateMachineVersionPolicy,
    StepFunctionsStateMachineVersionPolicy.make,
  );
}
