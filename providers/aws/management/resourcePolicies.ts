import { Effect, Layer, Record, Tuple } from "effect";
import type {
  ResourceCommand,
  ResourceCommandResult,
} from "nomoss/core/resource/lifecycle";
import type { ResourceSchemaAnnotation } from "nomoss/core/resource/model";
import type { ResourceCommandFailure } from "nomoss/core/resource/resourceCommandPolicy";
import {
  providerCommandPolicyTag,
  ResourceCommandPolicyResolver,
  resourceCommandPolicy,
} from "nomoss/providers/commands";
import { AWSInternetGatewayResourceSchema } from "../generated/resources/ec2/internetgateway.js";
import { AWSRouteResourceSchema } from "../generated/resources/ec2/route.js";
import { AWSRouteTableResourceSchema } from "../generated/resources/ec2/routetable.js";
import { AWSSubnetResourceSchema } from "../generated/resources/ec2/subnet.js";
import { AWSSubnetRouteTableAssociationResourceSchema } from "../generated/resources/ec2/subnetroutetableassociation.js";
import { AWSVPCResourceSchema } from "../generated/resources/ec2/vpc.js";
import { AWSVPCGatewayAttachmentResourceSchema } from "../generated/resources/ec2/vpcgatewayattachment.js";
import { AWSRoleResourceSchema } from "../generated/resources/iam/role.js";
import { AWSFunctionResourceSchema } from "../generated/resources/lambda/function.js";
import { AWSBucketResourceSchema } from "../generated/resources/s3/bucket.js";
import { makeInternetGatewayManagement } from "./ec2/internetGateway.js";
import { makeRouteManagement } from "./ec2/route.js";
import { makeRouteTableManagement } from "./ec2/routeTable.js";
import { makeSubnetManagement } from "./ec2/subnet.js";
import { makeSubnetRouteTableAssociationManagement } from "./ec2/subnetRouteTableAssociation.js";
import { makeVpcManagement } from "./ec2/vpc.js";
import { makeVpcGatewayAttachmentManagement } from "./ec2/vpcGatewayAttachment.js";
import { makeIamRoleManagement } from "./iam/role.js";
import { makeLambdaFunctionManagement } from "./lambda/function.js";
import { makeS3BucketManagement } from "./s3/bucket.js";
import { s3BucketConfigurationLayer } from "./s3/bucketConfiguration.js";

const register = <
  InitFailure extends ResourceCommandFailure,
  Failure extends ResourceCommandFailure,
  Services,
>(
  schema: ResourceSchemaAnnotation,
  make: Effect.Effect<
    {
      readonly execute: (
        command: ResourceCommand,
      ) => Effect.Effect<ResourceCommandResult, Failure>;
    },
    InitFailure,
    Services
  >,
) =>
  Tuple.make(
    providerCommandPolicyTag(schema).key,
    make.pipe(Effect.map(({ execute }) => resourceCommandPolicy(execute))),
  );

const definitions = [
  register(AWSRoleResourceSchema, makeIamRoleManagement),
  register(AWSFunctionResourceSchema, makeLambdaFunctionManagement),
  register(
    AWSBucketResourceSchema,
    makeS3BucketManagement.pipe(Effect.provide(s3BucketConfigurationLayer)),
  ),
  register(AWSVPCResourceSchema, makeVpcManagement),
  register(AWSSubnetResourceSchema, makeSubnetManagement),
  register(AWSInternetGatewayResourceSchema, makeInternetGatewayManagement),
  register(
    AWSVPCGatewayAttachmentResourceSchema,
    makeVpcGatewayAttachmentManagement,
  ),
  register(AWSRouteResourceSchema, makeRouteManagement),
  register(AWSRouteTableResourceSchema, makeRouteTableManagement),
  register(
    AWSSubnetRouteTableAssociationResourceSchema,
    makeSubnetRouteTableAssociationManagement,
  ),
];

/**
 * The awsResourcePoliciesLayer Layer uses the type on a saved node to find
 * its policy after the declaration is gone. The first command for that type
 * initializes its policy with the application's existing services.
 *
 * @see ../../../docs/development/effect-native-development.md (Resolve management by resource type)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (cached and provideContext)
 */
export const awsResourcePoliciesLayer = Layer.effect(
  ResourceCommandPolicyResolver,
  Effect.gen(function* () {
    const context =
      yield* Effect.context<Effect.Services<(typeof definitions)[number][1]>>();
    const policies = yield* Effect.forEach(definitions, ([type, make]) =>
      make.pipe(
        Effect.provideContext(context),
        Effect.cached,
        Effect.map((policy) => Tuple.make(type, policy)),
      ),
    ).pipe(Effect.map(Record.fromEntries));

    const resolve = (schema: ResourceSchemaAnnotation) =>
      Record.get(policies, providerCommandPolicyTag(schema).key).pipe(
        Effect.transposeOption,
      );

    return { resolve };
  }),
);
