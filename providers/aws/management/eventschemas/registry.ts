import { makeSchemasClient } from "@nomoss/aws-sdk/schemas";
import {
  CreateRegistryRequest,
  GetResourcePolicyResponseContent,
} from "@nomoss/aws-sdk/schemas/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSRegistryRequestSchema } from "../../generated/resources/eventschemas/registry.js";
import {
  type AWSRegistryPolicyRequest,
  AWSRegistryPolicyRequestSchema,
} from "../../generated/resources/eventschemas/registrypolicy.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { makeEventSchemaTags, observedTags } from "./tags.js";

const missing = AwsServiceError.hasCode("NotFoundException");

const registryIdentity = Schema.Struct({
  RegistryArn: AwsArn.pipe(Schema.brand("AwsSchemaRegistryArn")),
  RegistryName: CreateRegistryRequest.fields.RegistryName,
});

const registryDetails = observedTags.mapFields((fields) => ({
  ...fields,
  Description: CreateRegistryRequest.fields.Description.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed("")),
  ),
}));

const registryObservation = registryIdentity.pipe(
  Schema.fieldsAssign({
    Details: Schema.optionalKey(registryDetails),
  }),
);

class RegistryContainsSchemas extends Data.TaggedError(
  "RegistryContainsSchemas",
)<{
  readonly registry: string;
}> {
  override get message() {
    return `Registry ${this.registry} still contains schema definitions.`;
  }
}

/**
 * AWS manages a registry's description separately from its tags. The
 * registry stays available until its schema definitions have been removed.
 *
 * @see ../../../../refs/aws-api-models/models/schemas/service/2019-12-02/schemas-2019-12-02.json (UpdateRegistry and ListSchemas)
 */
