import * as Ecr from "@nomoss/aws/ecr/schemas";
import { Array as Arr, Effect, HashMap, Option, Ref, Schema } from "effect";

const describe = Schema.fromJsonString(
  Schema.toType(Ecr.DescribeRepositoriesRequest),
);

/**
 * The makeAwsEcrResponseFixture operation exposes repositories by registry
 * and full name. A lookup that drops the namespace misses the repository.
 *
 * @see ../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (DescribeRepositories)
 * @see ../../refs/effect/packages/effect/src/HashMap.ts (get)
 */
export const makeAwsEcrResponseFixture = Effect.gen(function* () {
  const repositories = yield* Ref.make(HashMap.empty<string, Ecr.Repository>());

  const seed = (
    registryId: string,
    repositoryName: string,
    repositoryArn: string,
    repositoryUri: string,
  ) =>
    Ref.update(
      repositories,
      HashMap.set(`${registryId}/${repositoryName}`, {
        registryId,
        repositoryName,
        repositoryArn,
        repositoryUri,
      }),
    );

  const describeRepositories = Effect.fn(
    "AwsEcrResponseFixture.describeRepositories",
  )(function* (body: Uint8Array) {
    const { registryId, repositoryNames } = yield* Schema.decodeEffect(
      describe,
    )(new TextDecoder().decode(body)).pipe(Effect.orDie);

    const current = yield* Ref.get(repositories);
    const selected = Arr.map(repositoryNames ?? [], (name) =>
      HashMap.get(current, `${registryId}/${name}`),
    );

    return selected.length > 0 && Arr.every(selected, Option.isSome)
      ? Response.json({ repositories: Arr.getSomes(selected) })
      : Response.json(
          { __type: "RepositoryNotFoundException" },
          { status: 400 },
        );
  });

  return { seed, describeRepositories };
});
