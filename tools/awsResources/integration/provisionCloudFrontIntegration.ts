import { NodeRuntime } from "@effect/platform-node";
import { Console, Effect } from "effect";
import { awsIntegrationStackLayer } from "../../../tests/support/awsResourceIntegrationFixture.js";
import { cloudFrontDistributionFixture } from "../../../tests/support/cloudFrontDistributionFixture.js";

cloudFrontDistributionFixture().pipe(
  Effect.flatMap(({ Id }) => Console.log(Id)),
  Effect.provide(awsIntegrationStackLayer),
  NodeRuntime.runMain,
);
