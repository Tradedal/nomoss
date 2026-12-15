import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  AwsCredentials,
  AwsRegion,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { Effect, HashSet, Layer, Match, Option, Ref, Schema } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { ResourceCommandExecutionFailed } from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceOperationInProgress } from "../../../../src/core/stack/resourceStackLifecycle.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";

const roleName = "reporting-role";
const readReports = "arn:aws:iam::123456789012:policy/ReadReports";
const auditAccess = "arn:aws:iam::123456789012:policy/AuditAccess";

const trust = {
  Version: "2012-10-17",
  Statement: [
    {
      Effect: "Allow",
      Principal: { Service: "lambda.amazonaws.com" },
      Action: "sts:AssumeRole",
    },
  ],
};

const trustDocumentSchema = Schema.fromJsonString(Schema.JsonObject);

const success = (action: string, result?: string) =>
  new Response(`<${action}Response>${result ?? ""}</${action}Response>`);

const failure = (status: number, code: string, message: string) =>
  new Response(
    `<ErrorResponse><Error><Type>Sender</Type><Code>${code}</Code><Message>${message}</Message></Error></ErrorResponse>`,
    { status },
  );

const makeRoleHandlers = Effect.fn("IamFixture.makeRoleHandlers")(function* (
  deniedConfirmation: Ref.Ref<boolean>,
  hasAttachments: () => Effect.Effect<boolean>,
) {
  const exists = yield* Ref.make(false);

  const trustDocument = yield* Schema.encodeEffect(trustDocumentSchema)(
    trust,
  ).pipe(Effect.flatMap(Ref.make), Effect.orDie);

  /**
   * The roleXml helper follows GetRole's requirement to percent encode the
   * trust policy in the response. The IAM client returns that encoding to callers.
   *
   * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole)
   */
  const roleXml = Effect.fn("IamFixture.roleXml")(() =>
    Ref.get(trustDocument).pipe(
      Effect.map(
        (document) =>
          `<Role><Path>/</Path><RoleName>${roleName}</RoleName><RoleId>AROAFIXTURE123456789</RoleId><Arn>arn:aws:iam::123456789012:role/${roleName}</Arn><CreateDate>2025-01-01T00:00:00Z</CreateDate><AssumeRolePolicyDocument>${encodeURIComponent(document)}</AssumeRolePolicyDocument></Role>`,
      ),
    ),
  );

  const createRole = Effect.fn("IamFixture.createRole")(function* () {
    yield* Ref.set(exists, true);

    const role = yield* roleXml();

    return success(
      "CreateRole",
      `<CreateRoleResult>${role}</CreateRoleResult>`,
    );
  });

  const getRole = Effect.fn("IamFixture.getRole")(function* () {
    const present = yield* Ref.get(exists);
    const deny = yield* Ref.getAndSet(deniedConfirmation, false);

    const role = yield* roleXml();

    return Match.value({ present, deny }).pipe(
      Match.when({ present: false }, () =>
        failure(404, "NoSuchEntity", "Role does not exist"),
      ),
      Match.when({ deny: true }, () =>
        failure(403, "AccessDenied", "Update confirmation unavailable"),
      ),
      Match.orElse(() =>
        success("GetRole", `<GetRoleResult>${role}</GetRoleResult>`),
      ),
    );
  });

  const updateTrust = Effect.fn("IamFixture.updateTrust")(
    (parameters: URLSearchParams) =>
      Effect.fromNullishOr(parameters.get("PolicyDocument")).pipe(
        Effect.orDie,
        Effect.flatMap((document) => Ref.set(trustDocument, document)),
        Effect.map(() => success("UpdateAssumeRolePolicy")),
      ),
  );

  /**
   * The deleteRole fixture handler applies the IAM requirement to detach
   * managed policies before deleting a role. This includes policies attached
   * outside Nomoss.
   *
   * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (DeleteRole)
   */
  const deleteRole = Effect.fn("IamFixture.deleteRole")(function* () {
    const hasAttachment = yield* hasAttachments();

    yield* Ref.set(exists, false).pipe(
      Effect.when(Effect.succeed(!hasAttachment)),
    );

    return Match.value(hasAttachment).pipe(
      Match.when(true, () =>
        failure(
          409,
          "DeleteConflict",
          "Detach policies before deleting the role",
        ),
      ),
      Match.orElse(() => success("DeleteRole")),
    );
  });

  return { create: createRole, get: getRole, updateTrust, remove: deleteRole };
});

