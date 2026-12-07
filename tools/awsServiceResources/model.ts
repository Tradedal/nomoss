import { Schema } from "effect";
import {
  CloudFormationRelationshipsSchema,
  type RegistryResourceSchema,
} from "../awsResources/awsResourceDefinition.js";
import type { AwsResourceMetadata } from "../awsResources/awsResourceMetadata.js";
import { SourceCorrection } from "../codegen/correctionSchemas.js";
import type { ResourceOutputCatalog } from "../codegen/resourceSchemas.js";
import { SpecificationFile } from "../codegen/sourceSchemas.js";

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
 * The AwsResourceDeclarationsManifest schema selects one region's definitions
 * and the relationship source reviewed with them. A local relationship
 * override supplies the target definitions for a property when generation
 * needs a choice beyond the upstream metadata. A management binding gives
 * the compiler the policy a saved resource can use after its declaration
 * disappears.
 */
export const AwsResourceDeclarationsManifest = Schema.Struct({
  region: Schema.NonEmptyString,
  resources: Schema.NonEmptyArray(
    SpecificationFile.pipe(
      Schema.fieldsAssign({
        operations: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(serviceModulePathPattern)),
        ),
        management: Schema.optionalKey(
          Schema.Struct({
            module: Schema.String.check(
              Schema.isPattern(serviceModulePathPattern),
            ),
            export: memberName,
          }),
        ),
        stateSecretOutputKeys: Schema.optionalKey(Schema.Array(memberName)),
        stableOutputsOnUpdate: Schema.optionalKey(
          Schema.NonEmptyArray(memberName),
        ),
        projectNestedProperties: Schema.optionalKey(
          Schema.NonEmptyArray(memberName),
        ),
        corrections: Schema.optionalKey(Schema.Array(SourceCorrection)),
        relationshipValuePrefixes: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.NonEmptyString),
        ),
      }),
    ),
  ),
  relationships: SpecificationFile,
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
