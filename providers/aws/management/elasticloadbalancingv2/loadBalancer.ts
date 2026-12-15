import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import {
  CreateLoadBalancerInput,
  type DescribeLoadBalancerAttributesOutput,
  LoadBalancer,
  SetSecurityGroupsInput,
  type TagDescription,
} from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Predicate,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import type { PlanDecision } from "nomoss/core/resource/lifecycle";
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
  AWSLoadBalancerOutputsSchema,
  AWSLoadBalancerRequestSchema,
} from "../../generated/resources/elasticloadbalancingv2/loadbalancer.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { makeAwsResourceName } from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  LoadBalancerArn: AwsArn.pipe(Schema.brand("AwsLoadBalancerArn")),
});
const declared = AWSLoadBalancerRequestSchema.fields;
const tagSet = declared.Tags.schema;
const attribute = declared.LoadBalancerAttributes.schema.value.mapFields(
  ({ Key, Value }) => ({
    Key: Schema.requiredKey(Key),
    Value: Schema.requiredKey(Value),
  }),
);
const attributes = Schema.Array(attribute);
const observation = identity.pipe(
  Schema.fieldsAssign({
    loadBalancer: Schema.optionalKey(Schema.toType(LoadBalancer)),
    LoadBalancerFullName: Schema.requiredKey(
      AWSLoadBalancerOutputsSchema.fields.LoadBalancerFullName,
    ),
    Attributes: Schema.optionalKey(attributes),
    Tags: Schema.optionalKey(tagSet),
  }),
);
const loadBalancerMissing = AwsServiceError.hasCode(
  "LoadBalancerNotFound",
  "LoadBalancerNotFoundException",
);
const names = (items: ReadonlyArray<string>) => Arr.sort(items, Order.String);
const decodeCreate = Schema.decodeUnknownEffect(
  Schema.toType(CreateLoadBalancerInput),
);
const decodeObservation = Schema.decodeUnknownEffect(observation);

class LoadBalancerUpdateRequiresValue extends Data.TaggedError(
  "LoadBalancerUpdateRequiresValue",
)<{ readonly message: string }> {}

class LoadBalancerProvisioningFailed extends Data.TaggedError(
  "LoadBalancerProvisioningFailed",
)<{ readonly message: string }> {}

const matchesSubnets = (
  request: CreateLoadBalancerInput,
  actual: LoadBalancer,
) => {
  const zones = actual.AvailabilityZones ?? [];
  const selected = names(
    Arr.getSomes(zones.map(({ SubnetId }) => Option.fromUndefinedOr(SubnetId))),
  );
  const requested =
    request.Subnets ??
    Arr.getSomes(
      (request.SubnetMappings ?? []).map(({ SubnetId }) =>
        Option.fromUndefinedOr(SubnetId),
      ),
    );

  return (
    Equal.equals(selected, names(requested)) &&
    (request.SubnetMappings ?? []).every(
      ({
        SubnetId,
        AllocationId,
        PrivateIPv4Address,
        IPv6Address,
        SourceNatIpv6Prefix,
      }) =>
        zones.some(
          (zone) =>
            zone.SubnetId === SubnetId &&
            (SourceNatIpv6Prefix === undefined ||
              zone.SourceNatIpv6Prefixes?.includes(SourceNatIpv6Prefix)) &&
            ((AllocationId === undefined &&
              PrivateIPv4Address === undefined &&
              IPv6Address === undefined) ||
              zone.LoadBalancerAddresses?.some(
                (address) =>
                  (AllocationId === undefined ||
                    address.AllocationId === AllocationId) &&
                  (PrivateIPv4Address === undefined ||
                    address.PrivateIPv4Address === PrivateIPv4Address) &&
                  (IPv6Address === undefined ||
                    address.IPv6Address === IPv6Address),
              )),
        ),
    )
  );
};

/**
 * Listeners and DNS records can keep their load balancer's ARN and DNS name
 * while a stack changes the balancer's subnets or request handling settings.
 * AWS assigns the ARN before the load balancer becomes active. The stack
 * keeps that identity if applying later settings is interrupted.
 *
 * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (CreateLoadBalancer, SetSubnets, and ModifyLoadBalancerAttributes)
 */
