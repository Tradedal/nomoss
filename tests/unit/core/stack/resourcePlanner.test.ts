import { assert, it } from "@effect/vitest";
import { Array as Arr, Effect, Graph, Struct } from "effect";
import {
  AWSApiRequestSchema,
  AWSApiResourceSchema,
} from "../../../../providers/aws/generated/resources/apigatewayv2/api.js";
import {
  AWSApiMappingRequestSchema,
  AWSApiMappingResourceSchema,
} from "../../../../providers/aws/generated/resources/apigatewayv2/apimapping.js";
import { AWSKeyGroupResourceSchema } from "../../../../providers/aws/generated/resources/cloudfront/keygroup.js";
import { AWSPublicKeyResourceSchema } from "../../../../providers/aws/generated/resources/cloudfront/publickey.js";
import {
  AWSRuleRequestSchema,
  AWSRuleResourceSchema,
} from "../../../../providers/aws/generated/resources/events/rule.js";
import {
  AWSRoleRequestSchema,
  AWSRoleResourceSchema,
} from "../../../../providers/aws/generated/resources/iam/role.js";
import {
  AWSPermissionRequestSchema,
  AWSPermissionResourceSchema,
} from "../../../../providers/aws/generated/resources/lambda/permission.js";
import {
  AWSRecordSetRequestSchema,
  AWSRecordSetResourceSchema,
} from "../../../../providers/aws/generated/resources/route53/recordset.js";
import {
  AWSConfigurationManagerRequestSchema,
  AWSConfigurationManagerResourceSchema,
} from "../../../../providers/aws/generated/resources/ssmquicksetup/configurationmanager.js";
import {
  type DependencyEdge,
  PlanAction,
  type ResourceNode,
  ResourceNodeSchema,
} from "../../../../src/core/resource/model.js";
import {
  ResourcePlanner,
  resourcePlannerLayer,
} from "../../../../src/core/stack/planner.js";
import { ResourceStateSchema } from "../../../../src/core/state/resourceState.js";

it.effect(
  "A teardown plan for two signing keys removes their key group once before either key",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const signingKey = (logicalId: string, Id: string) =>
        ResourceNodeSchema.make({
          key: { logicalId },
          schema: AWSPublicKeyResourceSchema,
          props: {
            PublicKeyConfig: {
              CallerReference: logicalId,
              Name: logicalId,
              EncodedKey: `test-key-${logicalId}`,
            },
          },
          outputs: { Id },
        });

      const original = signingKey("Original", "K1");
      const revised = signingKey("Revised", "K2");
      const unrelated = signingKey("Unrelated", "K3");
      const group = ResourceNodeSchema.make({
        key: { logicalId: "SignedDownloads" },
        schema: AWSKeyGroupResourceSchema,
        props: { KeyGroupConfig: { Name: "downloads", Items: ["K1", "K2"] } },
        outputs: { Id: "G1" },
      });

      const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
        const originalIndex = Graph.addNode(graph, original);
        const revisedIndex = Graph.addNode(graph, revised);
        const groupIndex = Graph.addNode(graph, group);
        Graph.addNode(graph, unrelated);

        Graph.addEdge(graph, originalIndex, groupIndex, {
          kind: "property",
          property: ["KeyGroupConfig", "Items", "0"],
          sourceProperty: "Id",
        });
        Graph.addEdge(graph, revisedIndex, groupIndex, {
          kind: "property",
          property: ["KeyGroupConfig", "Items", "1"],
          sourceProperty: "Id",
        });
      });

      const applied = [original, revised, group, unrelated];
      const plan = yield* planner.planFromGraph(
        "signed-downloads",
        graph,
        applied,
        applied,
        [],
        [original.key, { logicalId: "AlreadyRemoved" }, revised.key],
      );

      const actions = Arr.flatten(plan.destroy).map(
        ({ node }) => node.key.logicalId,
      );
      assert.strictEqual(actions[0], "SignedDownloads");
      assert.sameMembers(actions, ["SignedDownloads", "Original", "Revised"]);
    }).pipe(Effect.provide(resourcePlannerLayer)),
);

