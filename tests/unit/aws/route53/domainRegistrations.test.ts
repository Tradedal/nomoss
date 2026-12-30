import { assert, it } from "@effect/vitest";
import { DomainAcquisition, DomainRegistrations } from "@nomoss/aws-provider";
import { adoptRegisteredDomainHostedZone } from "@nomoss/aws-provider/adoption";
import { AWSRegisteredDomain } from "@nomoss/aws-provider/resources/route53domains/registereddomain";
import {
  makeGetHostedZone,
  makeListTagsForResource,
} from "@nomoss/aws-sdk/route-53";
import { Effect, FileSystem, Layer, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateSchema } from "../../../../src/core/state/resourceState.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsKeychainTestLayer,
  awsResourceTestLayer,
  awsServiceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const selection = { account: "123456789012", domainName: "EXAMPLE.TEST." };

const testLayer = DomainRegistrations.layer.pipe(
  Layer.provideMerge(awsResourceTestLayer),
);
const acquisitionLayer = DomainAcquisition.layer.pipe(
  Layer.provideMerge(awsServiceTestLayer),
);

const contact = { FirstName: "PrivateRegistrant", LastName: "Operator" };
const declareRegistration = () =>
  AWSRegisteredDomain({
    logicalId: "Site",
    retainOnDelete: true,
    props: {
      ExpectedAccountId: selection.account,
      DomainName: "example.test",
      Authorization: "register-domain",
      Consent: { MaxPrice: 17, Currency: "USD" },
      DurationInYears: 1,
      AutoRenew: false,
      RegistrantContact: contact,
      TechContact: contact,
      AdminContact: contact,
    },
  }).pipe(Effect.map((domain) => () => domain.OperationId));

it.effect(
  "The stack buys a domain once and saves its receipt without exposing the account or contact",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const stack = yield* stacks.Stack("domain", declareRegistration());
      const review = yield* stacks.planPrepared(stack);

      assert.strictEqual(review.plan.createOrUpdate[0]?.[0]?._tag, "Create");
      assert.strictEqual(yield* aws.route53Domains.registrationRequests, 0);

      const result = yield* stacks
        .applyPrepared(review)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      assert.strictEqual(result.outputs, "operation-example");

      const store = yield* ResourceStateStore;
      const saved = yield* store.readSavedStates("domain");
      const document = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.Array(ResourceStateSchema)),
      )(saved);

      assert.include(document, "operation-example");
      assert.notInclude(document, selection.account);
      assert.notInclude(document, contact.FirstName);

      assert.isFalse((yield* stacks.apply(stack)).applied);
      yield* stacks.destroy(stack);
      assert.strictEqual(yield* aws.route53Domains.registrationRequests, 1);
    }).pipe(Effect.provide(awsKeychainTestLayer)),
);

it.effect(
  "A retry after a lost registration response requires operator review",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const stack = yield* stacks.Stack("domain", declareRegistration());
      yield* aws.route53Domains.loseRegistrationReply;

      yield* stacks
        .apply(stack)
        .pipe(Effect.flip, Effect.raceFirst(advanceAwsFixtureClock));
      const failure = yield* stacks.apply(stack).pipe(Effect.flip);

      assert.match(failure.message, /operation history/);
      assert.strictEqual(yield* aws.route53Domains.registrationRequests, 1);
    }).pipe(Effect.provide(awsKeychainTestLayer)),
);

const declareZone = (
  input: Parameters<typeof adoptRegisteredDomainHostedZone>[0],
) =>
  adoptRegisteredDomainHostedZone(input).pipe(
    Effect.map((zone) => () => zone.Id),
  );

it.effect(
  "The stack adopts the registrar's public zone and retains its DNS on removal",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const registrations = yield* DomainRegistrations;
      const aws = yield* AwsResponseFixture;
      const state = yield* ResourceStateStore;
      const getHostedZone = yield* makeGetHostedZone();

      yield* aws.route53Domains.delayHostedZone;
      const registrarZone = yield* registrations
        .waitForHostedZone({
          ...selection,
          operationId: "operation-example",
        })
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));

      const stack = yield* stacks.Stack(
        "registered-site",
        declareZone({
          ...registrarZone,
          logicalId: "PublicDns",
          operationId: "operation-example",
        }),
      );

      const applied = yield* stacks.apply(stack);
      assert.strictEqual(applied.outputs, "ZMATCH");
      assert.isFalse((yield* stacks.apply(stack)).applied);

      yield* stacks.destroy(stack);
      assert.isEmpty(yield* state.loadResources("registered-site"));

      const retained = yield* getHostedZone({ Id: "ZMATCH" });
      assert.strictEqual(retained.HostedZone.Name, "example.test.");
      assert.lengthOf(retained.DelegationSet?.NameServers ?? [], 4);
      assert.strictEqual((yield* stacks.apply(stack)).outputs, "ZMATCH");
      assert.strictEqual(yield* aws.route53Domains.registrationRequests, 0);
    }).pipe(Effect.provide(testLayer)),
);

