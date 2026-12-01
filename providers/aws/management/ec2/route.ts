import { makeEC2Client } from "@nomoss/aws/ec2";
import type { Route } from "@nomoss/aws/ec2/schemas";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Record,
  Result,
  Schema,
  Struct,
} from "effect";
import { IpInterface, IpNetwork } from "effect/net";
import {
  ResourceModel,
  type ResourceNode,
} from "../../../../src/core/resource/model.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
import {
  AWSRouteOutputsSchema,
  type AWSRouteRequest,
  AWSRouteRequestSchema,
  AWSRouteResourceSchema,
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
  const field = yield* Arr.match(supplied, {
    onEmpty: () =>
      Effect.fail(new InvalidRouteDestination({ table: request.RouteTableId })),
    onNonEmpty: ([entry, ...rest]) =>
      Effect.succeed(entry).pipe(
        Effect.filterOrFail(
          () => rest.length === 0,
          () => new InvalidRouteDestination({ table: request.RouteTableId }),
        ),
      ),
  });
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
 * The makeRouteManagement policy owns an explicit route to one destination
 * in a table. EC2 replaces the target at that destination while the route
 * ID stays available to downstream declarations.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-route.json (primaryIdentifier and update handler)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateRoute, ReplaceRoute, DeleteRoute)
 */
export const makeRouteManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  yield* model.registerOutputsSchema(
    AWSRouteResourceSchema,
    AWSRouteOutputsSchema,
  );

  const prepare = Effect.fn("Route.prepare")(function* (node: ResourceNode) {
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

    return {
      saved,
      destination,
      targets: Struct.omit(declared, ["RouteTableId", ...destinationFields]),
    };
  });

  /**
   * The lookup helper only recognizes routes EC2 reports as explicitly
   * created. Local and propagated routes may use the same destination.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Route.Origin)
   */
  const lookup = (saved: typeof identity.Type) =>
    ec2.describeRouteTables({ RouteTableIds: [saved.RouteTableId] }).pipe(
      Effect.map(({ RouteTables }) =>
        Arr.findFirst(
          Arr.head(RouteTables ?? []).pipe(
            Option.map(({ Routes }) => Routes ?? []),
            Option.getOrElse(() => []),
          ),
          (route) =>
            route.Origin === "CreateRoute" &&
            Arr.some(
              destinationFields,
              (field) => route[field] === saved.CidrBlock,
            ),
        ).pipe(Option.map((route): RouteObservation => ({ ...saved, route }))),
      ),
      Effect.catchIf(missingRoute, () => Effect.succeedNone),
    );

  const lifecycle = yield* ResourceLifecycle.make(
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
        const observed: Readonly<Record<string, string | undefined>> =
          Struct.assign(route, { VpcEndpointId: route.GatewayId });

        return (
          route.State === "active" &&
          Record.every<string, string | undefined>(
            targets,
            (target, key) => target === observed[key],
          )
        );
      });

  const submit = Effect.fn("Route.submit")(function* (node: ResourceNode) {
    const { saved, destination, targets } = yield* prepare(node);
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

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: identity,
        configure: (node) =>
          prepare(node).pipe(Effect.map(({ targets }) => accepts(targets))),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: lifecycle.update((node) =>
        prepare(node).pipe(
          Effect.flatMap(({ destination, targets }) =>
            ec2
              .replaceRoute(Struct.assign(destination, targets))
              .pipe(Effect.map(() => accepts(targets))),
          ),
        ),
      ),
      Destroy: lifecycle.remove(
        (_, node) =>
          prepare(node).pipe(
            Effect.flatMap(({ destination }) => ec2.deleteRoute(destination)),
            Effect.catchIf(missingRoute, () => Effect.void),
          ),
        {},
      ),
    }),
  );
});
