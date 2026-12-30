import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import {
  CreateAccountRequestId,
  ParentId,
  RootId,
  Tag,
} from "@nomoss/aws-sdk/organizations/schemas";
import { AwsSingleAttempt } from "@nomoss/aws-sdk-core/http-transport";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceCommandCreation } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  AWSAccountOutputsSchema,
  AWSAccountRequestSchema,
} from "../../generated/resources/organizations/account.js";
import { makeAwsCreateAttempt } from "../createAttempt.js";
import { OrganizationHierarchy } from "./hierarchy.js";
import { organizationTags } from "./tags.js";

const identity = Schema.Struct({ AccountId: AwsAccountId });

const createConflict = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    operation: Schema.Literal("CreateAccount"),
    code: Schema.Literal("ConcurrentModificationException"),
  }),
);

const receipt = Schema.Struct({
  Id: CreateAccountRequestId.pipe(
    Schema.brand("AwsOrganizationsCreateAccountRequestId"),
  ),
});

const snapshot = AWSAccountOutputsSchema.mapFields(
  Struct.assign({
    ...identity.fields,
    Name: Schema.optionalKey(Schema.String),
    Email: Schema.optionalKey(Schema.String),
    ParentId: Schema.optionalKey(ParentId),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

class AccountChangeRejected extends Data.TaggedError("AccountChangeRejected")<{
  readonly message: string;
}> {}

const uncertain = () =>
  new AccountChangeRejected({
    message:
      "The stack cannot prove which CreateAccount request AWS accepted. Resolve the original request before attempting another creation.",
  });

/**
 * AccountManagement waits for an active member account before exposing its ID
 * to dependent declarations. AWS accepts CreateAccount without an idempotency
 * token. Recovery requires the request ID returned by the original submission.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (CreateAccount, DescribeCreateAccountStatus, MoveAccount, and ListParents)
 */
export class AccountManagement extends Context.Service<AccountManagement>()(
  "@nomoss/aws-provider/management/organizations/account/AccountManagement",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const hierarchy = yield* OrganizationHierarchy;
      const tags = yield* organizationTags();

      const attempt = yield* makeAwsCreateAttempt(uncertain);
      const retryConflict = stabilization.retrySchedule(
        createConflict,
        "2 minutes",
      );
      const decode = Schema.decodeUnknownEffect(snapshot);

      const lookup = ({ AccountId }: typeof identity.Type) =>
        aws.describeAccount({ AccountId }).pipe(
          Effect.flatMap(({ Account }) =>
            Effect.all({
              ParentId: hierarchy.currentParent(AccountId),
              Tags: tags.list(AccountId),
            }).pipe(
              Effect.flatMap((extra) =>
                decode({
                  ...Account,
                  AccountId: Account?.Id,
                  ...Option.match(
                    Option.fromUndefinedOr(Account?.JoinedTimestamp),
                    {
                      onNone: () => ({}),
                      onSome: (seconds) => ({
                        JoinedTimestamp: DateTime.formatIso(
                          DateTime.fromEpochSeconds(seconds),
                        ),
                      }),
                    },
                  ),
                  ...extra,
                }),
              ),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(
            AwsServiceError.hasCode("AccountNotFoundException"),
            () => Effect.succeedNone,
          ),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: (seen) =>
            Struct.omit(seen, ["Email", "Name", "Tags", "ParentId"]),
          ownership: {
            matches: (saved, seen) => saved.AccountId === seen.AccountId,
            onMismatch: () =>
              new AccountChangeRejected({
                message: "The AWS reply identifies a different member account.",
              }),
          },
        },
        "10 minutes",
      );

      const create = Effect.fn("AccountManagement.create")(function* (
        node: ResourceNode,
        props: typeof AWSAccountRequestSchema.Type,
      ) {
        const request = Struct.omit(props, ["ParentIds"]);
        const creation = yield* ResourceCommandCreation.pipe(
          Effect.flatMap((context) => Effect.fromOption(context, uncertain)),
        );

        const saved = yield* attempt(node, request);

        const submit = Effect.fnUntraced(function* () {
          yield* Effect.fail(uncertain()).pipe(
            Effect.when(Effect.succeed(saved.replay)),
          );

          yield* saved.record;

          return yield* Effect.uninterruptibleMask((restore) =>
            restore(
              aws
                .createAccount(request)
                .pipe(
                  Effect.provideService(AwsSingleAttempt, true),
                  Effect.retry(retryConflict),
                ),
            ).pipe(
              Effect.flatMap(({ CreateAccountStatus }) =>
                Schema.decodeUnknownEffect(receipt)(CreateAccountStatus),
              ),
              Effect.tap((accepted) => creation.recordReceipt(accepted)),
            ),
          );
        });

        const accepted = yield* Option.match(
          creation.attempt.pipe(
            Option.flatMap((existing) =>
              Option.fromUndefinedOr(existing.receipt),
            ),
          ),
          {
            onSome: Schema.decodeUnknownEffect(receipt),
            onNone: submit,
          },
        );

        const status = yield* aws
          .describeCreateAccountStatus({ CreateAccountRequestId: accepted.Id })
          .pipe(
            Effect.flatMap(({ CreateAccountStatus }) =>
              Effect.fromOption(
                Option.fromUndefinedOr(CreateAccountStatus),
                uncertain,
              ),
            ),
            Effect.filterOrFail(
              (reply) => reply.Id === accepted.Id && reply.State !== undefined,
              uncertain,
            ),
            Effect.filterOrFail(
              ({ State }) => State !== "FAILED",
              ({ FailureReason }) =>
                new AccountChangeRejected({
                  message: `AWS rejected the account creation: ${FailureReason}`,
                }),
            ),
            stabilization.waitFor(
              (reply) => reply.State === "SUCCEEDED",
              "10 minutes",
            ),
          );

        return yield* decode({ AccountId: status.AccountId });
      });

      const rootId = () =>
        aws.listRootsPages({}).pipe(
          Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
          Stream.mapEffect(({ Id }) => Schema.decodeUnknownEffect(RootId)(Id)),
          Stream.runCollect,
          Effect.flatMap(Schema.decodeUnknownEffect(Schema.Tuple([RootId]))),
          Effect.map(([id]) => id),
        );

      const parent = (parents: ReadonlyArray<string> | undefined) =>
        Schema.decodeUnknownEffect(
          Schema.Array(ParentId).check(Schema.isMaxLength(1)),
        )(parents ?? []).pipe(
          Effect.flatMap((ids) =>
            Option.match(Option.fromUndefinedOr(ids[0]), {
              onNone: rootId,
              onSome: Effect.succeed,
            }),
          ),
        );

      const move = Effect.fnUntraced(function* (
        AccountId: typeof AwsAccountId.Type,
        source: string,
        destination: string,
      ) {
        yield* hierarchy.currentParent(AccountId).pipe(
          Effect.filterOrFail(
            (live) => live === source,
            () =>
              new AccountChangeRejected({
                message:
                  "The source parent has changed since the move was planned.",
              }),
          ),
          Effect.andThen(
            aws.moveAccount({
              AccountId,
              SourceParentId: source,
              DestinationParentId: destination,
            }),
          ),
          Effect.andThen(
            hierarchy
              .currentParent(AccountId)
              .pipe(
                stabilization.waitFor(
                  (live) => live === destination,
                  "3 minutes",
                ),
              ),
          ),
        );
      });

      return lifecycle.direct({
        verifyRead: true,
        definitiveRejection: createConflict,
        checkpoint: snapshot,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSAccountRequestSchema,
            );

            const previous = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSAccountRequestSchema),
              ),
              Effect.transposeOption,
            );
            const prior = Option.getOrUndefined(previous);

            yield* Effect.fail(
              new AccountChangeRejected({
                message:
                  "Organizations cannot update the account name, email or provisioning role with this declaration.",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  prior !== undefined &&
                    (prior.AccountName !== props.AccountName ||
                      prior.Email !== props.Email ||
                      prior.RoleName !== props.RoleName),
                ),
              ),
            );

            const destination = yield* parent(props.ParentIds);
            const source = yield* Option.match(previous, {
              onSome: (saved) => parent(saved.ParentIds),
              onNone: () => Effect.succeed(destination),
            });

            const change = yield* tags.reconcile(props.Tags, prior?.Tags);

            return { props, node, destination, source, change };
          }),

        create: ({ node, props }) => create(node, props),

        configureAfterCreate: ({ destination, change }, seen) =>
          rootId().pipe(
            Effect.flatMap((root) => move(seen.AccountId, root, destination)),
            Effect.when(Effect.succeed(seen.ParentId !== destination)),
            Effect.andThen(change.apply(seen.AccountId, seen.Tags ?? [])),
          ),

        matches: ({ props, destination, change }, seen) =>
          seen.State === "ACTIVE" &&
          seen.Name === props.AccountName &&
          seen.Email === props.Email &&
          seen.ParentId === destination &&
          change.matches(seen.Tags ?? []),

        update: ({ source, destination, change }, seen) =>
          move(seen.AccountId, source, destination).pipe(
            Effect.when(
              Effect.succeed(
                source !== destination && seen.ParentId !== destination,
              ),
            ),
            Effect.andThen(change.apply(seen.AccountId, seen.Tags ?? [])),
          ),

        destroy: () =>
          Effect.fail(
            new AccountChangeRejected({
              message:
                "Retain the account to release it from the stack. Stack teardown cannot close or remove a member account.",
            }),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AccountManagement,
    AccountManagement.make,
  ).pipe(Layer.provide(OrganizationHierarchy.layer));
}