export class RegistryPolicy extends Context.Service<RegistryPolicy>()(
  "@nomoss/aws-provider/management/eventschemas/registry/RegistryPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeSchemasClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = yield* makeEventSchemaTags();

      const lifecycle = resources.forResource(
        {
          identity: registryIdentity,

          lookup: ({ RegistryName }) =>
            sdk.describeRegistry({ RegistryName }).pipe(
              Effect.flatMap((registry) =>
                Schema.decodeUnknownEffect(registryObservation)({
                  RegistryArn: registry.RegistryArn,
                  RegistryName: registry.RegistryName,
                  Details: registry,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),

          projectOutputs: (found) =>
            Struct.pick(found, ["RegistryArn", "RegistryName"]),

          ownership: {
            matches: (saved, found) => saved.RegistryArn === found.RegistryArn,
            onMismatch: (saved) =>
              new ResourceIdentityMismatch({
                property: "RegistryArn",
                expected: saved.RegistryArn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: registryIdentity,

        prepare: (node, changed) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSRegistryRequestSchema,
            );

            const previous = yield* changed.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSRegistryRequestSchema),
              ),
              Effect.transposeOption,
            );

            const RegistryName = yield* resolveAwsResourceName(
              generate,
              node,
              props.RegistryName,
            );

            const tagPlan = yield* tags.prepare(props, previous);

            const request = yield* Schema.decodeEffect(CreateRegistryRequest)({
              ...props,
              RegistryName,
              ...tagPlan.request,
            });

            return { request, tagPlan };
          }),

        create: ({ request }) =>
          sdk
            .createRegistry(request)
            .pipe(
              Effect.flatMap(Schema.decodeUnknownEffect(registryObservation)),
            ),

        update: ({ request, tagPlan }, found) =>
          Effect.gen(function* () {
            const current = yield* Effect.fromNullishOr(found.Details);

            const Description = request.Description ?? "";

            yield* sdk
              .updateRegistry({ RegistryName: found.RegistryName, Description })
              .pipe(
                Effect.when(
                  Effect.succeed(Description !== current.Description),
                ),
              );

            yield* tagPlan.apply(found.RegistryArn, current.tags);
          }),

        matches: ({ request, tagPlan }, { Details }) =>
          Details !== undefined &&
          (request.Description ?? "") === Details.Description &&
          tagPlan.matches(Details.tags),

        destroy: ({ RegistryName }) =>
          sdk.listSchemasPages({ RegistryName }).pipe(
            Stream.filter(
              ({ Schemas }) =>
                Schemas !== undefined && Arr.isReadonlyArrayNonEmpty(Schemas),
            ),
            Stream.runHead,
            Effect.flatMap((found) =>
              Effect.fail(
                new RegistryContainsSchemas({ registry: RegistryName }),
              ).pipe(Effect.when(Effect.succeed(Option.isSome(found)))),
            ),
            Effect.andThen(sdk.deleteRegistry({ RegistryName })),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(RegistryPolicy, RegistryPolicy.make);
}

const policyIdentity = Schema.Struct({
  Id: CreateRegistryRequest.fields.RegistryName.pipe(
    Schema.brand("AwsSchemaRegistryPolicyId"),
  ),
});

const policyDocument = Schema.fromJsonString(Schema.JsonObject);
const samePolicy = Schema.toEquivalence(Schema.JsonObject);

const policyDetails = Schema.Struct({
  Policy: policyDocument,
  RevisionId: GetResourcePolicyResponseContent.fields.RevisionId.schema,
});

const policyObservation = policyIdentity.pipe(
  Schema.fieldsAssign({
    Details: Schema.optionalKey(policyDetails),
  }),
);

class RegistryPolicyConflict extends Data.TaggedError(
  "RegistryPolicyConflict",
)<{
  readonly registry: string;
}> {
  override get message() {
    return `The policy for registry ${this.registry} differs from the policy owned by this stack.`;
  }
}

/**
 * Each registry has one resource policy. Updates use the revision from the
 * owned policy observation. Deletion checks the document because AWS accepts
 * only the registry name in a delete request.
 *
 * @see ../../../../refs/aws-api-models/models/schemas/service/2019-12-02/schemas-2019-12-02.json (GetResourcePolicy, PutResourcePolicy and DeleteResourcePolicy)
 */
export class RegistryResourcePolicy extends Context.Service<RegistryResourcePolicy>()(
  "@nomoss/aws-provider/management/eventschemas/registry/RegistryResourcePolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeSchemasClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const prepare = (node: ResourceUpdate["node"]) =>
        model.decodeProps(node, AWSRegistryPolicyRequestSchema);

      const lookup = ({ Id }: typeof policyIdentity.Type) =>
        sdk.getResourcePolicy({ RegistryName: Id }).pipe(
          Effect.flatMap((Details) =>
            Schema.decodeUnknownEffect(policyObservation)({ Id, Details }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: policyIdentity,
          lookup,
          projectOutputs: (found) => Struct.pick(found, ["Id"]),
        },
        "2 minutes",
      );

      const submit = (request: AWSRegistryPolicyRequest) =>
        Schema.encodeEffect(policyDocument)(request.Policy).pipe(
          Effect.flatMap((Policy) =>
            sdk.putResourcePolicy({ ...request, Policy }),
          ),
        );

      const matches = (
        expected: Schema.JsonObject,
        found: typeof policyObservation.Type,
      ) =>
        found.Details !== undefined &&
        samePolicy(expected, found.Details.Policy);

      const conflict = (registry: string) =>
        new RegistryPolicyConflict({ registry });

      const create = Effect.fn("RegistryResourcePolicy.create")(function* ({
        node,
      }: Pick<ResourceUpdate, "node">) {
        const desired = yield* prepare(node);

        const saved = yield* Schema.decodeEffect(policyIdentity)({
          Id: desired.RegistryName,
        });

        const { observed } = yield* lifecycle.create(
          node,
          lookup(saved).pipe(
            Effect.filterOrFail(Option.isNone, () => conflict(saved.Id)),
            Effect.andThen(submit(desired)),
            Effect.map(() => saved),
          ),
          {
            checkpoint: policyIdentity,
            matches: (_, found) => matches(desired.Policy, found),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("RegistryResourcePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const [desired, previous] = yield* Effect.all([
          prepare(node),
          prepare(current),
        ]);

        const found = yield* lifecycle.readForUpdate(current);

        const alreadyApplied = matches(desired.Policy, found);
        const ownsPolicy =
          desired.RegistryName === found.Id &&
          (alreadyApplied || matches(previous.Policy, found));

        yield* Effect.fail(
          new ResourceUpdateRejected({ cause: conflict(found.Id) }),
        ).pipe(Effect.when(Effect.succeed(!ownsPolicy)));

        const details = yield* Effect.fromNullishOr(found.Details);
        const RevisionId = desired.RevisionId ?? details.RevisionId;

        yield* submit({ ...desired, RevisionId }).pipe(
          Effect.when(Effect.succeed(!alreadyApplied)),
        );

        const updates = yield* lifecycle.observeUpdate(node, { Id: found.Id });

        return yield* updates.pipe(
          Stream.filter(({ outputs }) => matches(desired.Policy, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ node, pendingUpdate, identity, observed }) =>
          Effect.gen(function* () {
            const prior = yield* prepare(node);

            const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
              Option.map(prepare),
              Effect.transposeOption,
            );

            const owned =
              matches(prior.Policy, observed) ||
              Option.exists(pending, ({ Policy }) => matches(Policy, observed));

            yield* Effect.fail(conflict(identity.Id)).pipe(
              Effect.when(Effect.succeed(!owned)),
            );

            yield* sdk.deleteResourcePolicy({ RegistryName: identity.Id });
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("RegistryResourcePolicy.execute")(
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
    RegistryResourcePolicy,
    RegistryResourcePolicy.make,
  );
}
