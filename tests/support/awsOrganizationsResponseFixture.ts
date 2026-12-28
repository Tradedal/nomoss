import {
  DescribeCreateAccountStatusRequest,
  PutResourcePolicyRequest,
} from "@nomoss/aws-sdk/organizations/schemas";
import { Boolean as Bool, Effect, Match, Option, Ref, Schema } from "effect";
import { makeOrganizationsHierarchyFixture } from "./awsOrganizationsHierarchyFixture.js";

/**
 * AWS can accept a new account before the caller can read its status.
 * The first status read fails here so a second deployment must recover
 * the original request ID. A second submission fails the test.
 *
 * @see ../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (CreateAccount and DescribeCreateAccountStatus)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (getAndSet)
 */
export const makeAwsOrganizationsResponseFixture = Effect.gen(function* () {
  const policy = yield* Ref.make(Option.none<string>());
  const resourcePolicy = (Content: string) => ({
    ResourcePolicy: { ResourcePolicySummary: { Id: "rp-abcd" }, Content },
  });
  const hierarchy = yield* makeOrganizationsHierarchyFixture;
  const submitted = yield* Ref.make(false);
  const denied = yield* Ref.make(true);
  const Id = "car-abc12345";
  const AccountId = "111122223333";

  const create = Effect.fnUntraced(function* () {
    const duplicate = yield* Ref.getAndSet(submitted, true);
    yield* Effect.die(new Error("Duplicate account submission")).pipe(
      Effect.when(Effect.succeed(duplicate)),
    );
    return Response.json({
      CreateAccountStatus: { Id, State: "IN_PROGRESS" },
    });
  });

  const status = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* Schema.decodeEffect(
      Schema.fromJsonString(DescribeCreateAccountStatusRequest),
    )(new TextDecoder().decode(body)).pipe(Effect.orDie);

    yield* Effect.die(new Error("Unknown account request")).pipe(
      Effect.when(Effect.succeed(request.CreateAccountRequestId !== Id)),
    );
    return Bool.match(yield* Ref.getAndSet(denied, false), {
      onTrue: () =>
        Response.json(
          { __type: "AccessDeniedException", message: "Status unavailable" },
          { status: 403 },
        ),
      onFalse: () =>
        Response.json({
          CreateAccountStatus: { Id, State: "SUCCEEDED", AccountId },
        }),
    });
  });

  const putResourcePolicy = Effect.fnUntraced(function* (body: Uint8Array) {
    return yield* Schema.decodeEffect(
      Schema.fromJsonString(PutResourcePolicyRequest),
    )(new TextDecoder().decode(body)).pipe(
      Effect.orDie,
      Effect.tap(({ Content }) => Ref.set(policy, Option.some(Content))),
      Effect.map(({ Content }) => Response.json(resourcePolicy(Content))),
    );
  });
  const describeResourcePolicy = Effect.fnUntraced(function* () {
    return yield* Ref.get(policy).pipe(
      Effect.map(
        Option.match({
          onNone: () =>
            Response.json(
              {
                __type: "ResourcePolicyNotFoundException",
                message: "No policy",
              },
              { status: 400 },
            ),
          onSome: (content) => Response.json(resourcePolicy(content)),
        }),
      ),
    );
  });

  return Effect.fnUntraced(function* (target: string, body: Uint8Array) {
    return yield* Match.value(target).pipe(
      Match.when("AWSOrganizationsV20161128.PutResourcePolicy", () =>
        putResourcePolicy(body),
      ),
      Match.when("AWSOrganizationsV20161128.DescribeResourcePolicy", () =>
        describeResourcePolicy(),
      ),
      Match.when("AWSOrganizationsV20161128.CreateAccount", create),
      Match.when("AWSOrganizationsV20161128.DescribeCreateAccountStatus", () =>
        status(body),
      ),
      Match.when("AWSOrganizationsV20161128.DescribeAccount", () =>
        Effect.succeed(
          Response.json({
            Account: {
              Id: AccountId,
              Name: "Reports",
              Email: "reports@example.com",
              State: "ACTIVE",
            },
          }),
        ),
      ),
      Match.when("AWSOrganizationsV20161128.ListTagsForResource", () =>
        Effect.succeed(Response.json({ Tags: [] })),
      ),
      Match.orElse(() =>
        hierarchy(target.replace("AWSOrganizationsV20161128.", ""), body),
      ),
    );
  });
});
