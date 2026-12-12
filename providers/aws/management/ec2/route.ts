import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import type { Route } from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Result,
  Schema,
  Stream,
  Struct,
} from "effect";
import { IpInterface, IpNetwork } from "effect/net";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  type AWSRouteRequest,
  AWSRouteRequestSchema,
} from "../../generated/resources/ec2/route.js";

/** The route identity schema retains the canonical destination EC2 uses to find the route in its table. */
const identity = Schema.Struct({
  RouteTableId: Schema.NonEmptyString.pipe(Schema.brand("AwsRouteTableId")),
  CidrBlock: Schema.NonEmptyString.pipe(Schema.brand("AwsRouteDestination")),
});

type RouteObservation = typeof identity.Type & { readonly route?: Route };

class InvalidRouteDestination extends Data.TaggedError(
  "InvalidRouteDestination",
)<{
  readonly table: string;
}> {
  override get message() {
    return `Route table "${this.table}" requires exactly one route destination.`;
  }
}

class InvalidRouteTarget extends Data.TaggedError("InvalidRouteTarget")<{
  readonly table: string;
}> {
  override get message() {
    return `Route table "${this.table}" requires exactly one target for the route.`;
  }
}

class RouteCreationRejected extends Data.TaggedError("RouteCreationRejected")<{
  readonly table: string;
  readonly destination: string;
}> {
  override get message() {
    return `EC2 did not confirm creation of route "${this.destination}" in table "${this.table}".`;
  }
}

const missingRoute = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literals([
      "InvalidRoute.NotFound",
      "InvalidRouteTableID.NotFound",
    ]),
  }),
);

const destinationFields = [
  "DestinationCidrBlock",
  "DestinationIpv6CidrBlock",
  "DestinationPrefixListId",
] as const;

/**
 * The prepareDestination helper lets callers use CIDR input containing host
 * bits. EC2 reports the containing network as the destination, which also
 * identifies the route on later reads and deletes.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateRouteRequest)
 * @see ../../../../refs/effect/packages/effect/src/net/IpNetwork.ts (fromInterface and format)
 * @see ../../../../refs/effect/packages/effect/src/net/IpInterface.ts (ipv4FromString and ipv6FromString)
 */
const prepareDestination = Effect.fn("Route.prepareDestination")(function* (
  request: AWSRouteRequest,
) {
  const supplied = Arr.filter(
    destinationFields,
    (field) => request[field] !== undefined,
  );
  const field = yield* Effect.fromOption(
    Arr.head(supplied).pipe(Option.filter(() => supplied.length === 1)),
    () => new InvalidRouteDestination({ table: request.RouteTableId }),
  );

  const destination = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
    request[field],
  );
  const parsed = Match.value(field).pipe(
    Match.when("DestinationCidrBlock", () =>
      IpInterface.ipv4FromString(destination, { prefix: "required" }).pipe(
        Result.map((address) =>
          IpNetwork.format(IpNetwork.fromInterface(address)),
        ),
      ),
    ),
    Match.when("DestinationIpv6CidrBlock", () =>
      IpInterface.ipv6FromString(destination, { prefix: "required" }).pipe(
        Result.map((address) =>
          IpNetwork.format(IpNetwork.fromInterface(address)),
        ),
      ),
    ),
    Match.orElse(() => Result.succeed(destination)),
  );
  const canonical = yield* Effect.fromResult(parsed);

  return { field, canonical };
});

/**
 * A route's identity is the destination in its route table. A change to the
 * target preserves that identity, so dependent declarations can keep using it.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-route.json (primaryIdentifier and update handler)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ReplaceRoute)
 */
