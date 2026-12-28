import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateLaunchTemplateRequest,
  CreateLaunchTemplateVersionRequest,
  LaunchTemplate,
  LaunchTemplateVersion,
  RequestLaunchTemplateData,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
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
import {
  AWSLaunchTemplateOutputsSchema,
  AWSLaunchTemplateRequestSchema,
} from "../../generated/resources/ec2/launchtemplate.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { ec2ResourceTags } from "./resourceTags.js";

const identity = AWSLaunchTemplateOutputsSchema.mapFields((fields) => ({
  LaunchTemplateId: Schema.requiredKey(fields.LaunchTemplateId)
    .check(Schema.isNonEmpty())
    .pipe(Schema.brand("AwsLaunchTemplateId")),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({
    template: Schema.optionalKey(Schema.toType(LaunchTemplate)),
    version: Schema.optionalKey(Schema.toType(LaunchTemplateVersion)),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode(
  "InvalidLaunchTemplateId.NotFound",
  "InvalidLaunchTemplateId.NotFoundException",
);

/**
 * The latest version can change while the default stays fixed. A stack
 * can pin an instance to the new version without changing other launches.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateLaunchTemplateVersion, DescribeLaunchTemplateVersions, DeleteLaunchTemplate)
 */
export class LaunchTemplatePolicy extends Context.Service<LaunchTemplatePolicy>()(
  "@nomoss/aws-provider/management/ec2/launchTemplate/LaunchTemplatePolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const attempt = yield* makeEc2CreateAttempt;
      const tags = yield* ec2ResourceTags("launch-template");

      const readVersion = Effect.fnUntraced(function* (
        template: LaunchTemplate,
      ) {
        const { LaunchTemplateId } =
          yield* Schema.decodeUnknownEffect(identity)(template);

        const { LaunchTemplateVersions } =
          yield* ec2.describeLaunchTemplateVersions({
            LaunchTemplateId,
            Versions: ["$Latest"],
          });
        const version = yield* Effect.fromOption(
          Arr.head(LaunchTemplateVersions ?? []),
        );

        return yield* decode({ LaunchTemplateId, template, version });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ LaunchTemplateId }) =>
            ec2
              .describeLaunchTemplates({
                LaunchTemplateIds: [LaunchTemplateId],
              })
              .pipe(
                Effect.map(({ LaunchTemplates }) =>
                  Arr.head(LaunchTemplates ?? []),
                ),
                Effect.catchIf(missing, () => Effect.succeedNone),
                Effect.flatMap((found) =>
                  found.pipe(Option.map(readVersion), Effect.transposeOption),
                ),
              ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ LaunchTemplateId }) =>
              new ResourceIdentityMismatch({
                property: "LaunchTemplateId",
                expected: LaunchTemplateId,
                actual: null,
              }),
          },
          projectOutputs: ({ LaunchTemplateId, template }) =>
            Record.filter(
              {
                LaunchTemplateId,
                DefaultVersionNumber:
                  template?.DefaultVersionNumber?.toString(),
                LatestVersionNumber: template?.LatestVersionNumber?.toString(),
              },
              Predicate.isNotUndefined,
            ),
        },
        "5 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSLaunchTemplateRequestSchema,
        );

        const LaunchTemplateName = yield* resolveAwsResourceName(
          generate,
          node,
          props.LaunchTemplateName,
        );

        const owned = yield* tags.prepare(
          Arr.flatMap(props.TagSpecifications ?? [], (spec) => spec.Tags ?? []),
        );

        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CreateLaunchTemplateRequest),
        )({ ...props, LaunchTemplateName });

        return { node, request, owned };
      });

      /**
       * A new template version receives the full launch configuration.
       * Comparing only fields still present in the declaration would keep
       * a removed setting active in the previous version.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateLaunchTemplateVersionRequest.SourceVersion)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toEquivalence)
       */
      const data = Schema.toType(RequestLaunchTemplateData);
      const sameData = Schema.toEquivalence(data);

      const matches = (
        request: CreateLaunchTemplateRequest,
        { version, template }: typeof observation.Type,
      ) => {
        const latest =
          version !== undefined &&
          version.VersionNumber === template?.LatestVersionNumber;
        const sameDescription =
          (request.VersionDescription ?? "") ===
          (version?.VersionDescription ?? "");

        const actual = Schema.decodeUnknownOption(data)(
          version?.LaunchTemplateData,
        );

        return (
          latest &&
          sameDescription &&
          Option.exists(actual, (value) =>
            sameData(request.LaunchTemplateData, value),
          )
        );
      };

      const prepareChange = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const next = yield* prepare(node);

        const prior = yield* update.pipe(
          Option.map(({ current }) => prepare(current)),
          Effect.transposeOption,
        );

        return { ...next, previous: Option.getOrUndefined(prior)?.owned };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: ({ node, request }) =>
          Effect.gen(function* () {
            const token = yield* attempt(node, request);

            yield* token.record;

            const { LaunchTemplate } = yield* ec2.createLaunchTemplate({
              ...request,
              ClientToken: token.token,
            });

            return yield* decode(LaunchTemplate);
          }),
        matches: (desired, seen) =>
          matches(desired.request, seen) &&
          tags
            .reconcile(seen.LaunchTemplateId, desired.owned, desired.previous)
            .matches(seen.template ?? {}),
        update: ({ request, owned, previous }, seen) =>
          Effect.gen(function* () {
            const { LaunchTemplateId } = seen;
            const { LaunchTemplateName: _, ...settings } = request;

            const version = yield* Schema.decodeEffect(
              Schema.toType(CreateLaunchTemplateVersionRequest),
            )({
              ...settings,
              LaunchTemplateId,
            });

            yield* ec2
              .createLaunchTemplateVersion(version)
              .pipe(Effect.when(Effect.succeed(!matches(request, seen))));

            yield* tags
              .reconcile(LaunchTemplateId, owned, previous)
              .apply(seen.template ?? {});
          }),
        destroy: (id) =>
          ec2
            .deleteLaunchTemplate(id)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    LaunchTemplatePolicy,
    LaunchTemplatePolicy.make,
  );
}
