import { makeStepFunctionsClient } from "@nomoss/aws-sdk/sfn";
import {
  CreateStateMachineAliasInput,
  CreateStateMachineAliasOutput,
  DescribeStateMachineAliasOutput,
  RoutingConfigurationListItem,
} from "@nomoss/aws-sdk/sfn/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Order,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSStateMachineAliasRequestSchema } from "../../generated/resources/stepfunctions/statemachinealias.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const identity = Schema.Struct({
  Arn: AwsArn,
  CreationDate: CreateStateMachineAliasOutput.fields.creationDate,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    description: DescribeStateMachineAliasOutput.fields.description,
    routingConfiguration:
      DescribeStateMachineAliasOutput.fields.routingConfiguration,
  }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);

const route = RoutingConfigurationListItem.pipe(
  Schema.encodeKeys({
    stateMachineVersionArn: "StateMachineVersionArn",
    weight: "Weight",
  }),
);

const decodeRequest = Schema.decodeUnknownEffect(
  CreateStateMachineAliasInput.pipe(
    Schema.fieldsAssign({ routingConfiguration: Schema.Array(route) }),
    Schema.encodeKeys({
      name: "Name",
      description: "Description",
      routingConfiguration: "RoutingConfiguration",
    }),
  ),
);

const routingEquivalence = Schema.toEquivalence(
  Schema.Array(RoutingConfigurationListItem),
);

const routingOrder = Order.mapInput(
  Order.String,
  (route: RoutingConfigurationListItem) => route.stateMachineVersionArn,
);

const missing = AwsServiceError.hasCode(
  "ResourceNotFound",
  "ResourceNotFoundException",
  "StateMachineDoesNotExist",
);

class StateMachineAliasConfigurationRejected extends Data.TaggedError(
  "StateMachineAliasConfigurationRejected",
)<{ readonly message: string }> {}

class StateMachineAliasAlreadyExists extends Data.TaggedError(
  "StateMachineAliasAlreadyExists",
)<{ readonly Arn: string }> {}

const parentOf = (arn: string) => arn.substring(0, arn.lastIndexOf(":"));

/**
 * An alias points to versions of one state machine. Its ARN identifies the
 * alias name, and its creation date distinguishes a later alias reusing that
 * name. The stack changes the routing configuration without changing callers.
 *
 * @see ../../../../refs/aws-api-models/models/sfn/service/2016-11-23/sfn-2016-11-23.json (CreateStateMachineAlias, DescribeStateMachineAlias, and UpdateStateMachineAlias)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys and toEquivalence)
 */
export class StepFunctionsStateMachineAliasPolicy extends Context.Service<StepFunctionsStateMachineAliasPolicy>()(
  "@nomoss/aws-provider/management/stepfunctions/stateMachineAlias/StepFunctionsStateMachineAliasPolicy",
  {
    make: Effect.gen(function* () {
      const states = yield* makeStepFunctionsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;

      const read = (Arn: string) =>
        states.describeStateMachineAlias({ stateMachineAliasArn: Arn }).pipe(
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lookup = ({ Arn }: typeof identity.Type) =>
        read(Arn).pipe(
          Effect.flatMap((found) =>
            Option.map(
              found,
              ({
                stateMachineAliasArn,
                creationDate,
                description,
                routingConfiguration,
              }) =>
                decodeObservation(
                  Record.filter(
                    {
                      description,
                      routingConfiguration,
                      Arn: stateMachineAliasArn,
                      CreationDate: creationDate,
                    },
                    Predicate.isNotUndefined,
                  ),
                ),
            ).pipe(Effect.transposeOption),
          ),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Arn", "CreationDate"]),

          ownership: {
            matches: (saved, live) =>
              saved.Arn === live.Arn &&
              saved.CreationDate === live.CreationDate,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSStateMachineAliasRequestSchema);

      const prepare = Effect.fn("StepFunctionsStateMachineAliasPolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const props = yield* propsOf(node);

          yield* Effect.fail(
            new StateMachineAliasConfigurationRejected({
              message:
                "Declare RoutingConfiguration for native management. DeploymentPreference requires CloudFormation deployment orchestration.",
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(props.DeploymentPreference !== undefined),
            ),
          );

          const Name = yield* resolveAwsResourceName(nameFor, node, props.Name);

          const desired = yield* decodeRequest({ ...props, Name });

          const request = yield* Schema.decodeEffect(
            CreateStateMachineAliasInput,
          )(desired);

          const { routingConfiguration } = request;
          const parents = new Set(
            routingConfiguration.map(({ stateMachineVersionArn }) =>
              parentOf(stateMachineVersionArn),
            ),
          );

          const parent = yield* Schema.decodeUnknownEffect(AwsArn)(
            parents.values().next().value,
          );

          const totalWeight = routingConfiguration.reduce(
            (total, route) => total + route.weight,
            0,
          );

          const routesMatch =
            parents.size === 1 &&
            totalWeight === 100 &&
            (props.StateMachineArn === undefined ||
              props.StateMachineArn === parent);

          yield* Effect.fail(
            new StateMachineAliasConfigurationRejected({
              message:
                "Provide versions of the same state machine and weights that total 100.",
            }),
          ).pipe(Effect.when(Effect.succeed(!routesMatch)));

          const current = yield* Option.map(update, ({ current }) =>
            model.decodeOutputs(current, identity),
          ).pipe(Effect.transposeOption);

          const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(
            `${parent}:${Name}`,
          );

          const movesAlias = Option.exists(
            current,
            (saved) => saved.Arn !== Arn,
          );

          yield* Effect.fail(
            new StateMachineAliasConfigurationRejected({
              message:
                "An alias cannot move to another state machine. Declare a new alias for that state machine.",
            }),
          ).pipe(Effect.when(Effect.succeed(movesAlias)));

          return { Arn, request };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ Arn, request }) =>
          read(Arn).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new StateMachineAliasAlreadyExists({ Arn }),
            ),
            Effect.andThen(states.createStateMachineAlias(request)),
            Effect.flatMap(({ stateMachineAliasArn, creationDate }) =>
              decodeIdentity({
                Arn: stateMachineAliasArn,
                CreationDate: creationDate,
              }),
            ),
          ),

        update: ({ request }, { Arn }) =>
          states.updateStateMachineAlias({
            stateMachineAliasArn: Arn,
            routingConfiguration: request.routingConfiguration,
            description: request.description ?? "",
          }),

        matches: ({ request }, live) =>
          live.routingConfiguration !== undefined &&
          (request.description ?? "") === (live.description ?? "") &&
          routingEquivalence(
            [...request.routingConfiguration].sort(routingOrder),
            [...live.routingConfiguration].sort(routingOrder),
          ),

        destroy: ({ Arn }) =>
          states
            .deleteStateMachineAlias({ stateMachineAliasArn: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    StepFunctionsStateMachineAliasPolicy,
    StepFunctionsStateMachineAliasPolicy.make,
  );
}
