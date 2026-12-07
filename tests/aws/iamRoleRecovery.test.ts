import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import {
  AwsCredentials,
  AwsRegion,
  awsClientConfigLayerFromProvider,
  awsCredentialProviderLayer,
} from "@nomoss/aws/config";
import { makeIAMClient } from "@nomoss/aws/iam";
import { AwsRegionName } from "@nomoss/aws/model";
import { Effect, Layer, Match, Option, Ref, Schema } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSRole } from "../../providers/aws/generated/resources/iam/role.js";
import { awsNativeStackLayer } from "../../providers/aws/runtime.js";
import { ResourceCommandExecutionFailed } from "../../src/core/resource/resourceCommandPolicy.js";
import { ResourceOperationInProgress } from "../../src/core/stack/resourceStackLifecycle.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../src/core/state/stateSecretService.js";

const roleName = "reporting-role";
const readReports = "arn:aws:iam::123456789012:policy/ReadReports";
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

const transport = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const exists = yield* Ref.make(false);
    const attached = yield* Ref.make(false);
    const deniedConfirmation = yield* Ref.make(false);
    const deniedDetach = yield* Ref.make(false);

    const trustDocument = yield* Schema.encodeEffect(trustDocumentSchema)(
      trust,
    ).pipe(Effect.flatMap(Ref.make), Effect.orDie);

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

    // The attach fixture handler accepts the policy and makes the next role
    // read fail. This gives teardown a live attachment that Nomoss never confirmed.
    const attach = Effect.fn("IamFixture.attach")(function* () {
      yield* Ref.set(attached, true);
      yield* Ref.set(deniedConfirmation, true);

      return success("AttachRolePolicy");
    });

    const detach = Effect.fn("IamFixture.detach")(function* () {
      const denied = yield* Ref.getAndSet(deniedDetach, true);

      yield* Ref.set(attached, false).pipe(Effect.when(Effect.succeed(denied)));

      return Match.value(denied).pipe(
        Match.when(false, () =>
          failure(403, "AccessDenied", "Attachment removal unavailable"),
        ),
        Match.orElse(() => success("DetachRolePolicy")),
      );
    });

    const deleteRole = Effect.fn("IamFixture.deleteRole")(function* () {
      const hasAttachment = yield* Ref.get(attached);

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

    const listAttachedRolePolicies = Effect.fn(
      "IamFixture.listAttachedRolePolicies",
    )(function* () {
      const members = yield* Ref.get(attached).pipe(
        Effect.map((current) =>
          Match.value(current).pipe(
            Match.when(
              true,
              () =>
                `<member><PolicyName>ReadReports</PolicyName><PolicyArn>${readReports}</PolicyArn></member>`,
            ),
            Match.orElse(() => ""),
          ),
        ),
      );

      return success(
        "ListAttachedRolePolicies",
        `<ListAttachedRolePoliciesResult><AttachedPolicies>${members}</AttachedPolicies><IsTruncated>false</IsTruncated></ListAttachedRolePoliciesResult>`,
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

    return HttpClient.make((request) => {
      const payload = Match.value(request.body).pipe(
        Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
        Match.orElse(() => ""),
      );
      const parameters = new URLSearchParams(payload);
      const action = parameters.get("Action");

      return Match.value(action).pipe(
        Match.when("CreateRole", createRole),
        Match.when("GetRole", getRole),
        Match.when("UpdateAssumeRolePolicy", () => updateTrust(parameters)),
        Match.when("AttachRolePolicy", attach),
        Match.when("DetachRolePolicy", detach),
        Match.when("ListAttachedRolePolicies", listAttachedRolePolicies),
        Match.when("DeleteRole", deleteRole),
        Match.orElse(() => Effect.die(`Unexpected IAM action: ${action}`)),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      );
    });
  }),
);

const stackLayer = Layer.provide(
  Layer.provideMerge(resourceStackOperationsLayer, awsNativeStackLayer),
  [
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
  ],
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
  "After an IAM role update leaves a policy attached and destroy fails, retrying destroy in a new run detaches the policy and deletes the role",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;

      const initial = yield* declareRole([]);

      yield* stacks.apply(initial);

      const update = yield* declareRole([readReports]);
      const updateFailure = yield* stacks.apply(update).pipe(Effect.flip);

      assert.instanceOf(updateFailure, ResourceCommandExecutionFailed);

      const reverted = yield* declareRole([]);
      const revertFailure = yield* stacks.apply(reverted).pipe(Effect.flip);

      assert.instanceOf(revertFailure, ResourceOperationInProgress);

      const empty = yield* stacks.Stack(
        "reporting",
        Effect.succeed(() => undefined),
      );
      const deletionFailure = yield* stacks.destroy(empty).pipe(Effect.flip);

      assert.instanceOf(deletionFailure, ResourceCommandExecutionFailed);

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
      Effect.provide([transport, KeyValueStore.layerMemory]),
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
      Effect.provide([transport, KeyValueStore.layerMemory]),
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
      Effect.provide([transport, KeyValueStore.layerMemory]),
    ),
);
