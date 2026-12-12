import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateNatGatewayRequest,
  NatGateway,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSNatGatewayRequestSchema } from "../../generated/resources/ec2/natgateway.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { ec2ResourceTags } from "./resourceTags.js";

const identity = Schema.Struct({
  NatGatewayId: Schema.NonEmptyString.pipe(Schema.brand("AwsNatGatewayId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    gateway: Schema.optionalKey(Schema.toType(NatGateway)),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const decodeRequest = Schema.decodeUnknownEffect(
  Schema.toType(CreateNatGatewayRequest),
);
const missing = AwsServiceError.hasCode("NatGatewayNotFound");
const sameConfiguration = Schema.toEquivalence(
  AWSNatGatewayRequestSchema.mapFields((fields) =>
    Struct.omit(fields, ["Tags"]),
  ),
);

class NatGatewayAllocationInUse extends Data.TaggedError(
  "NatGatewayAllocationInUse",
)<{ readonly allocationId: string }> {
  override get message() {
    return `Elastic IP allocation "${this.allocationId}" is associated. Use a different allocation for the replacement or remove the current NAT gateway in a separate apply.`;
  }
}

class NatGatewayUnavailable extends Data.TaggedError("NatGatewayUnavailable")<{
  readonly id: string;
  readonly state: string;
  readonly reason: string;
}> {
  override get message() {
    return `NAT gateway "${this.id}" is ${this.state}: ${this.reason}`;
  }
}

class NatGatewayConfigurationUnsupported extends Data.TaggedError(
  "NatGatewayConfigurationUnsupported",
)<{ readonly message: string }> {}

/**
 * Dependent routes receive the gateway ID after EC2 reports that it is
 * available. Teardown waits for EC2 to release the address association so
 * the resource that owns the Elastic IP can release its allocation.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateNatGateway, NatGatewayState, and DeleteNatGateway)
 */
export class NatGatewayPolicy extends Context.Service<NatGatewayPolicy>()(
  "@nomoss/aws-provider/management/ec2/natGateway/NatGatewayPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const tags = yield* ec2ResourceTags("natgateway");
      const createAttempt = yield* makeEc2CreateAttempt;
      const resources = yield* ResourceLifecycle;
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ NatGatewayId }) =>
            ec2.describeNatGateways({ NatGatewayIds: [NatGatewayId] }).pipe(
              Effect.map(({ NatGateways }) =>
                Arr.findFirst(
                  NatGateways ?? [],
                  (gateway) =>
                    gateway.NatGatewayId === NatGatewayId &&
                    gateway.State !== "deleted",
                ),
              ),
              Effect.flatMap((found) =>
                Option.map(found, (gateway) =>
                  decode({ NatGatewayId, gateway }),
                ).pipe(Effect.transposeOption),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: ({ NatGatewayId, gateway }) =>
            Record.filter(
              {
                NatGatewayId,
                EniId: Arr.findFirst(
                  gateway?.NatGatewayAddresses ?? [],
                  ({ IsPrimary }) => IsPrimary === true,
                ).pipe(
                  Option.flatMap(({ NetworkInterfaceId }) =>
                    Option.fromUndefinedOr(NetworkInterfaceId),
                  ),
                  Option.getOrUndefined,
                ),
                AutoProvisionZones: gateway?.AutoProvisionZones,
                AutoScalingIps: gateway?.AutoScalingIps,
                RouteTableId: gateway?.RouteTableId,
              },
              Predicate.isNotUndefined,
            ),
        },
        "10 minutes",
      );

      const prepare = Effect.fn("NatGateway.prepare")(function* (
        node: ResourceNode,
      ) {
        const { Tags = [], ...configuration } = yield* model.decodeProps(
          node,
          AWSNatGatewayRequestSchema,
        );
        const { MaxDrainDurationSeconds, ...properties } = configuration;
        yield* Effect.fail(
          new NatGatewayConfigurationUnsupported({
            message:
              "MaxDrainDurationSeconds applies to secondary address removal, which this NAT gateway policy does not manage.",
          }),
        ).pipe(
          Effect.when(Effect.succeed(MaxDrainDurationSeconds !== undefined)),
        );

        const declaredTags = yield* tags.prepare(Tags);
        const request = yield* decodeRequest({
          ...properties,
          ...tags.specifications(declaredTags),
        });

        return { configuration, declaredTags, request };
      });

      const confirm = ({ NatGatewayId, gateway }: typeof observation.Type) =>
        Match.value(gateway?.State).pipe(
          Match.when(Match.is("failed", "deleting"), (state) =>
            Effect.fail(
              new NatGatewayUnavailable({
                id: NatGatewayId,
                state,
                reason:
                  gateway?.FailureMessage ??
                  gateway?.FailureCode ??
                  "EC2 did not report a reason",
              }),
            ),
          ),
          Match.orElse((state) => Effect.succeed(state === "available")),
        );

      const verifyAllocations = Effect.fn("NatGateway.verifyAllocations")(
        function* (request: CreateNatGatewayRequest) {
          const ids = [
            ...Option.toArray(Option.fromUndefinedOr(request.AllocationId)),
            ...(request.SecondaryAllocationIds ?? []),
            ...Arr.flatMap(
              request.AvailabilityZoneAddresses ?? [],
              ({ AllocationIds }) => AllocationIds ?? [],
            ),
          ];
          yield* Effect.forEach(
            ids,
            (allocationId) =>
              ec2
                .describeAddresses({
                  Filters: [{ Name: "allocation-id", Values: [allocationId] }],
                })
                .pipe(
                  Effect.filterOrFail(
                    ({ Addresses }) =>
                      !Arr.some(
                        Addresses ?? [],
                        ({ AllocationId, AssociationId }) =>
                          AllocationId === allocationId &&
                          AssociationId !== undefined,
                      ),
                    () => new NatGatewayAllocationInUse({ allocationId }),
                  ),
                ),
            { discard: true },
          );
        },
      );

      /**
       * Check address availability before reserving the first request. A
       * retry with the saved client token may find the address associated
       * because the original request already created the gateway.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateNatGatewayRequest.ClientToken)
       */
      const submit = Effect.fn("NatGateway.submit")(function* (
        node: ResourceNode,
        request: CreateNatGatewayRequest,
      ) {
        const attempt = yield* createAttempt(node, request);
        yield* verifyAllocations(request).pipe(
          Effect.andThen(attempt.record),
          Effect.when(Effect.succeed(!attempt.replay)),
        );
        const { NatGateway: gateway } = yield* ec2.createNatGateway({
          ...request,
          ClientToken: attempt.token,
        });

        return yield* decode({ NatGatewayId: gateway?.NatGatewayId, gateway });
      });

      const create = Effect.fn("NatGateway.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(node, desired.request),
          {
            checkpoint: observation,
            definitiveRejection: Schema.is(
              Schema.TaggedStruct("NatGatewayAllocationInUse", {}),
            ),
          },
        );
        const change = tags.reconcile(
          observed.outputs.NatGatewayId,
          desired.declaredTags,
        );
        yield* change.apply(observed.outputs.gateway ?? {});

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirm(outputs).pipe(
              Effect.flatMap((ready) =>
                Match.value(ready).pipe(
                  Match.when(true, () =>
                    change.confirmed(outputs.gateway ?? {}),
                  ),
                  Match.orElse(() => Effect.succeed(false)),
                ),
              ),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("NatGateway.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { next, prior } = yield* Effect.all({
          next: prepare(node),
          prior: prepare(current),
        }).pipe(
          Effect.filterOrFail(
            ({ next, prior }) =>
              sameConfiguration(next.configuration, prior.configuration),
            () =>
              new NatGatewayConfigurationUnsupported({
                message:
                  "The NAT gateway policy only updates tags in place. Declare a replacement to change its addresses.",
              }),
          ),
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const observed = yield* lifecycle.readForUpdate(current);
        const change = tags.reconcile(
          observed.NatGatewayId,
          next.declaredTags,
          prior.declaredTags,
        );
        yield* change.apply(observed.gateway ?? {});
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirm(outputs).pipe(
              Effect.flatMap((ready) =>
                Match.value(ready).pipe(
                  Match.when(true, () =>
                    change.confirmed(outputs.gateway ?? {}),
                  ),
                  Match.orElse(() => Effect.succeed(false)),
                ),
              ),
            ),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: id }) =>
        ec2
          .deleteNatGateway(id)
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );
      const execute = Effect.fn("NatGateway.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );
      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(NatGatewayPolicy, NatGatewayPolicy.make);
}