export class RoutePolicy extends Context.Service<RoutePolicy>()(
  "@nomoss/aws-provider/management/ec2/route/RoutePolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;

      const prepare = Effect.fn("Route.prepare")(function* (
        node: ResourceNode,
      ) {
        const declared = yield* model.decodeProps(node, AWSRouteRequestSchema);
        const { field, canonical } = yield* prepareDestination(declared);
        const saved = yield* Schema.decodeEffect(identity)({
          RouteTableId: declared.RouteTableId,
          CidrBlock: canonical,
        });

        const destination: Pick<
          AWSRouteRequest,
          "RouteTableId" | (typeof destinationFields)[number]
        > = {
          RouteTableId: saved.RouteTableId,
          [field]: canonical,
        };

        const targets = Struct.omit(declared, [
          "RouteTableId",
          ...destinationFields,
        ]);
        const suppliedTargets = Arr.filter(
          Struct.keys(targets),
          (key) => targets[key] !== undefined,
        );

        yield* Effect.fail(
          new InvalidRouteTarget({ table: saved.RouteTableId }),
        ).pipe(Effect.when(Effect.succeed(suppliedTargets.length !== 1)));

        return { saved, destination, targets };
      });

      /**
       * The lookup helper only recognizes routes EC2 reports as explicitly
       * created. Local and propagated routes may use the same destination.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Route.Origin)
       */
      const lookup = (saved: typeof identity.Type) =>
        ec2.describeRouteTables({ RouteTableIds: [saved.RouteTableId] }).pipe(
          Effect.flatMap(({ RouteTables }) =>
            Arr.head(RouteTables ?? []).pipe(
              Option.map((table) =>
                Effect.succeed(table).pipe(
                  Effect.filterOrFail(
                    (table) => table.RouteTableId === saved.RouteTableId,
                    (table) =>
                      new ResourceIdentityMismatch({
                        property: "RouteTableId",
                        expected: saved.RouteTableId,
                        actual: table.RouteTableId ?? null,
                      }),
                  ),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.map(
            Option.flatMap((table) =>
              Arr.findFirst(
                table.Routes ?? [],
                (route) =>
                  route.Origin === "CreateRoute" &&
                  Arr.some(
                    destinationFields,
                    (field) => route[field] === saved.CidrBlock,
                  ),
              ).pipe(
                Option.map((route): RouteObservation => ({ ...saved, route })),
              ),
            ),
          ),
          Effect.catchIf(missingRoute, () => Effect.succeedNone),
        );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["RouteTableId", "CidrBlock"]),
        },
        "2 minutes",
      );

      /**
       * The accepts helper checks the configured target even when EC2 adds related
       * attributes, such as a network interface for an instance target. EC2
       * reports a Gateway Load Balancer target under GatewayId.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Route and CreateRouteRequest.VpcEndpointId)
       */
      const accepts =
        (targets: Effect.Success<ReturnType<typeof prepare>>["targets"]) =>
        ({ route }: RouteObservation) =>
          Option.exists(Option.fromUndefinedOr(route), (route) => {
            const observed = Struct.assign(route, {
              VpcEndpointId: route.GatewayId,
            });

            return (
              route.State === "active" &&
              Arr.every(
                Struct.keys(targets),
                (key) =>
                  targets[key] === undefined || targets[key] === observed[key],
              )
            );
          });

      const submit = Effect.fn("Route.submit")(function* ({
        saved,
        destination,
        targets,
      }: Effect.Success<ReturnType<typeof prepare>>) {
        yield* ec2.createRoute(Struct.assign(destination, targets)).pipe(
          Effect.filterOrFail(
            ({ Return }) => Return === true,
            () =>
              new RouteCreationRejected({
                table: saved.RouteTableId,
                destination: saved.CidrBlock,
              }),
          ),
        );

        return saved;
      });

      const matchDestination = Effect.fn("Route.matchDestination")(function* (
        owned: typeof identity.Type,
        requested: Readonly<{ RouteTableId: string; CidrBlock: string }>,
      ) {
        yield* Effect.forEach(
          ["RouteTableId", "CidrBlock"] as const,
          (property) =>
            Effect.fail(
              new ResourceIdentityMismatch({
                property,
                expected: owned[property],
                actual: requested[property],
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(owned[property] !== requested[property]),
              ),
            ),
          { discard: true },
        );
      });

      /**
       * The create service method returns an active route whose target matches the
       * declaration. EC2 can report a route before its target is ready.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateRoute and Route.State)
       */
      const create = Effect.fn("Route.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { afterConfiguration } = yield* lifecycle.create(
          node,
          submit(desired),
          { checkpoint: identity },
        );

        const matchesTarget = accepts(desired.targets);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matchesTarget(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The read service method treats a local or propagated route as separate
       * from the stack's explicit route even if their destinations match.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Route.Origin)
       */
      const read = lifecycle.observe;

      /**
       * The update service method changes the target of the existing route.
       * A new destination or table requires a replacement.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-route.json (createOnlyProperties)
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ReplaceRoute)
       */
      const update = Effect.fn("Route.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { destination, targets, saved } = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);

        yield* matchDestination(observed, saved).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* ec2.replaceRoute(Struct.assign(destination, targets));

        const matchesTarget = accepts(targets);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matchesTarget(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The destroy service method uses the destination kind from the saved
       * declaration. The route table and canonical destination must also agree
       * with the owned identity before EC2 receives the request.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DeleteRouteRequest)
       */
      const destroy = lifecycle.remove(({ node, identity: owned }) =>
        model.decodeProps(node, AWSRouteRequestSchema).pipe(
          Effect.flatMap((declared) =>
            prepareDestination(declared).pipe(
              Effect.flatMap(({ field, canonical }) =>
                matchDestination(owned, {
                  RouteTableId: declared.RouteTableId,
                  CidrBlock: canonical,
                }).pipe(
                  Effect.andThen(
                    ec2.deleteRoute({
                      RouteTableId: owned.RouteTableId,
                      [field]: owned.CidrBlock,
                    }),
                  ),
                ),
              ),
            ),
          ),
          Effect.catchIf(missingRoute, () => Effect.void),
        ),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(RoutePolicy, RoutePolicy.make);
}
