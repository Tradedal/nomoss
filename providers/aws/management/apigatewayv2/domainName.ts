import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateDomainNameRequest,
  GetDomainNameResponseContent,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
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
import { AWSDomainNameRequestSchema } from "../../generated/resources/apigatewayv2/domainname.js";
import { GatewayTags } from "./tags.js";

const identity = Schema.Struct({ DomainName: Schema.NonEmptyString });

const outputs = identity.mapFields(
  Struct.assign({
    RegionalDomainName: Schema.optionalKey(Schema.NonEmptyString),
    RegionalHostedZoneId: Schema.optionalKey(Schema.NonEmptyString),
    DomainNameArn: Schema.optionalKey(AwsArn),
  }),
);

const observation = outputs.mapFields(
  Struct.assign({
    Configuration: Schema.optionalKey(GetDomainNameResponseContent),
  }),
);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const absent = AwsServiceError.hasCode("NotFoundException");
const defined = Record.filter(Predicate.isNotUndefined);

const regional = (value: GetDomainNameResponseContent) =>
  value.domainNameConfigurations?.find(
    ({ endpointType }) => endpointType === "REGIONAL",
  );

/**
 * A custom domain can exist before API Gateway makes it available. Alias
 * records and mappings receive the domain only after the requested
 * configuration is active.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetDomainName and DomainNameStatus)
 */
export class GatewayDomainNamePolicy extends Context.Service<GatewayDomainNamePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/domainName/GatewayDomainNamePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const tags = yield* GatewayTags;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;

      const reveal = (Configuration: GetDomainNameResponseContent) => {
        const address = regional(Configuration);

        return decodeObservation(
          defined({
            DomainName: Configuration.domainName,
            RegionalDomainName: address?.apiGatewayDomainName,
            RegionalHostedZoneId: address?.hostedZoneId,
            DomainNameArn: Configuration.domainNameArn,
            Configuration,
          }),
        );
      };

      const lookup = (key: typeof identity.Type) =>
        gateway.getDomainName(key).pipe(
          Effect.flatMap(reveal),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resourceLifecycle.forResource(
        { identity, lookup, projectOutputs: Struct.omit(["Configuration"]) },
        "5 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSDomainNameRequestSchema).pipe(
          Effect.map((props) =>
            defined({
              domainName: props.DomainName,
              domainNameConfigurations: props.DomainNameConfigurations?.map(
                Struct.renameKeys({
                  CertificateArn: "certificateArn",
                  CertificateName: "certificateName",
                  EndpointType: "endpointType",
                  IpAddressType: "ipAddressType",
                  OwnershipVerificationCertificateArn:
                    "ownershipVerificationCertificateArn",
                  SecurityPolicy: "securityPolicy",
                }),
              ),
              mutualTlsAuthentication: Option.fromUndefinedOr(
                props.MutualTlsAuthentication,
              ).pipe(
                Option.map(
                  Struct.renameKeys({
                    TruststoreUri: "truststoreUri",
                    TruststoreVersion: "truststoreVersion",
                  }),
                ),
                Option.getOrUndefined,
              ),
              routingMode: props.RoutingMode,
              tags: props.Tags,
            }),
          ),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateDomainNameRequest)),
        );

      const matches = (
        desired: CreateDomainNameRequest,
        observed: typeof observation.Type,
      ) => {
        const configuration = observed.Configuration;
        const addresses = configuration?.domainNameConfigurations ?? [];

        const available =
          addresses.length > 0 &&
          addresses.every(
            ({ domainNameStatus }) => domainNameStatus === "AVAILABLE",
          );

        const requested = (desired.domainNameConfigurations ?? []).every(
          (want) =>
            addresses.some((actual) =>
              Struct.keys(want).every((key) =>
                Equal.equals(actual[key], want[key]),
              ),
            ),
        );

        return (
          available &&
          requested &&
          (desired.routingMode === undefined ||
            desired.routingMode === configuration?.routingMode) &&
          desired.mutualTlsAuthentication?.truststoreUri ===
            configuration?.mutualTlsAuthentication?.truststoreUri
        );
      };

      const create = Effect.fn("GatewayDomainName.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed } = yield* lifecycle.create(
          node,
          gateway.createDomainName(desired).pipe(Effect.flatMap(reveal)),
          {
            checkpoint: observation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayDomainName.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous, live } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
          live: lifecycle.readForUpdate(current),
        });
        const { DomainName } = live;

        yield* gateway
          .updateDomainName({
            DomainName,
            domainNameConfigurations: desired.domainNameConfigurations,
            mutualTlsAuthentication: desired.mutualTlsAuthentication,
            routingMode: desired.routingMode,
          })
          .pipe(Effect.when(Effect.succeed(!matches(desired, live))));

        const confirmTags = yield* Effect.fromNullishOr(
          live.DomainNameArn,
        ).pipe(
          Effect.flatMap((arn) =>
            tags.reconcile(arn, desired.tags, previous.tags),
          ),
          Effect.when(
            Effect.succeed(
              desired.tags !== undefined || previous.tags !== undefined,
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          Stream.filterEffect(() =>
            Option.match(confirmTags, {
              onNone: () => Effect.succeed(true),
              onSome: ({ confirm }) => confirm(),
            }),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deleteDomainName(identity)
          .pipe(Effect.catchIf(absent, () => Effect.void)),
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
    GatewayDomainNamePolicy,
    GatewayDomainNamePolicy.make,
  ).pipe(Layer.provide(GatewayTags.layer));
}
