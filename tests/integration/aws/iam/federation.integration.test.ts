import { assert, it } from "@effect/vitest";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Option } from "effect";
import { AWSOIDCProvider } from "../../../../providers/aws/generated/resources/iam/oidcprovider.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const missing = AwsServiceError.hasCode(
  "NoSuchEntity",
  "NoSuchEntityException",
);

it.live(
  "Applying a new OIDC audience removes the previous audience and keeps the one added outside the stack",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("oidc");
      const state = yield* ResourceStateStore;
      const iam = yield* makeIAMClient;

      const issuer = `https://example.com/${name}`;
      const declare = (audience: string) =>
        stacks.Stack(
          name,
          AWSOIDCProvider({
            logicalId: "WorkloadIssuer",
            props: {
              Url: issuer,
              ThumbprintList: ["0000000000000000000000000000000000000000"],
              ClientIdList: [audience],
            },
          }).pipe(Effect.map((provider) => () => provider.Arn)),
        );

      const initial = yield* declare("draft-reports");
      const created = yield* stacks.apply(initial);
      const OpenIDConnectProviderArn = created.outputs;
      const read = () =>
        iam.getOpenIDConnectProvider({ OpenIDConnectProviderArn });
      const before = yield* read();

      assert.deepStrictEqual(before.ClientIDList, ["draft-reports"]);

      yield* iam.addClientIDToOpenIDConnectProvider({
        OpenIDConnectProviderArn,
        ClientID: "external-reports",
      });

      const revised = yield* declare("published-reports");
      const updated = yield* stacks.apply(revised);
      const after = yield* read();
      const appliedAudiences = yield* Effect.fromOption(
        Option.fromUndefinedOr(after.ClientIDList),
      );

      assert.strictEqual(updated.outputs, OpenIDConnectProviderArn);
      assert.sameMembers(
        [...appliedAudiences],
        ["published-reports", "external-reports"],
      );

      yield* stacks.destroy(revised);
      const removed = yield* Effect.flip(read());

      assert.isTrue(missing(removed));
      assert.isEmpty(state.ownedResources(yield* state.readSavedStates(name)));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