const makePolicyHandlers = Effect.fn("IamFixture.makePolicyHandlers")(
  function* (deniedConfirmation: Ref.Ref<boolean>) {
    const attached = yield* Ref.make(HashSet.empty<string>());
    const deniedDetach = yield* Ref.make(false);

    const readPolicyArn = Effect.fn("IamFixture.readPolicyArn")(
      (parameters: URLSearchParams) =>
        Match.value(parameters.getAll("PolicyArn")).pipe(
          Match.when([readReports], () => Effect.succeed(readReports)),
          Match.when([auditAccess], () => Effect.succeed(auditAccess)),
          Match.orElse((policies) =>
            Effect.die(
              new Error(
                `Unexpected IAM fixture policies: ${policies.join(", ")}`,
              ),
            ),
          ),
        ),
    );

    const attach = Effect.fn("IamFixture.attach")(function* (
      parameters: URLSearchParams,
    ) {
      const policyArn = yield* readPolicyArn(parameters);

      yield* Ref.update(attached, HashSet.add(policyArn));
      yield* Ref.set(deniedConfirmation, true).pipe(
        Effect.when(Effect.succeed(policyArn === readReports)),
      );

      return success("AttachRolePolicy");
    });

    const detach = Effect.fn("IamFixture.detach")(function* (
      parameters: URLSearchParams,
    ) {
      const policyArn = yield* readPolicyArn(parameters);
      const alreadyDenied = yield* Ref.getAndSet(deniedDetach, true).pipe(
        Effect.when(Effect.succeed(policyArn === readReports)),
      );

      const deny = Option.contains(alreadyDenied, false);

      yield* Ref.update(attached, HashSet.remove(policyArn)).pipe(
        Effect.when(Effect.succeed(!deny)),
      );

      return Match.value(deny).pipe(
        Match.when(true, () =>
          failure(403, "AccessDenied", "Attachment removal unavailable"),
        ),
        Match.orElse(() => success("DetachRolePolicy")),
      );
    });

    const listAttachedRolePolicies = Effect.fn(
      "IamFixture.listAttachedRolePolicies",
    )(function* () {
      const policies = yield* Ref.get(attached);
      const members = Array.from(policies, (policyArn) => {
        const policyName = policyArn.split("/").at(-1);

        return `<member><PolicyName>${policyName}</PolicyName><PolicyArn>${policyArn}</PolicyArn></member>`;
      }).join("");

      return success(
        "ListAttachedRolePolicies",
        `<ListAttachedRolePoliciesResult><AttachedPolicies>${members}</AttachedPolicies><IsTruncated>false</IsTruncated></ListAttachedRolePoliciesResult>`,
      );
    });

    const hasAttachments = Effect.fn("IamFixture.hasAttachments")(() =>
      Ref.get(attached).pipe(
        Effect.map((policies) => !HashSet.isEmpty(policies)),
      ),
    );

    return { attach, detach, list: listAttachedRolePolicies, hasAttachments };
  },
);

/**
 * Teardown can only affect the reporting role. IAM Query selects the
 * operation with Action, and RoleName scopes the reply to that role.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Identification for claiming)
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and DeleteRole)
 */
