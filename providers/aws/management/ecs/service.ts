import { makeECSClient } from "@nomoss/aws-sdk/ecs";
import {
  CreateServiceRequest,
  Service,
  UpdateServiceRequest,
} from "@nomoss/aws-sdk/ecs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSServiceRequestSchema } from "../../generated/resources/ecs/service.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { serviceRequest } from "./requests.js";
import { makeEcsTags, observedTags } from "./tags.js";

const identity = Schema.Struct({
  ServiceArn: AwsArn.pipe(Schema.brand("AwsEcsServiceArn")),
  Cluster: AwsArn.pipe(Schema.brand("AwsEcsClusterArn")),
  Name: Schema.requiredKey(Service.fields.serviceName),
  CreatedAt: Schema.requiredKey(Service.fields.createdAt),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    service: Schema.optionalKey(Service),
    tags: Schema.optionalKey(observedTags),
  }),
);

const observe = (service: Service) =>
  Schema.decodeUnknownEffect(observation)({
    ServiceArn: service.serviceArn,
    Cluster: service.clusterArn,
    Name: service.serviceName,
    CreatedAt: service.createdAt,
    tags: service.tags ?? [],
    service,
  });

class ServiceDeploymentFailed extends Data.TaggedError(
  "ServiceDeploymentFailed",
)<{
  readonly message: string;
}> {}

/**
 * ECS can reuse a service ARN after deletion. The creation time distinguishes
 * that new service from the instance the stack owns. During a rolling deployment
 * ECS retains the old tasks until the replacement tasks can serve traffic.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (DescribeServices, ServicesStable and UpdateService)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toEquivalence)
 */
export class EcsServicePolicy extends Context.Service<EcsServicePolicy>()(
  "@nomoss/aws-provider/management/ecs/service/EcsServicePolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeECSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const prepareTags = yield* makeEcsTags();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ ServiceArn, Cluster }) =>
            sdk
              .describeServices({
                cluster: Cluster,
                services: [ServiceArn],
                include: ["TAGS"],
              })
              .pipe(
                Effect.flatMap(({ services = [], failures = [] }) =>
                  Arr.findFirst(
                    services,
                    (service) => service.status !== "INACTIVE",
                  ).pipe(
                    Option.map(observe),
                    Effect.transposeOption,
                    Effect.filterOrFail(
                      () =>
                        failures.every(({ reason }) => reason === "MISSING"),
                      () =>
                        new ServiceDeploymentFailed({
                          message: `ECS could not describe service ${ServiceArn}.`,
                        }),
                    ),
                  ),
                ),
                Effect.catchIf(
                  AwsServiceError.hasCode(
                    "ClusterNotFoundException",
                    "ServiceNotFoundException",
                  ),
                  () => Effect.succeedNone,
                ),
              ),

          projectOutputs: (found) =>
            Struct.pick(found, Struct.keys(identity.fields)),

          ownership: {
            matches: (saved, live) =>
              saved.ServiceArn === live.ServiceArn &&
              saved.CreatedAt === live.CreatedAt,
            onMismatch: ({ ServiceArn }) =>
              new ResourceIdentityMismatch({
                property: "ServiceArn",
                expected: ServiceArn,
                actual: null,
              }),
          },

          confirmationFailure: ({ service }) =>
            Arr.findFirst(
              service?.deployments ?? [],
              (deployment) =>
                deployment.status === "PRIMARY" &&
                deployment.rolloutState === "FAILED",
            ).pipe(
              Option.map(
                ({ rolloutStateReason }) =>
                  new ServiceDeploymentFailed({
                    message:
                      rolloutStateReason ??
                      "ECS stopped the service deployment.",
                  }),
              ),
            ),
        },
        "15 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSServiceRequestSchema,
            );

            const prior = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSServiceRequestSchema),
              ),
              Effect.transposeOption,
            );

            const previous = Option.getOrUndefined(prior);

            const tags = yield* prepareTags(props.Tags, previous?.Tags);

            const ServiceName = yield* resolveAwsResourceName(
              generate,
              node,
              props.ServiceName,
            );

            const { ForceNewDeployment, ...configuration } = props;

            const revision = yield* Option.fromUndefinedOr(
              props.TaskDefinition,
            ).pipe(
              Option.map((taskDefinition) =>
                sdk
                  .describeTaskDefinition({ taskDefinition })
                  .pipe(
                    Effect.flatMap(({ taskDefinition }) =>
                      Effect.fromNullishOr(taskDefinition?.taskDefinitionArn),
                    ),
                  ),
              ),
              Effect.transposeOption,
            );

            const request = yield* Schema.decodeUnknownEffect(serviceRequest)(
              {
                ...configuration,
                ServiceName,
                ...Option.match(revision, {
                  onNone: () => ({}),
                  onSome: (TaskDefinition) => ({ TaskDefinition }),
                }),
              },
              { onExcessProperty: "error" },
            ).pipe(Effect.flatMap(Schema.decodeEffect(CreateServiceRequest)));

            const forceNewDeployment =
              ForceNewDeployment?.EnableForceNewDeployment === true &&
              (previous?.ForceNewDeployment === undefined ||
                !Schema.toEquivalence(
                  AWSServiceRequestSchema.fields.ForceNewDeployment,
                )(ForceNewDeployment, previous.ForceNewDeployment));

            const changedLaunchType =
              previous !== undefined &&
              previous.LaunchType !== props.LaunchType;

            yield* Effect.fail(
              new ServiceDeploymentFailed({
                message:
                  "A launch type change requires replacing the ECS service.",
              }),
            ).pipe(Effect.when(Effect.succeed(changedLaunchType)));

            return { request, tags, forceNewDeployment };
          }),

        create: ({ request }) =>
          sdk.createService(request).pipe(
            Effect.flatMap(({ service }) => Effect.fromNullishOr(service)),
            Effect.flatMap(observe),
          ),

        update: Effect.fnUntraced(function* (
          { request, tags, forceNewDeployment },
          found,
        ) {
          const update = yield* Schema.decodeUnknownEffect(
            UpdateServiceRequest,
          )({
            ...request,
            cluster: found.Cluster,
            service: found.ServiceArn,
            forceNewDeployment,
          });

          yield* sdk.updateService(update);

          yield* tags.apply(found.ServiceArn, found.tags ?? []);
        }),

        matches: ({ request, tags }, { service, tags: live }) =>
          service?.status === "ACTIVE" &&
          (service.deploymentController?.type === "EXTERNAL" ||
            service.deploymentController?.type === "CODE_DEPLOY" ||
            service.deployments?.length === 1) &&
          service.runningCount === service.desiredCount &&
          (request.desiredCount === undefined ||
            service.desiredCount === request.desiredCount) &&
          (request.taskDefinition === undefined ||
            service.taskDefinition === request.taskDefinition) &&
          tags.matches(live ?? []),

        destroy: ({ ServiceArn, Cluster }) =>
          sdk.deleteService({
            cluster: Cluster,
            service: ServiceArn,
            force: true,
          }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(EcsServicePolicy, EcsServicePolicy.make);
}
