import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import * as Api from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Duration,
  Effect,
  Layer,
  Option,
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
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSAssociationRequestSchema } from "../../generated/resources/ssm/association.js";
import { containsSettings } from "../resourceRequest.js";
import { ssmResourceTags } from "./resourceTags.js";

const identity = Schema.Struct({
  AssociationId: Api.AssociationId.pipe(Schema.brand("AwsAssociationId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    association: Schema.optionalKey(Api.AssociationDescription),
    Tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);
const missing = AwsServiceError.hasCode("AssociationDoesNotExist");
const decode = Schema.decodeUnknownEffect(observation);

/**
 * Schedule and target changes preserve the association ID. SSM accepts
 * InstanceId during creation and requires a target list for updates.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (CreateAssociation, UpdateAssociation, DescribeAssociation, DeleteAssociation)
 */
export class SsmAssociationPolicy extends Context.Service<SsmAssociationPolicy>()(
  "@nomoss/aws-provider/management/ssm/association/SsmAssociationPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* ssmResourceTags("Association");
      const stabilization = yield* ResourceStabilization;

      const wait = (AssociationId: string, seconds: number | undefined) =>
        Option.fromUndefinedOr(seconds).pipe(
          Option.map((timeout) =>
            client.describeAssociation({ AssociationId }).pipe(
              Effect.map(
                (result) => result.AssociationDescription?.Overview?.Status,
              ),
              stabilization.waitFor<string | undefined>(
                (status) => status === "Success",
                Duration.seconds(timeout),
              ),
            ),
          ),
          Effect.transposeOption,
        );

      const observe = Effect.fnUntraced(function* (
        association: Api.AssociationDescription,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)(association);

        const Tags = yield* tags.list(id.AssociationId);

        return yield* decode({ ...id, association, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (id) =>
            client.describeAssociation(id).pipe(
              Effect.map(
                ({ AssociationDescription }) => AssociationDescription,
              ),
              Effect.flatMap(Effect.fromNullishOr),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ AssociationId }) =>
              new ResourceIdentityMismatch({
                property: "AssociationId",
                expected: AssociationId,
                actual: null,
              }),
          },
          projectOutputs: ({ AssociationId }) => ({ AssociationId }),
        },
        "3 minutes",
      );

      const prepareChange = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { InstanceId, WaitForSuccessTimeoutSeconds, ...props } =
          yield* model.decodeProps(node, AWSAssociationRequestSchema);

        const Targets = Option.match(Option.fromUndefinedOr(InstanceId), {
          onNone: () => props.Targets,
          onSome: (id) => [{ Key: "InstanceIds", Values: [id] }],
        });

        const input = Struct.assign(
          props,
          Record.filter({ Targets }, Predicate.isNotUndefined),
        );
        const request = yield* Schema.decodeUnknownEffect(
          Api.CreateAssociationRequest,
        )(input);

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSAssociationRequestSchema),
          ),
          Effect.transposeOption,
        );

        const change = yield* tags.reconcile(
          request.Tags,
          Option.getOrUndefined(prior)?.Tags,
        );

        return {
          request,
          change,
          settings: Struct.omit(request, ["Tags"]),
          WaitForSuccessTimeoutSeconds,
        };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: ({ request }) =>
          client
            .createAssociation(request)
            .pipe(
              Effect.flatMap(({ AssociationDescription }) =>
                decode(AssociationDescription),
              ),
            ),
        configureAfterCreate: (
          { WaitForSuccessTimeoutSeconds },
          { AssociationId },
        ) => wait(AssociationId, WaitForSuccessTimeoutSeconds),
        matches: (
          { settings, change, WaitForSuccessTimeoutSeconds },
          { association, Tags },
        ) =>
          containsSettings(settings, association) &&
          change.matches(Tags ?? []) &&
          (WaitForSuccessTimeoutSeconds === undefined ||
            association?.Overview?.Status === "Success"),
        update: (
          { settings, change, WaitForSuccessTimeoutSeconds },
          { AssociationId, Tags },
        ) =>
          Schema.decodeEffect(Api.UpdateAssociationRequest)({
            ...settings,
            AssociationId,
          }).pipe(
            Effect.flatMap(client.updateAssociation),
            Effect.andThen(change.apply(AssociationId, Tags)),
            Effect.andThen(wait(AssociationId, WaitForSuccessTimeoutSeconds)),
          ),
        destroy: (id) =>
          client
            .deleteAssociation(id)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmAssociationPolicy,
    SsmAssociationPolicy.make,
  );
}