const iamRoleResponseFixture = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const deniedConfirmation = yield* Ref.make(false);
    const policies = yield* makePolicyHandlers(deniedConfirmation);
    const role = yield* makeRoleHandlers(
      deniedConfirmation,
      policies.hasAttachments,
    );

    return HttpClient.make((request, url) =>
      Effect.gen(function* () {
        const isIamQuery =
          request.method === "POST" &&
          url.origin === "https://iam.amazonaws.com" &&
          url.pathname === "/" &&
          url.search === "";

        const parameters = yield* Match.value({
          body: request.body,
          isIamQuery,
        }).pipe(
          Match.when(
            { isIamQuery: true, body: { _tag: "Uint8Array" } },
            ({ body }) =>
              Effect.succeed(
                new URLSearchParams(new TextDecoder().decode(body.body)),
              ),
          ),
          Match.orElse(() =>
            Effect.die(
              new Error(
                `Unexpected IAM fixture request: ${request.method} ${url.href}`,
              ),
            ),
          ),
        );

        const action = parameters.get("Action");
        const target = parameters.get("RoleName");
        const matchesRole =
          parameters.getAll("Action").length === 1 &&
          parameters.getAll("RoleName").length === 1 &&
          parameters.getAll("Version").length === 1 &&
          parameters.get("Version") === "2010-05-08" &&
          target === roleName;

        yield* Effect.die(
          new Error(`Unexpected IAM ${action} request for role ${target}`),
        ).pipe(Effect.when(Effect.succeed(!matchesRole)));

        return yield* Match.value(action).pipe(
          Match.when("CreateRole", role.create),
          Match.when("GetRole", role.get),
          Match.when("UpdateAssumeRolePolicy", () =>
            role.updateTrust(parameters),
          ),
          Match.when("AttachRolePolicy", () => policies.attach(parameters)),
          Match.when("DetachRolePolicy", () => policies.detach(parameters)),
          Match.when("ListAttachedRolePolicies", policies.list),
          Match.when("DeleteRole", role.remove),
          Match.orElse(() =>
            Effect.die(new Error(`Unexpected IAM action: ${action}`)),
          ),
          Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
        );
      }),
    );
  }),
);

const stackDependencies = Layer.mergeAll(
  NodeServices.layer,
  awsClientConfigLayerFromProvider.pipe(
    Layer.provide([
      awsCredentialProviderLayer(() =>
        Effect.succeed(
          Schema.decodeSync(AwsCredentials)({
            accessKeyId: "AKIDFIXTURE",
            secretAccessKey: "fixture-only",
          }),
        ),
      ),
      Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
    ]),
  ),
  StateSecretServiceDefaultLayer,
);

const stackLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide(stackDependencies),
);

const declareRole = Effect.fn("IamRecovery.declareRole")(function* (
  ManagedPolicyArns: ReadonlyArray<string>,
  AssumeRolePolicyDocument: string | typeof trust = trust,
) {
  const stacks = yield* ResourceStackOperations;

  return yield* stacks.Stack(
    "reporting",
    AWSRole({
      logicalId: "ReportingRole",
      props: {
        RoleName: roleName,
        AssumeRolePolicyDocument,
        ManagedPolicyArns,
      },
    }).pipe(Effect.map((role) => () => role.RoleName)),
  );
});