it.effect(
  "A stack refuses to claim DNS when two public zones have the registrar's delegation",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const listTags = yield* makeListTagsForResource();
      yield* aws.route53Domains.setAmbiguous(true);

      const stack = yield* stacks.Stack(
        "ambiguous-site",
        declareZone({
          ...selection,
          logicalId: "PublicDns",
          hostedZoneId: "ZMATCH",
        }),
      );

      const failure = yield* stacks.apply(stack).pipe(Effect.flip);
      assert.match(failure.message, /Several public hosted zones match/);
      const { ResourceTagSet } = yield* listTags({
        ResourceType: "hostedzone",
        ResourceId: "ZMATCH",
      });
      assert.isEmpty(ResourceTagSet.Tags ?? []);
    }).pipe(Effect.provide(testLayer)),
);

it.effect(
  "A second stack cannot claim DNS already adopted by another stack",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const listTags = yield* makeListTagsForResource();
      const declare = (name: string) =>
        stacks.Stack(
          name,
          declareZone({
            ...selection,
            logicalId: "PublicDns",
            hostedZoneId: "ZMATCH",
          }),
        );

      const owner = yield* declare("dns-owner");
      yield* stacks.apply(owner);

      const competing = yield* declare("dns-claim");
      const failure = yield* stacks.apply(competing).pipe(Effect.flip);
      assert.match(
        failure.message,
        /already belongs to another stack resource/,
      );
      assert.strictEqual((yield* stacks.apply(owner)).outputs, "ZMATCH");

      yield* stacks.destroy(owner);
      const retained = yield* stacks.apply(competing).pipe(Effect.flip);
      assert.match(
        retained.message,
        /already carries another Nomoss ownership claim/,
      );
      const { ResourceTagSet } = yield* listTags({
        ResourceType: "hostedzone",
        ResourceId: "ZMATCH",
      });
      assert.includeDeepMembers(
        [...(ResourceTagSet.Tags ?? [])],
        [{ Key: "nomoss:stack", Value: "dns-owner" }],
      );
    }).pipe(Effect.provide(testLayer)),
);

it.effect(
  "An uncertain registration submission cannot make a second purchase",
  () =>
    Effect.gen(function* () {
      const acquisition = yield* DomainAcquisition;
      const aws = yield* AwsResponseFixture;
      const fs = yield* FileSystem.FileSystem;
      const random = yield* SecureRandom.SecureRandom;
      const id = yield* random.uuidV4();
      const domainName = `${id}.test`;
      const journal = `.nomoss/route53-domains/${selection.account}/${domainName}`;
      yield* Effect.addFinalizer(() =>
        fs.remove(journal, { force: true, recursive: true }).pipe(Effect.orDie),
      );
      const contact = { FirstName: "Fixture", LastName: "Operator" };

      const authorized = {
        ...selection,
        domainName,
        authorization: "register-domain" as const,
        request: {
          DomainName: domainName,
          DurationInYears: 1,
          Consent: { MaxPrice: 20, Currency: "USD" },
          AutoRenew: false,
          AdminContact: contact,
          RegistrantContact: contact,
          TechContact: contact,
        },
      };
      yield* aws.route53Domains.loseRegistrationReply;

      const rejected = yield* acquisition
        .acquire(authorized)
        .pipe(Effect.flip, Effect.raceFirst(advanceAwsFixtureClock));
      assert.match(rejected.message, /did not return a usable receipt/);
      const retry = yield* acquisition.acquire(authorized).pipe(Effect.flip);

      assert.match(retry.message, /submission is already recorded/);
      assert.strictEqual(yield* aws.route53Domains.registrationRequests, 1);
    }).pipe(Effect.scoped, Effect.provide(acquisitionLayer)),
);