export class LoadBalancerPolicy extends Context.Service<LoadBalancerPolicy>()(
  "@nomoss/aws-provider/management/elasticloadbalancingv2/loadBalancer/LoadBalancerPolicy",
  {
    make: Effect.gen(function* () {
      const elb = yield* makeElasticLoadBalancingV2Client;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tagsService = yield* AwsResourceTags;
      const entries = yield* AwsResourceEntries;
      const tags = tagsService.forResource({
        declared: tagSet,
        observed: tagSet,
        key: ({ Key }) => Key,
        equivalent: (left, right) => (left.Value ?? "") === (right.Value ?? ""),
      });
      const attributeEntries = entries.forEntries(
        "LoadBalancerAttributes",
        ({ Key }: typeof attribute.Type) => Key,
        Equal.equals,
      );
      const observationFrom = Effect.fnUntraced(function* (
        loadBalancer: LoadBalancer,
        Attributes: DescribeLoadBalancerAttributesOutput["Attributes"],
        Tags: TagDescription["Tags"],
      ) {
        const arn = yield* Schema.decodeUnknownEffect(AwsArnFromString)(
          loadBalancer.LoadBalancerArn,
        );
        return yield* decodeObservation(
          Record.filter(
            {
              Attributes,
              Tags,
              LoadBalancerArn: loadBalancer.LoadBalancerArn,
              LoadBalancerFullName: Str.replace(
                /^loadbalancer\//,
                "",
              )(arn.resource),
              loadBalancer,
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ LoadBalancerArn }) =>
            elb
              .describeLoadBalancers({ LoadBalancerArns: [LoadBalancerArn] })
              .pipe(
                Effect.flatMap(({ LoadBalancers }) =>
                  Arr.head(LoadBalancers ?? []).pipe(
                    Option.map(
                      Effect.fnUntraced(function* (loadBalancer) {
                        const { Attributes } =
                          yield* elb.describeLoadBalancerAttributes({
                            LoadBalancerArn,
                          });
                        const { TagDescriptions } = yield* elb.describeTags({
                          ResourceArns: [LoadBalancerArn],
                        });
                        const found = TagDescriptions?.find(
                          ({ ResourceArn }) => ResourceArn === LoadBalancerArn,
                        );

                        return yield* observationFrom(
                          loadBalancer,
                          Attributes,
                          found?.Tags ?? [],
                        );
                      }),
                    ),
                    Effect.transposeOption,
                  ),
                ),
                Effect.catchIf(loadBalancerMissing, () => Effect.succeedNone),
              ),
          projectOutputs: ({
            LoadBalancerArn,
            LoadBalancerFullName,
            loadBalancer,
          }) =>
            Record.filter(
              {
                LoadBalancerArn,
                LoadBalancerFullName,
                DNSName: loadBalancer?.DNSName,
                LoadBalancerName: loadBalancer?.LoadBalancerName,
                CanonicalHostedZoneID: loadBalancer?.CanonicalHostedZoneId,
              },
              Predicate.isNotUndefined,
            ),
          ownership: {
            matches: (saved, seen) =>
              saved.LoadBalancerArn === seen.LoadBalancerArn,
            onMismatch: ({ LoadBalancerArn }) =>
              new ResourceIdentityMismatch({
                property: "LoadBalancerArn",
                expected: LoadBalancerArn,
                actual: null,
              }),
          },
          confirmationFailure: ({ loadBalancer }) =>
            Option.fromUndefinedOr(loadBalancer?.State).pipe(
              Option.filter(({ Code }) => Code === "failed"),
              Option.map(
                ({ Reason }) =>
                  new LoadBalancerProvisioningFailed({
                    message: Reason ?? "The load balancer failed to provision.",
                  }),
              ),
            ),
        },
        "20 minutes",
      );

      const prepare = Effect.fn("LoadBalancerPolicy.prepare")(function* (
        node: ResourceNode,
        previous?: ResourceNode,
      ) {
        const next = yield* model.decodeProps(
          node,
          AWSLoadBalancerRequestSchema,
        );
        const prior = yield* Option.map(
          Option.fromUndefinedOr(previous),
          (saved) => model.decodeProps(saved, AWSLoadBalancerRequestSchema),
        ).pipe(Effect.transposeOption, Effect.map(Option.getOrUndefined));
        const Name = yield* Option.fromUndefinedOr(next.Name).pipe(
          Option.map(Effect.succeed),
          Option.getOrElse(() =>
            nameFor(node).pipe(Effect.map(Str.takeLeft(32))),
          ),
        );
        const ownedTags = yield* tags.prepare(next.Tags ?? []);
        const priorTags = yield* tags.prepare(prior?.Tags ?? []);
        const decodeAttributes = Schema.decodeUnknownEffect(attributes);
        const ownedAttributes = yield* decodeAttributes(
          next.LoadBalancerAttributes ?? [],
        ).pipe(Effect.flatMap(attributeEntries.prepare));
        const priorAttributes = yield* decodeAttributes(
          prior?.LoadBalancerAttributes ?? [],
        ).pipe(Effect.flatMap(attributeEntries.prepare));
        const withdrawnAttributes = attributeEntries.compare(
          ownedAttributes,
          priorAttributes,
        ).withdrawn;
        yield* new LoadBalancerUpdateRequiresValue({
          message: `Specify a value for each previously managed load balancer attribute: ${withdrawnAttributes.map(({ Key }) => Key).join(", ")}.`,
        }).pipe(
          Effect.when(
            Effect.succeed(Arr.isReadonlyArrayNonEmpty(withdrawnAttributes)),
          ),
        );
        const removedSecurityGroups =
          prior?.SecurityGroups !== undefined &&
          next.SecurityGroups === undefined;
        yield* new LoadBalancerUpdateRequiresValue({
          message:
            "Specify the security groups to associate before removing the load balancer's existing selection.",
        }).pipe(Effect.when(Effect.succeed(removedSecurityGroups)));

        const request = yield* decodeCreate(
          Record.filter<string, unknown>(
            {
              ...next,
              Name,
              IpAddressType:
                next.IpAddressType ??
                Option.getOrUndefined(
                  Option.map(
                    Option.fromUndefinedOr(prior?.IpAddressType),
                    () => "ipv4",
                  ),
                ),
              EnablePrefixForIpv6SourceNat:
                next.EnablePrefixForIpv6SourceNat ??
                Option.getOrUndefined(
                  Option.map(
                    Option.fromUndefinedOr(prior?.EnablePrefixForIpv6SourceNat),
                    () => "off",
                  ),
                ),
              IpamPools: Option.getOrUndefined(
                Option.map(
                  Option.fromUndefinedOr(next.Ipv4IpamPoolId),
                  (Ipv4IpamPoolId) => ({ Ipv4IpamPoolId }),
                ),
              ),
              Tags: Option.getOrUndefined(
                Option.liftPredicate(
                  Record.values(ownedTags),
                  Arr.isReadonlyArrayNonEmpty,
                ),
              ),
            },
            Predicate.isNotUndefined,
          ),
        );
        const EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic =
          next.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic ??
          Option.getOrUndefined(
            Option.map(
              Option.fromUndefinedOr(
                prior?.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
              ),
              () => "on",
            ),
          );

        return {
          request,
          attributes: Record.values(ownedAttributes),
          tags: tags.reconcile(ownedTags, priorTags),
          EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
          managesPool:
            next.Ipv4IpamPoolId !== undefined ||
            prior?.Ipv4IpamPoolId !== undefined,
          capacity: next.MinimumLoadBalancerCapacity,
          managesCapacity:
            next.MinimumLoadBalancerCapacity !== undefined ||
            prior?.MinimumLoadBalancerCapacity !== undefined,
          waitForCapacity:
            next.EnableCapacityReservationProvisionStabilize ?? false,
        };
      });

      /**
       * A separate capacity reservation may still be provisioning after the
       * load balancer accepts traffic. A declaration can require the stack
       * to wait until AWS provisions the requested reservation.
       *
       * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (DescribeCapacityReservation)
       */
      const capacityReady = (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        LoadBalancerArn: AwsArn,
      ) =>
        elb.describeCapacityReservation({ LoadBalancerArn }).pipe(
          Effect.flatMap(
            ({ CapacityReservationState, MinimumLoadBalancerCapacity }) => {
              const zones = CapacityReservationState ?? [];
              const reserved = MinimumLoadBalancerCapacity?.CapacityUnits ?? 0;
              const failure = zones.find(
                ({ State }) => State?.Code === "failed",
              );
              return Option.match(Option.fromUndefinedOr(failure), {
                onNone: () =>
                  Effect.succeed(
                    reserved === (desired.capacity?.CapacityUnits ?? 0) &&
                      zones.every(({ State }) => State?.Code === "provisioned"),
                  ),
                onSome: ({ State }) =>
                  Effect.fail(
                    new LoadBalancerProvisioningFailed({
                      message:
                        State?.Reason ??
                        "The load balancer capacity reservation failed.",
                    }),
                  ),
              });
            },
          ),
          Effect.when(
            Effect.succeed(desired.managesCapacity && desired.waitForCapacity),
          ),
          Effect.map(Option.getOrElse(() => true)),
        );
      const matches = (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: typeof observation.Type,
      ) => {
        const { request } = desired;
        const actual = seen.loadBalancer;

        return (
          actual?.State?.Code === "active" &&
          matchesSubnets(request, actual) &&
          (request.IpAddressType === undefined ||
            request.IpAddressType === actual.IpAddressType) &&
          (request.EnablePrefixForIpv6SourceNat === undefined ||
            request.EnablePrefixForIpv6SourceNat ===
              actual.EnablePrefixForIpv6SourceNat) &&
          (!desired.managesPool ||
            request.IpamPools?.Ipv4IpamPoolId ===
              actual.IpamPools?.Ipv4IpamPoolId) &&
          (request.SecurityGroups === undefined ||
            Equal.equals(
              names(request.SecurityGroups),
              names(actual.SecurityGroups ?? []),
            )) &&
          (desired.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic ===
            undefined ||
            desired.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic ===
              actual.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic) &&
          desired.attributes.every((expected) =>
            seen.Attributes?.some((attribute) =>
              Equal.equals(expected, attribute),
            ),
          ) &&
          desired.tags.matches(seen.Tags ?? [])
        );
      };
      /**
       * SetSubnets replaces the availability zone selection and can apply
       * the address type with it. When the subnets stay the same, the stack
       * can change the address type without submitting a subnet update.
       *
       * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (SetSubnets and SetIpAddressType)
       */
      const configure = Effect.fnUntraced(function* (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: typeof observation.Type,
      ) {
        const {
          request,
          EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
        } = desired;
        const { LoadBalancerArn } = seen;
        const actual = yield* Effect.fromNullishOr(seen.loadBalancer);
        const changeSubnets =
          !matchesSubnets(request, actual) ||
          (request.EnablePrefixForIpv6SourceNat !== undefined &&
            request.EnablePrefixForIpv6SourceNat !==
              actual.EnablePrefixForIpv6SourceNat);
        const changeIpAddressType =
          request.IpAddressType !== undefined &&
          request.IpAddressType !== actual.IpAddressType;
        const changePool =
          desired.managesPool &&
          request.IpamPools?.Ipv4IpamPoolId !==
            actual.IpamPools?.Ipv4IpamPoolId;
        const changeGroups =
          request.SecurityGroups !== undefined &&
          !Equal.equals(
            names(request.SecurityGroups),
            names(actual.SecurityGroups ?? []),
          );
        const changePrivateLink =
          EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic !== undefined &&
          EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic !==
            actual.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic;

        yield* elb
          .setSubnets(
            Struct.assign(
              Struct.pick(request, [
                "Subnets",
                "SubnetMappings",
                "IpAddressType",
                "EnablePrefixForIpv6SourceNat",
              ]),
              { LoadBalancerArn },
            ),
          )
          .pipe(Effect.when(Effect.succeed(changeSubnets)));
        yield* Effect.fromNullishOr(request.IpAddressType).pipe(
          Effect.flatMap((IpAddressType) =>
            elb.setIpAddressType({ LoadBalancerArn, IpAddressType }),
          ),
          Effect.when(Effect.succeed(!changeSubnets && changeIpAddressType)),
        );
        yield* Option.match(Option.fromUndefinedOr(request.IpamPools), {
          onNone: () =>
            elb.modifyIpPools({ LoadBalancerArn, RemoveIpamPools: ["ipv4"] }),
          onSome: (IpamPools) =>
            elb.modifyIpPools({ LoadBalancerArn, IpamPools }),
        }).pipe(Effect.when(Effect.succeed(changePool)));
        yield* Schema.decodeUnknownEffect(
          Schema.toType(SetSecurityGroupsInput),
        )(
          Record.filter(
            {
              LoadBalancerArn,
              SecurityGroups:
                request.SecurityGroups ?? actual.SecurityGroups ?? [],
              EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
            },
            Predicate.isNotUndefined,
          ),
        ).pipe(
          Effect.flatMap(elb.setSecurityGroups),
          Effect.when(Effect.succeed(changeGroups || changePrivateLink)),
        );

        const changedAttributes = desired.attributes.filter(
          (expected) =>
            !seen.Attributes?.some((attribute) =>
              Equal.equals(expected, attribute),
            ),
        );
        yield* elb
          .modifyLoadBalancerAttributes({
            LoadBalancerArn,
            Attributes: changedAttributes,
          })
          .pipe(Effect.when(Effect.succeed(changedAttributes.length > 0)));
        const desiredCapacity = desired.capacity?.CapacityUnits ?? 0;
        const capacityChanged = yield* elb
          .describeCapacityReservation({ LoadBalancerArn })
          .pipe(
            Effect.map(
              ({ MinimumLoadBalancerCapacity }) =>
                (MinimumLoadBalancerCapacity?.CapacityUnits ?? 0) !==
                desiredCapacity,
            ),
            Effect.when(Effect.succeed(desired.managesCapacity)),
            Effect.map(Option.getOrElse(() => false)),
          );
        yield* Option.match(Option.fromUndefinedOr(desired.capacity), {
          onNone: () =>
            elb.modifyCapacityReservation({
              LoadBalancerArn,
              ResetCapacityReservation: true,
            }),
          onSome: (MinimumLoadBalancerCapacity) =>
            elb.modifyCapacityReservation({
              LoadBalancerArn,
              MinimumLoadBalancerCapacity,
            }),
        }).pipe(Effect.when(Effect.succeed(capacityChanged)));

        yield* Effect.succeed(seen.Tags ?? []).pipe(
          desired.tags.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  elb.removeTags({
                    ResourceArns: [LoadBalancerArn],
                    TagKeys: tags.map(({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  elb.addTags({ ResourceArns: [LoadBalancerArn], Tags: tags }),
              }),
            ),
          ),
        );
      });

      const create = Effect.fn("LoadBalancerPolicy.create")(function* ({
        node,
      }: Extract<PlanDecision, { _tag: "Create" }>) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          elb.createLoadBalancer(desired.request).pipe(
            Effect.flatMap(({ LoadBalancers }) =>
              Effect.fromOption(Arr.head(LoadBalancers ?? [])),
            ),
            Effect.flatMap((balancer) =>
              observationFrom(balancer, undefined, desired.request.Tags),
            ),
          ),
          { checkpoint: observation },
        );
        yield* configure(desired, observed.outputs);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          Stream.filterEffect(({ outputs }) =>
            capacityReady(desired, outputs.LoadBalancerArn),
          ),
          lifecycle.confirmCreated,
        );
      });
      const update = Effect.fn("LoadBalancerPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node, current).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const saved = yield* lifecycle.readForUpdate(current);
        yield* configure(desired, saved);

        const changes = yield* lifecycle.observeUpdate(node, current.outputs);
        return yield* changes.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          Stream.filterEffect(({ outputs }) =>
            capacityReady(desired, outputs.LoadBalancerArn),
          ),
          lifecycle.confirmUpdate,
        );
      });
      const destroy = lifecycle.remove(({ identity, observed, node }) =>
        Effect.gen(function* () {
          const { LoadBalancerArn } = identity;
          const desired = yield* model.decodeProps(
            node,
            AWSLoadBalancerRequestSchema,
          );
          const owned = desired.LoadBalancerAttributes?.some(
            ({ Key, Value }) =>
              Key === "deletion_protection.enabled" && Value === "true",
          );
          const protectedFromDeletion = observed.Attributes?.some(
            ({ Key, Value }) =>
              Key === "deletion_protection.enabled" && Value === "true",
          );
          yield* elb
            .modifyLoadBalancerAttributes({
              LoadBalancerArn,
              Attributes: [
                { Key: "deletion_protection.enabled", Value: "false" },
              ],
            })
            .pipe(
              Effect.when(
                Effect.succeed(
                  owned === true && protectedFromDeletion === true,
                ),
              ),
            );
          yield* elb
            .deleteLoadBalancer({ LoadBalancerArn })
            .pipe(Effect.catchIf(loadBalancerMissing, () => Effect.void));
        }),
      );
      const execute = Effect.fn("LoadBalancerPolicy.execute")(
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
    LoadBalancerPolicy,
    LoadBalancerPolicy.make,
  );
}
