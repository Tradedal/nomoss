import * as Api from "@nomoss/aws-sdk/efs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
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
import { AWSAccessPointRequestSchema } from "../../generated/resources/efs/accesspoint.js";
import { containsSettings } from "../resourceRequest.js";
import { efsResources } from "./resource.js";

const identity = Schema.Struct({
  AccessPointId: Api.DeleteAccessPointRequest.fields.AccessPointId.pipe(
    Schema.brand("AwsEfsAccessPointId"),
  ),
  Arn: Schema.optionalKey(AwsArn),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    point: Schema.optionalKey(Schema.toType(Api.AccessPointDescription)),
  }),
);

const missing = AwsServiceError.hasCode("AccessPointNotFound");
const alreadyExists = AwsServiceError.hasCode("AccessPointAlreadyExists");

// Registry declarations use decimal strings for POSIX IDs. EFS expects
// integers for those IDs but accepts the permission bits as octal text.
// See refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-efs-accesspoint.json (PosixUser, CreationInfo)
// and refs/effect/packages/effect/src/Schema.ts (NumberFromString, decodeTo, encodeKeys).
const posixId = Schema.NumberFromString.check(Schema.isInt());
const user = Api.PosixUser.mapFields(() => ({
  Uid: posixId,
  Gid: posixId,
  SecondaryGids: Schema.optionalKey(Schema.Array(posixId)),
})).pipe(Schema.decodeTo(Api.PosixUser));

const creationInfo = Api.CreationInfo.mapFields(
  Struct.assign({ OwnerUid: posixId, OwnerGid: posixId }),
).pipe(Schema.decodeTo(Api.CreationInfo));

const directory = Api.RootDirectory.mapFields(
  Struct.assign({ CreationInfo: Schema.optionalKey(creationInfo) }),
);

const settings = Api.CreateAccessPointRequest.mapFields((fields) => ({
  ...fields,
  ClientToken: Schema.optionalKey(fields.ClientToken),
  PosixUser: Schema.optionalKey(user),
  RootDirectory: Schema.optionalKey(directory),
})).pipe(Schema.encodeKeys({ Tags: "AccessPointTags" }));

/**
 * The EfsAccessPointPolicy service keeps the access point ID for tag
 * changes. A new root directory or POSIX identity needs a separate
 * access point because EFS fixes both settings at creation.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (CreateAccessPoint, AccessPointAlreadyExists, DescribeAccessPoints)
 */
export class EfsAccessPointPolicy extends Context.Service<EfsAccessPointPolicy>()(
  "@nomoss/aws-provider/management/efs/accessPoint/EfsAccessPointPolicy",
  {
    make: Effect.gen(function* () {
      const { client, attempt, reconcile } = yield* efsResources;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ AccessPointId }) =>
            client.describeAccessPoints({ AccessPointId }).pipe(
              Effect.flatMap(({ AccessPoints }) =>
                Arr.head(AccessPoints ?? []).pipe(
                  Option.filter((point) => point.LifeCycleState !== "deleted"),
                  Option.map((point) =>
                    Schema.decodeUnknownEffect(observation)({
                      AccessPointId: point.AccessPointId,
                      Arn: point.AccessPointArn,
                      point,
                    }),
                  ),
                  Effect.transposeOption,
                ),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, seen) =>
              saved.AccessPointId === seen.AccessPointId &&
              (saved.Arn === undefined || saved.Arn === seen.Arn),
            onMismatch: ({ AccessPointId }) =>
              new ResourceIdentityMismatch({
                property: "AccessPointId",
                expected: AccessPointId,
                actual: null,
              }),
          },
          projectOutputs: (seen) => Struct.pick(seen, ["AccessPointId", "Arn"]),
        },
        "5 minutes",
      );

      const declared = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSAccessPointRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeUnknownEffect(settings)));

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const request = yield* declared(node);
        const previous = yield* update.pipe(
          Option.map(({ current }) => declared(current)),
          Effect.transposeOption,
        );

        const tags = yield* reconcile(
          request.Tags,
          Option.getOrUndefined(previous)?.Tags,
        );
        const fixed = Struct.omit(request, ["Tags"]);

        return { node, request, fixed, tags };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: Effect.fnUntraced(function* ({ node, request }) {
          const creation = yield* attempt(node, request);
          const ClientToken = request.ClientToken ?? creation.token;

          yield* creation.record;

          // A caller can supply a token that another stack used. Only a
          // token generated for this attempt can prove ownership after
          // the original response was lost.
          return yield* client
            .createAccessPoint({ ...request, ClientToken })
            .pipe(
              Effect.catchIf(
                (failure): failure is AwsServiceError =>
                  request.ClientToken === undefined &&
                  creation.replay &&
                  alreadyExists(failure),
                (failure) =>
                  Schema.decodeUnknownEffect(Api.AccessPointAlreadyExists)(
                    failure.details,
                  ),
              ),
              Effect.flatMap(Schema.decodeUnknownEffect(identity)),
            );
        }),
        update: ({ tags }, { AccessPointId, point }) =>
          tags.apply(AccessPointId, point?.Tags),
        matches: ({ fixed, tags }, { point, Arn }) =>
          Arn !== undefined &&
          point?.LifeCycleState === "available" &&
          containsSettings(fixed, point) &&
          tags.matches(point.Tags ?? []),
        destroy: ({ AccessPointId }, { point }) =>
          client.deleteAccessPoint({ AccessPointId }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(point?.LifeCycleState !== "deleting")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EfsAccessPointPolicy,
    EfsAccessPointPolicy.make,
  );
}
