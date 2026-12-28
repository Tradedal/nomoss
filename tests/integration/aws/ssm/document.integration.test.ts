import { assert, it } from "@effect/vitest";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";
import { AWSAssociation } from "../../../../providers/aws/generated/resources/ssm/association.js";
import { AWSDocument } from "../../../../providers/aws/generated/resources/ssm/document.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const report = (description: string) =>
  Schema.encodeEffect(Schema.fromJsonString(Schema.Json))({
    schemaVersion: "2.2",
    description,
    mainSteps: [
      {
        action: "aws:runShellScript",
        name: "report",
        inputs: { runCommand: ["date -u"] },
      },
    ],
  });

const scheduledReport = Effect.fnUntraced(function* (
  Name: string,
  Content: string,
  ScheduleExpression: string,
) {
  const document = yield* AWSDocument({
    logicalId: "Report",
    props: {
      Name,
      DocumentType: "Command",
      DocumentFormat: "JSON",
      UpdateMethod: "NewVersion",
      Content,
    },
  });

  const association = yield* AWSAssociation({
    logicalId: "Schedule",
    props: {
      Name: document,
      Targets: [{ Key: "tag:NomossTest", Values: [Name] }],
      ScheduleExpression,
      ApplyOnlyAtCronInterval: true,
    },
  });

  return () => ({ Name: document.Name, id: association.AssociationId });
});

it.live(
  "Resuming a document update promotes the unpublished version and reschedules the same association",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("report");
      const ssm = yield* makeSSMClient;

      const apply = (content: string, schedule: string) =>
        stacks
          .Stack(name, scheduledReport(name, content, schedule))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply(
        yield* report("Daily report"),
        "cron(0 8 * * ? *)",
      );

      const Name = yield* Effect.fromNullishOr(initial.Name);
      const AssociationId = yield* Effect.fromNullishOr(initial.id);

      const current = ssm.getDocument({ Name, DocumentVersion: "$DEFAULT" });
      const association = ssm.describeAssociation({ AssociationId });

      const Content = yield* report("Weekly report");
      const { DocumentDescription } = yield* ssm.updateDocument({
        Name,
        Content,
        DocumentVersion: "$LATEST",
        DocumentFormat: "JSON",
      });
      const version = yield* Effect.fromNullishOr(
        DocumentDescription?.DocumentVersion,
      );

      assert.notStrictEqual((yield* current).DocumentVersion, version);

      const ScheduleExpression = "cron(0 8 ? * MON *)";
      const { outputs: revised } = yield* apply(Content, ScheduleExpression);

      assert.deepStrictEqual(revised, initial);
      assert.deepInclude(yield* current, {
        DocumentVersion: version,
        Status: "Active",
      });

      assert.deepInclude((yield* association).AssociationDescription, {
        Name,
        ScheduleExpression,
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("AssociationDoesNotExist")(
          yield* association.pipe(Effect.flip),
        ),
      );

      assert.isTrue(
        AwsServiceError.hasCode("InvalidDocument")(
          yield* current.pipe(Effect.flip),
        ),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