it.effect(
  "A route change plans an API update and leaves its domain mapping unchanged",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const ApiId = "echo123";
      const apiProps = AWSApiRequestSchema.make({
        Name: "echo",
        ProtocolType: "HTTP",
        RouteKey: "POST /echo",
        Target: "arn:aws:lambda:us-east-1:111122223333:function:echo",
      });

      const api = ResourceNodeSchema.make({
        key: { logicalId: "EchoApi" },
        schema: AWSApiResourceSchema,
        props: apiProps,
        outputs: { ApiId },
      });

      const dependency = {
        property: ["ApiId"],
        reference: {
          _tag: "ResourceReference",
          source: api.key,
          resourceType: {
            provider: "aws",
            service: "apigatewayv2",
            resource: "api",
          },
          mapping: {
            value: null,
            outputs: [{ source: ["ApiId"], target: [] }],
          },
        },
      } as const;

      const mapping = ResourceNodeSchema.make({
        key: { logicalId: "Mapping" },
        schema: AWSApiMappingResourceSchema,
        props: AWSApiMappingRequestSchema.make({
          ApiId,
          DomainName: "echo.example.test",
          Stage: "$default",
        }),
        outputs: {
          ApiMappingId: "mapping123",
          DomainName: "echo.example.test",
        },
        relationships: [dependency],
      });

      const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
        const source = Graph.addNode(graph, {
          ...api,
          props: { ...apiProps, RouteKey: "POST /echo-v2" },
        });

        const target = Graph.addNode(graph, mapping);
        Graph.addEdge(graph, source, target, {
          kind: "relationship",
          ...dependency,
        });
      });

      const applied = [api, mapping];
      const plan = yield* planner.planFromGraph(
        "echo",
        graph,
        applied,
        applied,
        [],
      );

      assert.deepStrictEqual(
        Arr.flatten(plan.createOrUpdate).map(({ _tag, node }) => [
          _tag,
          node.key.logicalId,
        ]),
        [["Update", "EchoApi"]],
      );
      assert.isEmpty(plan.delete);
    }).pipe(Effect.provide(resourcePlannerLayer)),
);

it.effect(
  "A Route 53 plan shows replacement for a type or routing identifier change and an update for a TTL change",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const props = AWSRecordSetRequestSchema.make({
        HostedZoneId: "Z1234567890",
        Name: "mail.example.test.",
        Type: "A",
        SetIdentifier: "primary",
        Weight: 1,
        TTL: "60",
        ResourceRecords: ["192.0.2.1"],
      });
      const saved = ResourceNodeSchema.make({
        key: { logicalId: "Mail" },
        schema: AWSRecordSetResourceSchema,
        props,
        outputs: {},
      });

      const plan = (changes: Partial<typeof props>) => {
        const desired = ResourceNodeSchema.make({
          ...saved,
          props: AWSRecordSetRequestSchema.make({ ...props, ...changes }),
        });
        const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
          Graph.addNode(graph, desired);
        });

        return planner.planFromGraph("mail", graph, [saved], [saved], []);
      };

      const changedType = yield* plan({
        Type: "AAAA",
        ResourceRecords: ["2001:db8::1"],
      });
      const changedIdentifier = yield* plan({ SetIdentifier: "blue" });
      const changedTtl = yield* plan({ TTL: "120" });

      Arr.forEach([changedType, changedIdentifier], (replacement) => {
        assert.deepStrictEqual(
          Arr.flatten(replacement.createOrUpdate).map(({ _tag }) => _tag),
          ["Replace"],
        );
      });

      assert.deepStrictEqual(
        Arr.flatten(changedTtl.createOrUpdate).map(({ _tag }) => _tag),
        ["Update"],
      );
    }).pipe(Effect.provide(resourcePlannerLayer)),
);

it.effect(
  "A Quick Setup definition version replaces its manager while a parameter change updates it",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const configuration = (TypeVersion: string, region: string) =>
        ResourceNodeSchema.make({
          key: { logicalId: "Inventory" },
          schema: AWSConfigurationManagerResourceSchema,
          props: AWSConfigurationManagerRequestSchema.make({
            ConfigurationDefinitions: [
              {
                Type: "AWSQuickSetupType-SSMHostMgmt",
                TypeVersion,
                Parameters: { TargetRegions: region },
              },
            ],
          }),
          outputs: {},
        });

      const applied = configuration("1", "us-east-1");
      const plan = (desired: ResourceNode) => {
        const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
          Graph.addNode(graph, desired);
        });

        return planner.planFromGraph(
          "inventory",
          graph,
          [applied],
          [applied],
          [],
        );
      };

      const version = yield* plan(configuration("2", "us-east-1"));
      const target = yield* plan(configuration("1", "us-east-2"));

      assert.deepStrictEqual(
        Arr.flatten(version.createOrUpdate).map(({ _tag }) => _tag),
        ["Replace"],
      );
      assert.deepStrictEqual(
        Arr.flatten(target.createOrUpdate).map(({ _tag }) => _tag),
        ["Update"],
      );
    }).pipe(Effect.provide(resourcePlannerLayer)),
);