it.effect(
  "A fresh stack preserves an external IAM policy attachment and deletes the saved role after that attachment is removed",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;

      const initial = yield* declareRole([]);

      yield* stacks.apply(initial);
      yield* iam.attachRolePolicy({
        RoleName: roleName,
        PolicyArn: auditAccess,
      });

      const update = yield* declareRole([readReports]);
      const updateFailure = yield* stacks.apply(update).pipe(Effect.flip);

      assert.instanceOf(updateFailure, ResourceCommandExecutionFailed);
      assert.nestedPropertyVal(updateFailure, "cause.code", "AccessDenied");

      const reverted = yield* declareRole([]);
      const revertFailure = yield* stacks.apply(reverted).pipe(Effect.flip);

      assert.instanceOf(revertFailure, ResourceOperationInProgress);

      const empty = yield* stacks.Stack(
        "reporting",
        Effect.succeed(() => undefined),
      );
      const deletionFailure = yield* stacks.destroy(empty).pipe(Effect.flip);

      assert.instanceOf(deletionFailure, ResourceCommandExecutionFailed);
      assert.nestedPropertyVal(deletionFailure, "cause.code", "AccessDenied");

      const { AttachedPolicies } = yield* iam.listAttachedRolePolicies({
        RoleName: roleName,
      });

      assert.deepInclude(AttachedPolicies ?? [], {
        PolicyArn: readReports,
        PolicyName: "ReadReports",
      });
    }).pipe(
      Effect.provide(stackLayer),
      Effect.andThen(
        Effect.gen(function* () {
          const stacks = yield* ResourceStackOperations;
          const iam = yield* makeIAMClient;

          const empty = yield* stacks.Stack(
            "reporting",
            Effect.succeed(() => undefined),
          );

          const blocked = yield* stacks.destroy(empty).pipe(Effect.flip);

          assert.instanceOf(blocked, ResourceCommandExecutionFailed);
          assert.nestedPropertyVal(blocked, "cause.code", "DeleteConflict");

          const roleStillExists = yield* iam
            .getRole({ RoleName: roleName })
            .pipe(Effect.isSuccess);
          const { AttachedPolicies } = yield* iam.listAttachedRolePolicies({
            RoleName: roleName,
          });

          assert.isTrue(roleStillExists);
          assert.deepEqual(AttachedPolicies, [
            { PolicyArn: auditAccess, PolicyName: "AuditAccess" },
          ]);

          yield* iam.detachRolePolicy({
            RoleName: roleName,
            PolicyArn: auditAccess,
          });

          const result = yield* stacks.destroy(empty);

          assert.isTrue(result.destroyed);

          const missing = yield* iam
            .getRole({ RoleName: roleName })
            .pipe(Effect.flip);
          const retry = yield* stacks.planDestroyPrepared(empty);

          assert.propertyVal(missing, "statusCode", 404);
          assert.isEmpty(retry.plan.destroy);
        }).pipe(Effect.provide(Layer.fresh(stackLayer))),
      ),
      Effect.provide([iamRoleResponseFixture, KeyValueStore.layerMemory]),
    ),
);

it.effect(
  "After apply rejects malformed JSON in an IAM role's trust policy, running apply with the corrected policy updates the same role",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const initial = yield* declareRole([]);

      yield* stacks.apply(initial);

      const original = yield* iam.getRole({ RoleName: roleName });
      const update = yield* declareRole([], "{");

      const failure = yield* stacks.apply(update).pipe(Effect.flip);
      const unchanged = yield* iam.getRole({ RoleName: roleName });

      assert.instanceOf(failure, ResourceCommandExecutionFailed);
      assert.equal(
        unchanged.Role.AssumeRolePolicyDocument,
        original.Role.AssumeRolePolicyDocument,
      );

      const corrected = {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "ec2.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      };

      const retry = yield* declareRole([], corrected);
      yield* stacks.apply(retry);

      const updated = yield* iam.getRole({ RoleName: roleName });
      const observedDocument = yield* Schema.decodeUnknownEffect(
        Schema.StringFromUriComponent.pipe(
          Schema.decodeTo(trustDocumentSchema),
        ),
      )(updated.Role.AssumeRolePolicyDocument);

      assert.equal(updated.Role.RoleId, original.Role.RoleId);
      assert.deepEqual(observedDocument, corrected);
    }).pipe(
      Effect.provide(stackLayer),
      Effect.provide([iamRoleResponseFixture, KeyValueStore.layerMemory]),
    ),
);

it.effect(
  "Destroy deletes an IAM role after apply rejects malformed JSON in the role's trust policy",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const initial = yield* declareRole([]);

      yield* stacks.apply(initial);

      const invalid = yield* declareRole([], "{");
      const rejected = yield* stacks.apply(invalid).pipe(Effect.flip);

      assert.instanceOf(rejected, ResourceCommandExecutionFailed);

      const empty = yield* stacks.Stack(
        "reporting",
        Effect.succeed(() => undefined),
      );
      const result = yield* stacks.destroy(empty);

      assert.isTrue(result.destroyed);

      const missing = yield* iam
        .getRole({ RoleName: roleName })
        .pipe(Effect.flip);

      assert.propertyVal(missing, "statusCode", 404);
    }).pipe(
      Effect.provide(stackLayer),
      Effect.provide([iamRoleResponseFixture, KeyValueStore.layerMemory]),
    ),
);
