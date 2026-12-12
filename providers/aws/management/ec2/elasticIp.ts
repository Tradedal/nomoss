import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { AllocateAddressRequest, Tag } from "@nomoss/aws-sdk/ec2/schemas";
import { AwsSingleAttempt } from "@nomoss/aws-sdk-core/http-transport";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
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
import { AWSEIPRequestSchema } from "../../generated/resources/ec2/eip.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { ec2ResourceTags } from "./resourceTags.js";

const creationTag = "nomoss:creation-id";
const identity = Schema.Struct({
  AllocationId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsElasticIpAllocationId"),
  ),
  PublicIp: Schema.NonEmptyString.pipe(Schema.brand("AwsElasticIpAddress")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    Tags: Schema.optionalKey(Schema.Array(Schema.toType(Tag))),
  }),
);

const decode = Schema.decodeUnknownEffect(observation);
const decodeRequest = Schema.decodeUnknownEffect(
  Schema.toType(AllocateAddressRequest),
);
const sameIdentity = Schema.toEquivalence(identity);
const sameConfiguration = Schema.toEquivalence(
  AWSEIPRequestSchema.mapFields((fields) => Struct.omit(fields, ["Tags"])),
);
const missing = AwsServiceError.hasCode("InvalidAllocationID.NotFound");
const rejected = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    operation: Schema.Literal("AllocateAddress"),
    code: Schema.Literals([
      "AddressLimitExceeded",
      "AuthFailure",
      "InvalidParameterCombination",
      "InvalidParameterValue",
      "UnauthorizedOperation",
    ]),
  }),
);

class ElasticIpConfigurationUnsupported extends Data.TaggedError(
  "ElasticIpConfigurationUnsupported",
)<{ readonly message: string }> {}

class ElasticIpAllocationUnconfirmed extends Data.TaggedError(
  "ElasticIpAllocationUnconfirmed",
)<{ readonly creationId: string }> {
  override get message() {
    return `EC2 did not confirm one Elastic IP with the tag "${creationTag}=${this.creationId}". Check AWS and retry apply to look up the saved allocation.`;
  }
}

class ElasticIpIdentityMismatch extends Data.TaggedError(
  "ElasticIpIdentityMismatch",
)<{ readonly allocationId: string }> {
  override get message() {
    return `EC2 returned a different address for allocation "${this.allocationId}".`;
  }
}

/**
 * A stack owns the allocation separately from the NAT gateway that uses it.
 * EC2 does not accept an idempotency token for allocation, so a resumed apply
 * looks up the tag that accompanied the original request before publishing
 * the allocation ID.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AllocateAddressRequest and DescribeAddressesRequest.Filters)
 */
export class ElasticIpPolicy extends Context.Service<ElasticIpPolicy>()(
  "@nomoss/aws-provider/management/ec2/elasticIp/ElasticIpPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const tags = yield* ec2ResourceTags("elastic-ip");
      const createAttempt = yield* makeEc2CreateAttempt;
      const resources = yield* ResourceLifecycle;
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ AllocationId }) =>
            ec2
              .describeAddresses({
                Filters: [{ Name: "allocation-id", Values: [AllocationId] }],
              })
              .pipe(
                Effect.map(({ Addresses }) =>
                  Arr.findFirst(
                    Addresses ?? [],
                    (address) => address.AllocationId === AllocationId,
                  ),
                ),
                Effect.flatMap((found) =>
                  Option.map(found, decode).pipe(Effect.transposeOption),
                ),
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          projectOutputs: Struct.pick(["AllocationId", "PublicIp"]),
          ownership: {
            matches: sameIdentity,
            onMismatch: ({ AllocationId }) =>
              new ElasticIpIdentityMismatch({ allocationId: AllocationId }),
          },
        },
        "2 minutes",
      );

      const prepare = Effect.fn("ElasticIp.prepare")(function* (
        node: ResourceNode,
      ) {
        const { Tags = [], ...configuration } = yield* model.decodeProps(
          node,
          AWSEIPRequestSchema,
        );
        const declaredTags = yield* tags.prepare(Tags);

        yield* Effect.fail(
          new ElasticIpConfigurationUnsupported({
            message:
              "InstanceId and TransferAddress require separate association or transfer support.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              configuration.InstanceId !== undefined ||
                configuration.TransferAddress !== undefined,
            ),
          ),
        );
        yield* Effect.fail(
          new ElasticIpConfigurationUnsupported({
            message: `Tag "${creationTag}" is reserved for recovering Elastic IP allocations.`,
          }),
        ).pipe(
          Effect.when(Effect.succeed(Object.hasOwn(declaredTags, creationTag))),
        );

        const request = yield* decodeRequest({
          ...configuration,
          Domain: configuration.Domain ?? "vpc",
          ...tags.specifications(declaredTags),
        });
        return { configuration, declaredTags, request };
      });

      const recover = (creationId: string) =>
        ec2
          .describeAddresses({
            Filters: [{ Name: `tag:${creationTag}`, Values: [creationId] }],
          })
          .pipe(
            Effect.map(({ Addresses }) =>
              Arr.filter(Addresses ?? [], ({ Tags }) =>
                Arr.some(
                  Tags ?? [],
                  ({ Key, Value }) =>
                    Key === creationTag && Value === creationId,
                ),
              ),
            ),
            Effect.flatMap((matches) =>
              Effect.fromOption(
                Arr.head(matches).pipe(
                  Option.filter(() => matches.length === 1),
                ),
                () => new ElasticIpAllocationUnconfirmed({ creationId }),
              ),
            ),
            Effect.flatMap(decode),
          );

      const submit = Effect.fn("ElasticIp.submit")(function* (
        node: ResourceNode,
        desired: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const attempt = yield* createAttempt(node, desired.request);
        const request = {
          ...desired.request,
          ...tags.specifications({
            ...desired.declaredTags,
            [creationTag]: { Key: creationTag, Value: attempt.token },
          }),
        };
        return yield* Match.value(attempt.replay).pipe(
          Match.when(true, () => recover(attempt.token)),
          Match.orElse(() =>
            attempt.record.pipe(
              Effect.andThen(
                ec2
                  .allocateAddress(request)
                  .pipe(
                    Effect.provideService(AwsSingleAttempt, true),
                    Effect.flatMap(decode),
                  ),
              ),
            ),
          ),
        );
      });

      const create = Effect.fn("ElasticIp.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(node, desired),
          { checkpoint: observation, definitiveRejection: rejected },
        );
        const tagChange = tags.reconcile(
          observed.outputs.AllocationId,
          desired.declaredTags,
        );
        yield* tagChange.apply(observed.outputs);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => tagChange.confirmed(outputs)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("ElasticIp.update")(function* ({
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
              new ElasticIpConfigurationUnsupported({
                message:
                  "EC2 fixes the pool and domain at allocation. Declare a new allocation to change them.",
              }),
          ),
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const observed = yield* lifecycle.readForUpdate(current);
        const change = tags.reconcile(
          observed.AllocationId,
          next.declaredTags,
          prior.declaredTags,
        );
        yield* change.apply(observed);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => change.confirmed(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { AllocationId } }) =>
        ec2
          .releaseAddress({ AllocationId })
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );
      const execute = Effect.fn("ElasticIp.execute")(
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
  static readonly layer = Layer.effect(ElasticIpPolicy, ElasticIpPolicy.make);
}
