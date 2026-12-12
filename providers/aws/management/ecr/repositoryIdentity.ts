import { type Repository, RepositoryName } from "@nomoss/aws-sdk/ecr/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Schema } from "effect";

/**
 * The repositoryIdentity schema requires the full ECR name for native requests
 * and the ARN for ownership checks. Dependents use the URI to address images.
 *
 * @see ../../../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (Repository)
 */
export const repositoryIdentity = Schema.Struct({
  Arn: AwsArn,
  RepositoryName: RepositoryName.pipe(Schema.brand("EcrRepositoryName")),
  RepositoryUri: Schema.NonEmptyString.pipe(Schema.brand("EcrRepositoryUri")),
});

/**
 * The repositoryOutputs function rejects incomplete ECR replies before the
 * stack can claim a repository or supply an image URI to another resource.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect)
 */
export const repositoryOutputs = (repository: Repository | undefined) =>
  Schema.decodeUnknownEffect(repositoryIdentity)({
    Arn: repository?.repositoryArn,
    RepositoryName: repository?.repositoryName,
    RepositoryUri: repository?.repositoryUri,
  });
