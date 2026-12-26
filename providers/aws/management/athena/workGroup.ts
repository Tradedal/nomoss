import { makeAthenaClient } from "@nomoss/aws-sdk/athena";
import {
  CreateWorkGroupInput,
  UpdateWorkGroupInput,
  WorkGroup,
} from "@nomoss/aws-sdk/athena/schemas";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSWorkGroupRequestSchema } from "../../generated/resources/athena/workgroup.js";
import { containsSettings } from "../resourceRequest.js";

const identity = Schema.Struct({ Name: AWSWorkGroupRequestSchema.fields.Name });
const observation = Schema.Struct({
  ...identity.fields,
  CreationTime: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(WorkGroup),
});

class WorkGroupConfigurationError extends Data.TaggedError(
  "WorkGroupConfigurationError",
)<{
  readonly message: string;
}> {}

/**
 * GetWorkGroup reports InvalidRequestException for several conditions.
 * Only a complete search of the catalog can establish that a name is absent.
 * CreateWorkGroup has no state parameter. A disabled workgroup needs a
 * separate update after the stack saves its name.
 *
 * @see ../../../../refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json (ListWorkGroups, GetWorkGroup and UpdateWorkGroup)
 */
export class AthenaWorkGroupPolicy extends Context.Service<AthenaWorkGroupPolicy>()(
  "@nomoss/aws-provider/management/athena/workGroup/AthenaWorkGroupPolicy",
  {
    make: Effect.gen(function* () {
      const athena = yield* makeAthenaClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = ({ Name }: typeof identity.Type) =>
        athena.listWorkGroupsPages({}).pipe(
          Stream.flatMap(({ WorkGroups }) =>
            Stream.fromIterable(WorkGroups ?? []),
          ),
          Stream.filter((group) => group.Name === Name),
          Stream.mapEffect(() =>
            athena.getWorkGroup({ WorkGroup: Name }).pipe(
              Effect.flatMap((reply) => Effect.fromNullishOr(reply.WorkGroup)),
              Effect.map((group): typeof observation.Type =>
                Option.match(Option.fromUndefinedOr(group.CreationTime), {
                  onNone: () => ({ Name: group.Name, group }),
                  onSome: (time) => ({
                    Name: group.Name,
                    CreationTime: DateTime.formatIso(
                      DateTime.fromEpochSeconds(time),
                    ),
                    group,
                  }),
                }),
              ),
            ),
          ),
          Stream.runHead,
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["group"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSWorkGroupRequestSchema);
        yield* Effect.fail(
          new WorkGroupConfigurationError({
            message:
              "Declare the desired WorkGroupConfiguration. Manage tags and recursive deletion separately.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.Tags !== undefined ||
                props.RecursiveDeleteOption === true ||
                props.WorkGroupConfigurationUpdates !== undefined,
            ),
          ),
        );

        const configuration = props.WorkGroupConfiguration ?? {};
        const ConfigurationUpdates = Struct.renameKeys(configuration, {
          ResultConfiguration: "ResultConfigurationUpdates",
          ManagedQueryResultsConfiguration:
            "ManagedQueryResultsConfigurationUpdates",
        });

        const create = yield* Schema.decodeUnknownEffect(CreateWorkGroupInput)({
          Name: props.Name,
          Description: props.Description ?? "",
          Configuration: configuration,
        });

        const update = yield* Schema.decodeUnknownEffect(UpdateWorkGroupInput)({
          WorkGroup: props.Name,
          Description: props.Description ?? "",
          State: props.State ?? "ENABLED",
          ConfigurationUpdates,
        });

        return { create, update };
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ create }) =>
          athena
            .createWorkGroup(create)
            .pipe(Effect.map(() => ({ Name: create.Name }))),
        configureAfterCreate: ({ update }, { group }) =>
          athena
            .updateWorkGroup(Struct.pick(update, ["WorkGroup", "State"]))
            .pipe(Effect.when(Effect.succeed(group?.State !== update.State))),
        update: ({ update }) => athena.updateWorkGroup(update),
        matches: ({ create, update }, { group }) =>
          group?.Name === create.Name &&
          group.State === update.State &&
          (group.Description ?? "") === create.Description &&
          containsSettings(
            create.Configuration ?? {},
            group.Configuration ?? {},
          ),
        destroy: ({ Name }) => athena.deleteWorkGroup({ WorkGroup: Name }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AthenaWorkGroupPolicy,
    AthenaWorkGroupPolicy.make,
  );
}
