import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import * as Api from "@nomoss/aws-sdk/rds/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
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
import { AWSDBProxyRequestSchema } from "../../generated/resources/rds/dbproxy.js";
import { AWSDBProxyEndpointRequestSchema } from "../../generated/resources/rds/dbproxyendpoint.js";
import { containsSettings } from "../resourceRequest.js";
import { rdsResourceTags, rdsTags } from "./resourceTags.js";

const proxyIdentity = Schema.Struct({
  DBProxyName: Api.DBProxyName.pipe(Schema.brand("AwsDbProxyName")),
  DBProxyArn: AwsArn,
});
const addressIdentity = Schema.Struct({
  DBProxyEndpointName: Api.DBProxyEndpointName.pipe(
    Schema.brand("AwsDbProxyEndpointName"),
  ),
  DBProxyEndpointArn: AwsArn,
});

const missingProxy = AwsServiceError.hasCode("DBProxyNotFoundFault");
const missingAddress = AwsServiceError.hasCode("DBProxyEndpointNotFoundFault");
const proxyObservation = proxyIdentity.pipe(
  Schema.fieldsAssign({
    proxy: Schema.optionalKey(Schema.toType(Api.DBProxy)),
    Tags: Schema.optionalKey(Schema.toType(rdsTags)),
  }),
);
const addressObservation = addressIdentity.pipe(
  Schema.fieldsAssign({
    address: Schema.optionalKey(Schema.toType(Api.DBProxyEndpoint)),
    Tags: Schema.optionalKey(Schema.toType(rdsTags)),
  }),
);

const decodeProxy = Schema.decodeUnknownEffect(proxyObservation);
const decodeAddress = Schema.decodeUnknownEffect(addressObservation);
const modifyProxy = Api.ModifyDBProxyRequest.mapFields((fields) => ({
  ...fields,
  Auth: Schema.toType(fields.Auth),
  SecurityGroups: Schema.toType(fields.SecurityGroups),
})).pipe(Schema.encodeKeys({ SecurityGroups: "VpcSecurityGroupIds" }));

class ProxyChangeRejected extends Data.TaggedError("ProxyChangeRejected")<{
  readonly message: string;
}> {}

const sameIds = (
  expected: ReadonlyArray<string> | undefined,
  actual: ReadonlyArray<string> | undefined,
) =>
  expected === undefined ||
  Equal.equals(
    Arr.sort(expected, Order.String),
    Arr.sort(actual ?? [], Order.String),
  );