it.effect(
  "Enabling an EventBridge rule keeps its Lambda permission; renaming it requires a new permission",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const Arn = "arn:aws:events:us-east-1:111122223333:rule/report";

      const rule = ResourceNodeSchema.make({
        key: { logicalId: "ReportSchedule" },
        schema: AWSRuleResourceSchema,
        props: AWSRuleRequestSchema.make({
          Name: "report",
          State: "DISABLED",
          ScheduleExpression: "rate(1 day)",
        }),
        outputs: { Arn },
      });

      const grantSource = {
        property: ["SourceArn"],
        reference: {
          _tag: "ResourceReference",
          source: rule.key,
          resourceType: {
            provider: "aws",
            service: "events",
            resource: "rule",
          },
          mapping: { value: null, outputs: [{ source: ["Arn"], target: [] }] },
        },
      } as const;

      const permission = ResourceNodeSchema.make({
        key: { logicalId: "InvokeReportWriter" },
        schema: AWSPermissionResourceSchema,
        props: AWSPermissionRequestSchema.make({
          Action: "lambda:InvokeFunction",
          FunctionName: "report-writer",
          Principal: "events.amazonaws.com",
          SourceArn: Arn,
        }),
        outputs: {},
        relationships: [grantSource],
      });

      const plan = (Name: string) => {
        const desired = ResourceNodeSchema.make({
          key: rule.key,
          schema: AWSRuleResourceSchema,
          props: AWSRuleRequestSchema.make({
            Name,
            State: "ENABLED",
            ScheduleExpression: "rate(1 day)",
          }),
          outputs: {},
        });

        const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
          const source = Graph.addNode(graph, desired);
          const target = Graph.addNode(graph, permission);

          Graph.addEdge(graph, source, target, {
            kind: "relationship",
            property: grantSource.property,
            reference: grantSource.reference,
          });
        });

        const applied = [rule, permission];

        return planner.planFromGraph("reports", graph, applied, applied, []);
      };

      const enabled = yield* plan("report");

      assert.deepStrictEqual(
        Arr.flatten(enabled.createOrUpdate).map(({ _tag, node }) => [
          _tag,
          node.key.logicalId,
        ]),
        [["Update", "ReportSchedule"]],
      );

      const renamed = yield* plan("daily-report");

      const permissionChange = yield* Arr.findFirst(
        Arr.flatten(renamed.createOrUpdate),
        ({ node }) => node.key.logicalId === permission.key.logicalId,
      ).pipe(Effect.fromOption);

      assert.strictEqual(
        permissionChange._tag,
        "Replace",
        "The new rule ARN requires a new invocation permission",
      );
    }).pipe(Effect.provide(resourcePlannerLayer)),
);

it.effect(
  "A reviewed IAM path change puts creation before removal, including after a restart",
  () =>
    Effect.gen(function* () {
      const planner = yield* ResourcePlanner;
      const key = { logicalId: "ReportWriter" };

      const current = ResourceNodeSchema.make({
        key,
        schema: AWSRoleResourceSchema,
        props: AWSRoleRequestSchema.make({
          RoleName: "ReportsWriter",
          Path: "/draft/",
          AssumeRolePolicyDocument: {},
        }),
        outputs: { RoleName: "ReportsWriter" },
      });

      const desired = ResourceNodeSchema.make({
        key,
        schema: AWSRoleResourceSchema,
        props: AWSRoleRequestSchema.make({
          RoleName: "reportswriter",
          Path: "/published/",
          AssumeRolePolicyDocument: {},
        }),
        outputs: {},
      });

      const graph = Graph.directed<ResourceNode, DependencyEdge>((graph) => {
        Graph.addNode(graph, desired);
      });

      const planned = yield* planner.planFromGraph(
        "reports",
        graph,
        [current],
        [current],
        [],
      );

      const replacement = yield* Arr.findFirst(
        Arr.flatten(planned.createOrUpdate),
        PlanAction.$is("Replace"),
      ).pipe(Effect.fromOption);

      assert.deepStrictEqual(
        replacement.operations.map(({ _tag }) => _tag),
        ["Create", "Destroy"],
      );

      const previousSchema = Struct.assign(replacement.node.schema, {
        replacement: {
          order: "destroyBeforeCreate",
          properties: [["Path"], ["RoleName"]],
          conflict: {
            input: "RoleName",
            output: "RoleName",
            comparison: "caseInsensitive",
          },
        },
      } as const);

      const successor = ResourceStateSchema.make({
        _tag: "Creating",
        startedAt: "2026-11-30T04:59:00Z",
        node: Struct.assign(replacement.node, { schema: previousSchema }),
      });

      const recovering = yield* planner.planFromGraph(
        "reports",
        graph,
        [current],
        [current],
        [successor],
      );

      const safeOrder = yield* Arr.findFirst(
        Arr.flatten(recovering.createOrUpdate),
        PlanAction.$is("Replace"),
      ).pipe(Effect.fromOption);

      assert.deepStrictEqual(
        safeOrder.operations.map(({ _tag }) => _tag),
        ["Create", "Destroy"],
      );

      const resumed = yield* planner.planFromGraph(
        "reports",
        graph,
        [current],
        [],
        [
          ResourceStateSchema.make({
            _tag: "Deleted",
            node: current,
            completedAt: "2026-11-30T05:00:00Z",
          }),
          successor,
        ],
      );

      const remaining = yield* Arr.findFirst(
        Arr.flatten(resumed.createOrUpdate),
        PlanAction.$is("Replace"),
      ).pipe(Effect.fromOption);

      assert.deepStrictEqual(
        remaining.operations.map(({ _tag }) => _tag),
        ["Create"],
      );
    }).pipe(Effect.provide(resourcePlannerLayer)),
);
