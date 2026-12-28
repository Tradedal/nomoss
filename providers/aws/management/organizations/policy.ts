import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import {
  CreatePolicyRequest,
  PolicyTargetId,
  PolicyType,
  Tag,
} from "@nomoss/aws-sdk/organizations/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  AWSPolicyOutputsSchema,
  AWSPolicyRequestSchema,
} from "../../generated/resources/organizations/policy.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { organizationPolicyDocument as document } from "./document.js";
import { organizationTags } from "./tags.js";

const fields = AWSPolicyOutputsSchema.fields;
const identity = Schema.Struct({
  Id: Schema.requiredKey(fields.Id).pipe(
    Schema.brand("AwsOrganizationsPolicyId"),
  ),
});

const snapshot = identity.mapFields(
  Struct.assign({
    Arn: fields.Arn,
    AwsManaged: fields.AwsManaged,
    Name: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(PolicyType),
    Content: Schema.optionalKey(Schema.JsonObject),
    Targets: Schema.optionalKey(Schema.Array(PolicyTargetId)),
    Owned: Schema.optionalKey(Schema.Array(PolicyTargetId)),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

class PolicyChangeRejected extends Data.TaggedError("PolicyChangeRejected")<{
  readonly message: string;
}> {}

/**
 * PolicyManagement attaches the policy at the declared roots, OUs or accounts.
 * A retry compares direct attachments with the two declarations before sending
 * another request. New attachments precede withdrawals to keep the previous
 * protection in place if an attachment fails.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (AttachPolicy, DetachPolicy, ListTargetsForPolicy, and ListPoliciesForTarget)
 */
export class PolicyManagement extends Context.Service<PolicyManagement>()(
  "@nomoss/aws-provider/management/organizations/policy/PolicyManagement",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const tags = yield* organizationTags();

      const targets = (yield* AwsResourceEntries).forEntries(
        "TargetIds",
        (value: string) => value,
        (a, b) => a === b,
      );

      const decode = Schema.decodeUnknownEffect(snapshot);
      const missing = AwsServiceError.hasCode("PolicyNotFoundException");

      const readTargets = (PolicyId: string) =>
        aws.listTargetsForPolicyPages({ PolicyId }).pipe(
          Stream.flatMap(({ Targets }) => Stream.fromIterable(Targets ?? [])),
          Stream.mapEffect(({ TargetId }) =>
            Schema.decodeUnknownEffect(PolicyTargetId)(TargetId),
          ),
          Stream.runCollect,
        );

      const direct = (
        PolicyId: string,
        TargetId: string,
        Filter: typeof PolicyType.Type,
      ) =>
        aws.listPoliciesForTargetPages({ TargetId, Filter }).pipe(
          Stream.flatMap(({ Policies }) => Stream.fromIterable(Policies ?? [])),
          Stream.filter(({ Id }) => Id === PolicyId),
          Stream.runHead,
          Effect.map(Option.isSome),
        );

      const enabled = (type: typeof PolicyType.Type) =>
        aws.listRootsPages({}).pipe(
          Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
          Stream.flatMap(({ PolicyTypes }) =>
            Stream.fromIterable(PolicyTypes ?? []),
          ),
          Stream.filter(
            ({ Type, Status }) => Type === type && Status === "ENABLED",
          ),
          Stream.runHead,
          Effect.flatMap((result) =>
            Effect.fromOption(
              result,
              () =>
                new PolicyChangeRejected({
                  message: type + " is not enabled on the organization root.",
                }),
            ),
          ),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }, node) =>
            aws.describePolicy({ PolicyId: Id }).pipe(
              Effect.flatMap(({ Policy }) =>
                Effect.all({
                  Tags: tags.list(Id),
                  Targets: readTargets(Id),
                  Owned: model
                    .decodeProps(node, AWSPolicyRequestSchema)
                    .pipe(Effect.map(({ TargetIds }) => TargetIds ?? [])),
                  Content: document.decode(Policy?.Content),
                }).pipe(
                  Effect.flatMap((extra) =>
                    decode({ ...Policy?.PolicySummary, ...extra }),
                  ),
                ),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["Id", "Arn", "AwsManaged"]),

          ownership: {
            matches: (saved, seen) => saved.Id === seen.Id,
            onMismatch: () =>
              new PolicyChangeRejected({
                message: "AWS returned a different policy identity.",
              }),
          },
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: snapshot,
        verifyRead: true,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSPolicyRequestSchema,
            );

            const prev = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSPolicyRequestSchema),
              ),
              Effect.transposeOption,
            );
            const prior = Option.getOrUndefined(prev);

            const content = yield* document.decode(props.Content);
            const Content = yield* document.encode(content);
            const request = yield* Schema.decodeUnknownEffect(
              CreatePolicyRequest,
            )({ ...props, Description: props.Description ?? "", Content });

            const change = yield* tags.reconcile(props.Tags, prior?.Tags);
            const desired = yield* targets.prepare(props.TargetIds ?? []);
            const previous = yield* targets.prepare(prior?.TargetIds ?? []);
            const comparison = targets.compare(desired, previous);

            const documentMatches = (seen: typeof snapshot.Type) =>
              seen.Type === request.Type &&
              seen.Name === request.Name &&
              (seen.Description ?? "") === request.Description &&
              seen.Content !== undefined &&
              document.equivalent(content, seen.Content);

            const attach = Effect.fnUntraced(function* (
              seen: typeof snapshot.Type,
            ) {
              yield* comparison.planChanges(readTargets(seen.Id)).pipe(
                Stream.runForEach(({ changed, removed }) =>
                  Effect.gen(function* () {
                    yield* enabled(request.Type).pipe(
                      Effect.when(Effect.succeed(changed.length > 0)),
                    );

                    yield* Effect.forEach(changed, (TargetId) =>
                      direct(seen.Id, TargetId, request.Type).pipe(
                        Effect.flatMap((attached) =>
                          aws
                            .attachPolicy({ PolicyId: seen.Id, TargetId })
                            .pipe(Effect.when(Effect.succeed(!attached))),
                        ),
                      ),
                    );

                    yield* Effect.forEach(changed, (target) =>
                      direct(seen.Id, target, request.Type).pipe(
                        stabilization.waitFor(
                          (attached) => attached,
                          "3 minutes",
                        ),
                      ),
                    );

                    yield* Effect.forEach(removed, (TargetId) =>
                      direct(seen.Id, TargetId, request.Type).pipe(
                        Effect.flatMap((attached) =>
                          aws
                            .detachPolicy({ PolicyId: seen.Id, TargetId })
                            .pipe(Effect.when(Effect.succeed(attached))),
                        ),
                      ),
                    );
                  }).pipe(
                    Effect.catch((cause) =>
                      comparison.planChanges(readTargets(seen.Id)).pipe(
                        Stream.runHead,
                        Effect.flatMap((remaining) =>
                          Effect.fail(
                            new PolicyChangeRejected({
                              message:
                                Option.match(remaining, {
                                  onNone: () =>
                                    "AWS now reports all requested attachments.",
                                  onSome: ({ changed, removed }) =>
                                    "Remaining policy changes for " +
                                    seen.Id +
                                    ": attach " +
                                    changed.join(", ") +
                                    "; detach " +
                                    removed.join(", ") +
                                    ".",
                                }) +
                                " " +
                                cause.message,
                            }),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              );
            });

            return { request, change, comparison, documentMatches, attach };
          }),

        create: ({ request }) =>
          aws
            .createPolicy(request)
            .pipe(
              Effect.flatMap(({ Policy }) => decode(Policy?.PolicySummary)),
            ),

        configureAfterCreate: ({ attach }, seen) => attach(seen),

        matches: ({ documentMatches, change, comparison }, seen) =>
          documentMatches(seen) &&
          change.matches(seen.Tags ?? []) &&
          comparison.matches(seen.Targets ?? []),

        update: ({ request, change, documentMatches, attach }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) =>
                actual.Type === request.Type &&
                (actual.AwsManaged === false || documentMatches(actual)),
              () =>
                new PolicyChangeRejected({
                  message:
                    "AWS-managed policy documents and policy types cannot be edited.",
                }),
            ),
            Effect.andThen(
              aws
                .updatePolicy({
                  PolicyId: seen.Id,
                  Name: request.Name,
                  Description: request.Description,
                  Content: request.Content,
                })
                .pipe(Effect.when(Effect.succeed(!documentMatches(seen)))),
            ),
            Effect.andThen(change.apply(seen.Id, seen.Tags ?? [])),
            Effect.andThen(attach(seen)),
          ),

        destroy: ({ Id }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) =>
                actual.AwsManaged === false &&
                (actual.Targets ?? []).every((target) =>
                  actual.Owned?.includes(target),
                ),
              () =>
                new PolicyChangeRejected({
                  message:
                    "The policy is AWS-managed or has direct attachments outside the stack.",
                }),
            ),
            Effect.flatMap((actual) =>
              Effect.forEach(actual.Targets ?? [], (TargetId) =>
                aws.detachPolicy({ PolicyId: Id, TargetId }),
              ),
            ),
            Effect.andThen(aws.deletePolicy({ PolicyId: Id })),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(PolicyManagement, PolicyManagement.make);
}