const validateGroups = (
  previous: ReadonlyArray<string> | undefined,
  desired: ReadonlyArray<string> | undefined,
) =>
  Effect.fail(
    new ProxyChangeRejected({
      message:
        "Specify the VPC security groups that should replace the current groups.",
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(previous !== undefined && desired === undefined),
    ),
  );

/**
 * The RdsDbProxyPolicy service publishes a connection address once RDS
 * reports that the proxy is available. Changes to authentication and
 * security groups preserve the proxy ARN.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (CreateDBProxy, ModifyDBProxyRequest.SecurityGroups and DescribeDBProxies)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-rds/lib/proxy.ts (idleClientTimeout)
 */
export class RdsDbProxyPolicy extends Context.Service<RdsDbProxyPolicy>()(
  "@nomoss/aws-provider/management/rds/dbProxy/RdsDbProxyPolicy",
  {
    make: Effect.gen(function* () {
      const rds = yield* makeRDSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* rdsResourceTags;

      const observe = Effect.fnUntraced(function* (proxy: Api.DBProxy) {
        const id = yield* Schema.decodeUnknownEffect(proxyIdentity)(proxy);

        const Tags = yield* tags.read(id.DBProxyArn);

        return yield* decodeProxy({ ...id, proxy, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity: proxyIdentity,
          lookup: ({ DBProxyName }) =>
            rds.describeDBProxies({ DBProxyName }).pipe(
              Effect.map(({ DBProxies }) => Arr.head(DBProxies ?? [])),
              Effect.catchIf(missingProxy, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(proxyIdentity),
            onMismatch: ({ DBProxyArn }) =>
              new ResourceIdentityMismatch({
                property: "DBProxyArn",
                expected: DBProxyArn,
                actual: null,
              }),
          },
          projectOutputs: ({ DBProxyName, DBProxyArn, proxy }) =>
            Record.filter(
              {
                DBProxyName,
                DBProxyArn,
                VpcId: proxy?.VpcId,
                Endpoint: proxy?.Endpoint,
              },
              Predicate.isNotUndefined,
            ),
        },
        "20 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(node, AWSDBProxyRequestSchema);

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSDBProxyRequestSchema),
          ),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior);

        yield* validateGroups(
          previous?.VpcSecurityGroupIds,
          props.VpcSecurityGroupIds,
        );

        const request = yield* Schema.decodeEffect(
          Schema.toType(Api.CreateDBProxyRequest),
        )({
          ...props,
          DebugLogging: props.DebugLogging ?? false,
          RequireTLS: props.RequireTLS ?? false,
          IdleClientTimeout: props.IdleClientTimeout ?? 1800,
          DefaultAuthScheme: props.DefaultAuthScheme ?? "NONE",
        });

        const settings = yield* Schema.decodeEffect(modifyProxy)({
          ...request,
          Auth: request.Auth ?? [],
        });

        const change = yield* tags.reconcile(request.Tags, previous?.Tags);

        return { request, settings, change };
      });

      return lifecycle.direct({
        checkpoint: proxyIdentity,
        prepare,
        create: ({ request }) =>
          rds
            .createDBProxy(request)
            .pipe(Effect.flatMap(({ DBProxy }) => decodeProxy(DBProxy))),
        update: ({ settings, change }, { DBProxyArn, Tags }) =>
          rds
            .modifyDBProxy(settings)
            .pipe(Effect.andThen(change.apply(DBProxyArn, Tags))),
        matches: ({ request, change }, { proxy, Tags }) => {
          const { VpcSubnetIds, VpcSecurityGroupIds, Auth, ...settings } =
            Struct.omit(request, ["Tags"]);

          const credentials = proxy?.Auth ?? [];
          const sameAuth =
            credentials.length === (Auth?.length ?? 0) &&
            (Auth ?? []).every((entry) =>
              credentials.some((actual) => containsSettings(entry, actual)),
            );

          return (
            proxy?.Status === "available" &&
            proxy.Endpoint !== undefined &&
            containsSettings(settings, proxy) &&
            sameAuth &&
            sameIds(VpcSubnetIds, proxy.VpcSubnetIds) &&
            sameIds(VpcSecurityGroupIds, proxy.VpcSecurityGroupIds) &&
            change.matches(Tags ?? [])
          );
        },
        destroy: ({ DBProxyName }, { proxy }) =>
          rds.deleteDBProxy({ DBProxyName }).pipe(
            Effect.catchIf(missingProxy, () => Effect.void),
            Effect.when(Effect.succeed(proxy?.Status !== "deleting")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(RdsDbProxyPolicy, RdsDbProxyPolicy.make);
}

/**
 * The RdsDbProxyEndpointPolicy service manages an additional connection
 * address. RDS owns the default address and removes it with its proxy.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DBProxyEndpoint.IsDefault, CreateDBProxyEndpoint, ModifyDBProxyEndpoint and DeleteDBProxyEndpoint)
 */
export class RdsDbProxyEndpointPolicy extends Context.Service<RdsDbProxyEndpointPolicy>()(
  "@nomoss/aws-provider/management/rds/dbProxy/RdsDbProxyEndpointPolicy",
  {
    make: Effect.gen(function* () {
      const rds = yield* makeRDSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* rdsResourceTags;

      const observe = Effect.fnUntraced(function* (
        address: Api.DBProxyEndpoint,
      ) {
        const id = yield* Schema.decodeUnknownEffect(addressIdentity)(address);

        const Tags = yield* tags.read(id.DBProxyEndpointArn);

        return yield* decodeAddress({ ...id, address, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity: addressIdentity,
          lookup: ({ DBProxyEndpointName }) =>
            rds.describeDBProxyEndpoints({ DBProxyEndpointName }).pipe(
              Effect.map(({ DBProxyEndpoints }) =>
                Arr.head(DBProxyEndpoints ?? []),
              ),
              Effect.catchIf(missingAddress, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: (id, live) =>
              Schema.toEquivalence(addressIdentity)(id, live) &&
              live.address?.IsDefault === false,
            onMismatch: ({ DBProxyEndpointArn }) =>
              new ResourceIdentityMismatch({
                property: "DBProxyEndpointArn",
                expected: DBProxyEndpointArn,
                actual: null,
              }),
          },
          projectOutputs: ({
            DBProxyEndpointName,
            DBProxyEndpointArn,
            address,
          }) =>
            Record.filter(
              {
                DBProxyEndpointName,
                DBProxyEndpointArn,
                VpcId: address?.VpcId,
                Endpoint: address?.Endpoint,
                IsDefault: address?.IsDefault,
              },
              Predicate.isNotUndefined,
            ),
        },
        "20 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSDBProxyEndpointRequestSchema,
        );

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSDBProxyEndpointRequestSchema),
          ),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior);

        yield* validateGroups(
          previous?.VpcSecurityGroupIds,
          props.VpcSecurityGroupIds,
        );

        const changesRole =
          previous !== undefined &&
          (previous.TargetRole ?? "READ_WRITE") !==
            (props.TargetRole ?? "READ_WRITE");

        yield* Effect.fail(
          new ProxyChangeRejected({
            message:
              "Declare a new connection address to change the target role.",
          }),
        ).pipe(Effect.when(Effect.succeed(changesRole)));

        const request = yield* Schema.decodeEffect(
          Schema.toType(Api.CreateDBProxyEndpointRequest),
        )(props);

        const settings = yield* Schema.decodeEffect(
          Schema.toType(Api.ModifyDBProxyEndpointRequest),
        )(request);

        const change = yield* tags.reconcile(request.Tags, previous?.Tags);

        return { request, settings, change };
      });

      return lifecycle.direct({
        checkpoint: addressIdentity,
        prepare,
        create: ({ request }) =>
          rds
            .createDBProxyEndpoint(request)
            .pipe(
              Effect.flatMap(({ DBProxyEndpoint }) =>
                decodeAddress(DBProxyEndpoint),
              ),
            ),
        update: ({ settings, change }, { DBProxyEndpointArn, Tags, address }) =>
          rds
            .modifyDBProxyEndpoint(settings)
            .pipe(
              Effect.when(
                Effect.succeed(
                  !sameIds(
                    settings.VpcSecurityGroupIds,
                    address?.VpcSecurityGroupIds,
                  ),
                ),
              ),
              Effect.andThen(change.apply(DBProxyEndpointArn, Tags)),
            ),
        matches: ({ request, change }, { address, Tags }) => {
          const { VpcSubnetIds, VpcSecurityGroupIds, ...settings } =
            Struct.omit(request, ["Tags"]);

          return (
            address?.Status === "available" &&
            address.Endpoint !== undefined &&
            containsSettings(settings, address) &&
            sameIds(VpcSubnetIds, address.VpcSubnetIds) &&
            sameIds(VpcSecurityGroupIds, address.VpcSecurityGroupIds) &&
            change.matches(Tags ?? [])
          );
        },
        destroy: ({ DBProxyEndpointName }, { address }) =>
          rds.deleteDBProxyEndpoint({ DBProxyEndpointName }).pipe(
            Effect.catchIf(missingAddress, () => Effect.void),
            Effect.when(Effect.succeed(address?.Status !== "deleting")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    RdsDbProxyEndpointPolicy,
    RdsDbProxyEndpointPolicy.make,
  );
}
