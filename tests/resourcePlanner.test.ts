import { assert, it } from "@effect/vitest";
import { Array as Arr, Effect, Graph } from "effect";
import {
  AWSRoleRequestSchema,
  AWSRoleResourceSchema,
} from "../providers/aws/generated/resources/iam/role.js";
import {
  type DependencyEdge,
  PlanAction,
  type ResourceNode,
  ResourceNodeSchema,
} from "../src/core/resource/model.js";
import {
  ResourcePlanner,
  resourcePlannerLayer,
} from "../src/core/stack/planner.js";
import { ResourceStateSchema } from "../src/core/state/resourceState.js";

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

      const successor = ResourceStateSchema.make({
        _tag: "Creating",
        startedAt: "2026-11-30T04:59:00Z",
        node: {
          ...replacement.node,
          schema: {
            ...replacement.node.schema,
            replacement: {
              order: "destroyBeforeCreate",
              properties: [["Path"], ["RoleName"]],
              conflict: {
                input: "RoleName",
                output: "RoleName",
                comparison: "caseInsensitive",
              },
            },
          },
        },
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
