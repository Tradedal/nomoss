import * as Ecr from "@nomoss/aws-sdk/ecr/schemas";
import {
  Array as Arr,
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Option,
  Ref,
  Schema,
  Struct,
} from "effect";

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
export const makeAwsEcrResponseFixture = Effect.fn("makeAwsEcrResponseFixture")(
  function* (account: string, region: string) {
    const repositories = yield* Ref.make(
      HashMap.empty<string, Ecr.Repository>(),
    );

    const seed = (
      registryId: string,
      repositoryName: string,
      repositoryArn: string,
      repositoryUri: string,
    ) =>
      Ref.update(repositories, (current) =>
        HashMap.set(current, `${registryId}/${repositoryName}`, {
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
        HashMap.get(current, `${registryId ?? account}/${name}`),
      );

      return Bool.match(
        selected.length > 0 && Arr.every(selected, Option.isSome),
        {
          onTrue: () => Response.json({ repositories: Arr.getSomes(selected) }),
          onFalse: () =>
            Response.json(
              { __type: "RepositoryNotFoundException" },
              { status: 400 },
            ),
        },
      );
    });

    const respond = (target: string | undefined, body: Uint8Array) => {
      const decode = <S extends Schema.Constraint>(schema: S) =>
        Schema.decodeUnknownEffect(
          Schema.fromJsonString(Schema.toType(schema)),
        )(new TextDecoder().decode(body)).pipe(Effect.orDie);

      const absent = () =>
        Response.json(
          { __type: "RepositoryNotFoundException" },
          { status: 400 },
        );

      return Match.value(target).pipe(
        Match.when(
          "AmazonEC2ContainerRegistry_V20150921.DescribeRepositories",
          () => describeRepositories(body),
        ),
        Match.when(
          "AmazonEC2ContainerRegistry_V20150921.CreateRepository",
          () =>
            Effect.gen(function* () {
              const request = yield* decode(Ecr.CreateRepositoryRequest);
              const registryId = request.registryId ?? account;
              const { repositoryName } = request;
              const key = `${registryId}/${repositoryName}`;

              const repository = {
                registryId,
                repositoryName,
                repositoryArn: `arn:aws:ecr:${region}:${registryId}:repository/${repositoryName}`,
                repositoryUri: `${registryId}.dkr.ecr.${region}.amazonaws.com/${repositoryName}`,
                imageTagMutability:
                  request.imageTagMutability ?? ("MUTABLE" as const),
              };

              return yield* Ref.modify(repositories, (current) =>
                Option.match(HashMap.get(current, key), {
                  onSome: () =>
                    [
                      Response.json(
                        { __type: "RepositoryAlreadyExistsException" },
                        { status: 400 },
                      ),
                      current,
                    ] as const,
                  onNone: () =>
                    [
                      Response.json({ repository }),
                      HashMap.set(current, key, repository),
                    ] as const,
                }),
              );
            }),
        ),
        Match.when(
          "AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability",
          () =>
            Effect.gen(function* () {
              const request = yield* decode(Ecr.PutImageTagMutabilityRequest);
              const key = `${request.registryId ?? account}/${request.repositoryName}`;

              return yield* Ref.modify(repositories, (current) =>
                Option.match(HashMap.get(current, key), {
                  onNone: () => [absent(), current] as const,
                  onSome: (repository) =>
                    [
                      Response.json(request),
                      HashMap.set(
                        current,
                        key,
                        Struct.assign(repository, request),
                      ),
                    ] as const,
                }),
              );
            }),
        ),
        Match.when(
          "AmazonEC2ContainerRegistry_V20150921.DeleteRepository",
          () =>
            Effect.gen(function* () {
              const request = yield* decode(Ecr.DeleteRepositoryRequest);
              const key = `${request.registryId ?? account}/${request.repositoryName}`;

              return yield* Ref.modify(repositories, (current) =>
                Option.match(HashMap.get(current, key), {
                  onNone: () => [absent(), current] as const,
                  onSome: (repository) =>
                    [
                      Response.json({ repository }),
                      HashMap.remove(current, key),
                    ] as const,
                }),
              );
            }),
        ),
        Match.orElse(() =>
          Effect.die(new Error(`Unexpected ECR request: ${target}`)),
        ),
      );
    };

    return { seed, respond };
  },
);
