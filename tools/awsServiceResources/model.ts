import { Record, Schema, Tuple } from "effect";
import {
  CloudFormationRelationshipsSchema,
  RegistryResourceSchema,
} from "../awsResources/awsResourceDefinition.js";
import type { AwsResourceMetadata } from "../awsResources/awsResourceMetadata.js";
import { SourceCorrection } from "../codegen/correctionSchemas.js";
import type { ResourceOutputCatalog } from "../codegen/resourceSchemas.js";
import { SpecificationFile } from "../codegen/sourceSchemas.js";
import { sdkResources } from "./sources/sdkResources.js";

/**
 * A manifest can preserve an established service import when the normalized
 * SDK ID differs. The name identifies one directory inside the catalog.
 */
export const AwsClientPackageName = Schema.String.check(
  Schema.isPattern(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/),
);

/**
 * The AwsServiceResourceManifest schema pins the Registry and Smithy source
 * files together. Optional corrections apply to the verified Smithy model
 * before OpenAPI conversion.
 */
export const AwsServiceResourceManifest = Schema.Struct({
  smithy: SpecificationFile.pipe(
    Schema.fieldsAssign({
      serviceId: Schema.NonEmptyString,
      operations: Schema.optionalKey(
        Schema.NonEmptyArray(Schema.NonEmptyString),
      ),
      corrections: Schema.optionalKey(Schema.Array(SourceCorrection)),
      /**
       * Some services send an empty XML element for an absent optional
       * structure. Scope each exception to its parent and member so other
       * uses of the same shape still require their modeled fields.
       */
      emptyXmlAsAbsent: Schema.optionalKey(
        Schema.Record(
          Schema.NonEmptyString,
          Schema.NonEmptyArray(Schema.NonEmptyString),
        ),
      ),
    }),
  ),
  cloudFormation: SpecificationFile.pipe(
    Schema.fieldsAssign({ region: Schema.NonEmptyString }),
  ),
  relationships: Schema.optionalKey(SpecificationFile),
});

export type AwsServiceResourceManifest = typeof AwsServiceResourceManifest.Type;

/**
 * The manifestIdentifierPattern expression checks names the generator uses in
 * TypeScript imports. Names such as `roleCommands` and `apiGatewayV2` can name
 * an export or form part of a client identifier. A hyphen in `role-commands`
 * would make the generated identifier invalid.
 */
const manifestIdentifierPattern = /^[A-Za-z]\w*$/;

const memberName = Schema.String.check(
  Schema.isPattern(manifestIdentifierPattern),
);

/**
 * The serviceModulePathPattern expression accepts a service directory and one
 * module name without an extension. A policy module such as `ec2/routeTable`
 * resolves under the AWS management directory.
 */
const serviceModulePathPattern = /^[A-Za-z]\w*\/[A-Za-z]\w*$/;

/**
 * The declarationOptions schema fields let a resource author include writable
 * properties in the outputs that the stack saves. Amplify needs both AppId
 * and BranchName to delete a branch after its declaration disappears.
 *
 * @see ../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (DeleteBranchRequest)
 */
const declarationOptions = {
  savedProperties: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  operations: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(serviceModulePathPattern)),
  ),
  management: Schema.optionalKey(
    Schema.Struct({
      module: Schema.String.check(Schema.isPattern(serviceModulePathPattern)),
      export: memberName,
    }),
  ),
  stateSecretOutputKeys: Schema.optionalKey(Schema.Array(memberName)),
  stateSecretInputKeys: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  stableOutputsOnUpdate: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  projectNestedProperties: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  assetProperties: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  relationshipValuePrefixes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NonEmptyString),
  ),
};

/**
 * The AwsSdkResourceType schema rejects a manifest entry when the SDK
 * catalog lacks the identity and replacement rules for that resource.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (Literals)
 */
export const AwsSdkResourceType = Schema.Literals(Record.keys(sdkResources));
export type AwsSdkResourceType = typeof AwsSdkResourceType.Type;

/**
 * The registry checksum covers every AWS schema in one region. Entries in
 * resources supply per-file corrections and management policies or add SDK
 * declarations for types absent from the Registry.
 *
 * @see ../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign on a union of structs)
 */
export const AwsResourceDeclarationsManifest = Schema.Struct({
  region: Schema.NonEmptyString,
  registry: SpecificationFile,
  resources: Schema.NonEmptyArray(
    Schema.Union([
      SpecificationFile.pipe(
        Schema.fieldsAssign({
          corrections: Schema.optionalKey(Schema.Array(SourceCorrection)),
          replacementStrategy:
            RegistryResourceSchema.fields.replacementStrategy,
        }),
      ),
      Schema.Struct({ sdk: AwsSdkResourceType }),
    ]).mapMembers(Tuple.map(Schema.fieldsAssign(declarationOptions))),
  ),
  relationships: SpecificationFile,
  managedServices: Schema.optionalKey(Schema.NonEmptyArray(memberName)),
  operationServices: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(Schema.isPattern(manifestIdentifierPattern)),
      Schema.Struct({
        missingErrors: Schema.NonEmptyArray(Schema.NonEmptyString),
      }),
    ),
  ),
  relationshipOverrides: Schema.optionalKey(CloudFormationRelationshipsSchema),
  services: Schema.optionalKey(Schema.Array(Schema.NonEmptyString)),
});

/**
 * Prepared sources retain the complete Smithy and CloudFormation documents
 * beside the canonical resource definition. Later mapping can inspect handler
 * permissions and operation traits while schema compilation uses the shared
 * resource contract and output catalog.
 */
export interface AwsServiceResourcePreparation {
  readonly source: AwsServiceResourceManifest;
  readonly smithy: Schema.JsonObject;
  readonly cloudFormation: Schema.JsonObject;
  readonly definition: typeof RegistryResourceSchema.Type;
  readonly outputCatalog: ResourceOutputCatalog;
  readonly metadata: typeof AwsResourceMetadata.Type;
}
