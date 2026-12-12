import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateVpcEndpointRequest,
  ModifyVpcEndpointRequest,
  VpcEndpoint,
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
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSVPCEndpointRequestSchema } from "../../generated/resources/ec2/vpcendpoint.js";

const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsEc2VpcEndpointId")),
});
const observation = identity.mapFields(
  Struct.assign({
    Endpoint: Schema.toType(VpcEndpoint),
    NetworkInterfaceIds: Schema.optionalKey(Schema.Array(Schema.String)),
    CreationTimestamp: Schema.optionalKey(Schema.String),
    DnsEntries: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
);
const absent = AwsServiceError.hasCode("InvalidVpcEndpointId.NotFound");
const encodeJson = Schema.encodeEffect(Schema.fromJsonString(Schema.Json));
const hasRouteTables = (
  declared: ReadonlyArray<string>,
  observed: ReadonlyArray<string>,
) =>
  declared.length === observed.length &&
  Arr.every(declared, (id) => Arr.contains(observed, id));

const confirmed = (
  desired: typeof CreateVpcEndpointRequest.Type,
  { Endpoint }: typeof observation.Type,
) =>
  Endpoint.State === "available" &&
  (desired.RouteTableIds === undefined ||
    hasRouteTables(desired.RouteTableIds, Endpoint.RouteTableIds ?? []));

class VpcEndpointRemovalFailed extends Data.TaggedError(
  "VpcEndpointRemovalFailed",
)<{
  readonly id: string;
  readonly failures: ReadonlyArray<unknown>;
}> {}

export class VpcEndpointPolicy extends Context.Service<VpcEndpointPolicy>()(
  "@nomoss/aws-provider/management/ec2/vpcEndpoint/VpcEndpointPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const decode = Schema.decodeUnknownEffect(observation);

      const project = (Endpoint: VpcEndpoint) =>
        decode(
          Record.filter(
            {
              Id: Endpoint.VpcEndpointId,
              Endpoint,
              CreationTimestamp: Endpoint.CreationTimestamp,
              NetworkInterfaceIds: Endpoint.NetworkInterfaceIds,
              DnsEntries: Arr.flatMap(
                Endpoint.DnsEntries ?? [],
                ({ DnsName, HostedZoneId }) =>
                  Match.value({ DnsName, HostedZoneId }).pipe(
                    Match.when(
                      { DnsName: Match.string, HostedZoneId: Match.string },
                      (entry) => [`${entry.HostedZoneId}:${entry.DnsName}`],
                    ),
                    Match.orElse(() => []),
                  ),
              ),
            },
            Predicate.isNotUndefined,
          ),
        );

      const lookup = ({ Id }: typeof identity.Type) =>
        ec2.describeVpcEndpoints({ VpcEndpointIds: [Id] }).pipe(
          Effect.flatMap(({ VpcEndpoints }) =>
            Arr.findFirst(
              VpcEndpoints ?? [],
              (endpoint) => endpoint.VpcEndpointId === Id,
            ).pipe(
              Option.match({
                onNone: () => Effect.succeedNone,
                onSome: (endpoint) => project(endpoint).pipe(Effect.asSome),
              }),
            ),
          ),
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Endpoint"]),
        },
        "5 minutes",
      );

      const prepare = Effect.fn("VpcEndpoint.prepare")(function* (
        node: ResourceNode,
      ) {
        const { Tags, PolicyDocument, ...props } = yield* model.decodeProps(
          node,
          AWSVPCEndpointRequestSchema,
        );
        const policy = yield* Match.value(PolicyDocument).pipe(
          Match.when(Match.undefined, () => Effect.succeed(undefined)),
          Match.when(Match.string, Effect.succeed),
          Match.orElse(encodeJson),
        );

        const TagSpecifications = Option.fromUndefinedOr(Tags).pipe(
          Option.match({
            onNone: () => ({}),
            onSome: (Tags) => ({
              TagSpecifications: [{ ResourceType: "vpc-endpoint", Tags }],
            }),
          }),
        );

        // The generated client applies EC2 Query wire names when it sends the request.
        // See refs/effect/packages/effect/src/Schema.ts (toType).
        return yield* Schema.decodeUnknownEffect(
          Schema.toType(CreateVpcEndpointRequest),
        )({
          ...props,
          ...Option.match(Option.fromUndefinedOr(policy), {
            onNone: () => ({}),
            onSome: (PolicyDocument) => ({ PolicyDocument }),
          }),
          ...TagSpecifications,
        });
      });

      const create = Effect.fn("VpcEndpoint.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed } = yield* lifecycle.create(
          node,
          ec2.createVpcEndpoint(desired).pipe(
            Effect.flatMap(({ VpcEndpoint }) =>
              Effect.fromOption(Option.fromUndefinedOr(VpcEndpoint)),
            ),
            Effect.flatMap(project),
          ),
          {
            checkpoint: observation,
            matches: (_, actual) => confirmed(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("VpcEndpoint.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const [desired, previous] = yield* Effect.all([
          prepare(node),
          prepare(current),
        ]);
        const { Id } = yield* lifecycle.readForUpdate(current);
        const differences = (
          next: ReadonlyArray<string> = [],
          prior: ReadonlyArray<string> = [],
        ) => Arr.filter(next, (entry) => !Arr.contains(prior, entry));
        const input = yield* Schema.decodeUnknownEffect(
          Schema.toType(ModifyVpcEndpointRequest),
        )(
          Record.filter(
            {
              VpcEndpointId: Id,
              PolicyDocument: desired.PolicyDocument,
              ResetPolicy:
                previous.PolicyDocument !== undefined &&
                desired.PolicyDocument === undefined,
              PrivateDnsEnabled: desired.PrivateDnsEnabled,
              IpAddressType: desired.IpAddressType,
              DnsOptions: desired.DnsOptions,
              AddRouteTableIds: differences(
                desired.RouteTableIds,
                previous.RouteTableIds,
              ),
              RemoveRouteTableIds: differences(
                previous.RouteTableIds,
                desired.RouteTableIds,
              ),
              AddSubnetIds: differences(desired.SubnetIds, previous.SubnetIds),
              RemoveSubnetIds: differences(
                previous.SubnetIds,
                desired.SubnetIds,
              ),
              AddSecurityGroupIds: differences(
                desired.SecurityGroupIds,
                previous.SecurityGroupIds,
              ),
              RemoveSecurityGroupIds: differences(
                previous.SecurityGroupIds,
                desired.SecurityGroupIds,
              ),
            },
            Predicate.isNotUndefined,
          ),
        );

        yield* ec2.modifyVpcEndpoint(input);

        const observations = yield* lifecycle.observeUpdate(node, { Id });

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => confirmed(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { Id } }) =>
        ec2.deleteVpcEndpoints({ VpcEndpointIds: [Id] }).pipe(
          Effect.flatMap(({ Unsuccessful = [] }) =>
            Effect.fail(
              new VpcEndpointRemovalFailed({ id: Id, failures: Unsuccessful }),
            ).pipe(
              Effect.when(Effect.succeed(Unsuccessful.length > 0)),
              Effect.asVoid,
            ),
          ),
          Effect.catchIf(absent, () => Effect.void),
        ),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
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
  static readonly layer = Layer.effect(
    VpcEndpointPolicy,
    VpcEndpointPolicy.make,
  );
}
