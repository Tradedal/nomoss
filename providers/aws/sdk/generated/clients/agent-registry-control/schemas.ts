// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):[a-z0-9-]+::[0-9]{12}:[a-zA-Z0-9._/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9._-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[uU][rR][nN]:[aA][iI][rR]:([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}:([a-zA-Z0-9._~!$&'()*+,;=:@/-]|%[0-9a-fA-F]{2})+(\\?\\+([a-zA-Z0-9._~!$&'()*+,;=:@-]|%[0-9a-fA-F]{2})([a-zA-Z0-9._~!$&'()*+,;=:@/?-]|%[0-9a-fA-F]{2})*)?(\\?=([a-zA-Z0-9._~!$&'()*+,;=:@-]|%[0-9a-fA-F]{2})([a-zA-Z0-9._~!$&'()*+,;=:@/?-]|%[0-9a-fA-F]{2})*)?(#([a-zA-Z0-9._~!$&'()*+,;=:@/?-]|%[0-9a-fA-F]{2})*)?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{C}\\t\\r\\n]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12,16}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,253}$)([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:[a-zA-Z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:[a-z0-9-]+::[0-9]{12}:[a-zA-Z0-9._/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]+|NO_CONFIG)$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-f]{40}|[0-9a-f]{64})$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\s?#]+\\/\\.well-known\\/(openid-configuration|oauth-authorization-server)(\\/[^\\s?#]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:eks:[a-z0-9-]+:[0-9]{12}:cluster\\/[0-9A-Za-z][A-Za-z0-9_-]{0,99}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-:]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/.*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.:/-]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:.*$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const AssociatePublisherRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    publisherArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    subdomain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_3,
        ),
      ),
    ),
    categories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(8)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type AssociatePublisherRequest = {
  readonly recordArn: typeof Schema_String.Type;
  readonly publisherArn: typeof Schema_String.Type;
  readonly subdomain?: typeof Schema_String.Type;
  readonly categories?: ReadonlyArray<typeof Schema_String.Type>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const DependencyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DependencyException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
    }),
);

export type CreateRegistryResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeletePublisherRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    publisherArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type DeletePublisherRequest = {
  readonly publisherArn: typeof Schema_String.Type;
};

export const DeleteRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }),
);

export type DeleteRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const DeleteRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    }),
);

export type DeleteRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const DisassociatePublisherRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type DisassociatePublisherRequest = {
  readonly recordArn: typeof Schema_String.Type;
};

export const GetPublisherRequest = DeletePublisherRequest;

export type GetPublisherRequest = {
  readonly publisherArn: typeof Schema_String.Type;
};

export const GetRegistryRequest = DeleteRegistryRequest;

export type GetRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const GetRegistryRecordRequest = DeleteRegistryRecordRequest;

export type GetRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const ListPublisherAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      publisherArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type ListPublisherAssociationsRequest = {
  readonly publisherArn?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPublishersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
  }),
);

export type ListPublishersRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const QuarantineRegisteredWorkloadRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      reason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
    }),
  );

export type QuarantineRegisteredWorkloadRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly reason: typeof Schema_String.Type;
};

export const SubmitRegistryRecordForApprovalRequest =
  DeleteRegistryRecordRequest;

export type SubmitRegistryRecordForApprovalRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const UnquarantineRegisteredWorkloadRequest =
  DeleteRegistryRecordRequest;

export type UnquarantineRegisteredWorkloadRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const ValidatePublisherRequest = DeletePublisherRequest;

export type ValidatePublisherRequest = {
  readonly publisherArn: typeof Schema_String.Type;
};

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = typeof Schema_String.Type;

export const ValidationExceptionReason: Codec<ValidationExceptionReason> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
  );

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        domain: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_19,
        ),
      }).annotate({ title: "domain" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Identifier" }),
);

export type Identifier = {
  readonly domain: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const IdentifierType: Codec<IdentifierType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IdentifierType" }),
  );

export type IdentifierType = typeof Schema_String.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof Schema_String.Type;

export const DomainChallenge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordName: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    recordValue: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "DomainChallenge" }),
);

export type DomainChallenge = {
  readonly recordName: typeof Schema_String.Type;
  readonly recordValue: typeof Schema_String.Type;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly kmsKeyArn: typeof Schema_String.Type;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof Schema_String.Type;

export const RegistryRecordArtifactUpload = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      content: Schema_String,
      sha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(64),
            isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordArtifactUpload" }),
);

export type RegistryRecordArtifactUpload = {
  readonly content: typeof Schema_String.Type;
  readonly sha256?: typeof Schema_String.Type;
};

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const RegistryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryStatus" }),
);

export type RegistryStatus = typeof Schema_String.Type;

export const CustomMetadataSchemaComplianceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CustomMetadataSchemaComplianceStatus",
    }),
  );

export type CustomMetadataSchemaComplianceStatus = typeof Schema_String.Type;

export const QuarantineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuarantineStatus" }),
);

export type QuarantineStatus = typeof Schema_String.Type;

export const RegistryRecordArtifactDownload = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(64),
            isMaxCodePoints(64),
            schemaPattern_21,
          ),
        ),
      ),
      downloadUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordArtifactDownload" }),
);

export type RegistryRecordArtifactDownload = {
  readonly sha256?: typeof Schema_String.Type;
  readonly downloadUrl?: typeof Schema_String.Type;
};

export const ResourceTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "ResourceTagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AssociationApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationApprovalStatus" }),
);

export type AssociationApprovalStatus = typeof Schema_String.Type;

export const UpdatedDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescription" }),
);

export type UpdatedDescription = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UpdatedDisplayName" }),
);

export type UpdatedDisplayName = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedCustomMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }).annotate({ identifier: "UpdatedCustomMetadataMap" }),
);

export type UpdatedCustomMetadataMap = {
  readonly optionalValue?: typeof Json.Type;
};

export const RegistryAuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryAuthorizerType" }),
);

export type RegistryAuthorizerType = typeof Schema_String.Type;

export const AutoApprovalRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoApprovalRule" }),
);

export type AutoApprovalRule = typeof Schema_String.Type;

export const AutoDetectionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDetectionScope" }),
);

export type AutoDetectionScope = typeof Schema_String.Type;

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly data?: typeof Schema_String.Type;
};

export const ProvenanceRelation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvenanceRelation" }),
);

export type ProvenanceRelation = typeof Schema_String.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof Schema_String.Type;

export const OAuth2AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationUrl: Schema_String.annotate({ format: "password" }),
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
      ),
    ),
    authorizationAttemptId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_24,
        ),
      ),
    ),
    expiresAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "OAuth2AuthorizationData" }),
);

export type OAuth2AuthorizationData = {
  readonly authorizationUrl: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly authorizationAttemptId?: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_String.Type;
};

export const AutoDetectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDetectionStatus" }),
);

export type AutoDetectionStatus = typeof Schema_String.Type;

export const CurrentRecordVisibilityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      document: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(20480),
      ),
      revision: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_25,
      ),
    }).annotate({ identifier: "CurrentRecordVisibilityConfiguration" }),
  );

export type CurrentRecordVisibilityConfiguration = {
  readonly document: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
};

export const S3SynchronizedSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    synchronizedAt: Schema_String.annotate({ format: "date-time" }),
    versionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    eTag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "S3SynchronizedSource" }),
);

export type S3SynchronizedSource = {
  readonly url: typeof Schema_String.Type;
  readonly synchronizedAt: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_String.Type;
  readonly eTag?: typeof Schema_String.Type;
};

export const GitHubSynchronizedSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    synchronizedAt: Schema_String.annotate({ format: "date-time" }),
    commitId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(64),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "GitHubSynchronizedSource" }),
);

export type GitHubSynchronizedSource = {
  readonly url: typeof Schema_String.Type;
  readonly synchronizedAt: typeof Schema_String.Type;
  readonly commitId: typeof Schema_String.Type;
};

export const RegistryFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryFilterName" }),
);

export type RegistryFilterName = typeof Schema_String.Type;

export const RegistryRecordFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordFilterName" }),
);

export type RegistryRecordFilterName = typeof Schema_String.Type;

export const RecordVisibilityConfigurationPut =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      document: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(20480),
      ),
      revision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_25,
          ),
        ),
      ),
    }).annotate({ identifier: "RecordVisibilityConfigurationPut" }),
  );

export type RecordVisibilityConfigurationPut = {
  readonly document: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const RecordVisibilityConfigurationDelete =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      revision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_25,
          ),
        ),
      ),
    }).annotate({ identifier: "RecordVisibilityConfigurationDelete" }),
  );

export type RecordVisibilityConfigurationDelete = {
  readonly revision?: typeof Schema_String.Type;
};

export const QuickAgentSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "QuickAgentSourceDetails" }),
);

export type QuickAgentSourceDetails = {
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const DevOpsAgentAgentSpaceSourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "DevOpsAgentAgentSpaceSourceDetails" }),
  );

export type DevOpsAgentAgentSpaceSourceDetails = {
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const EksDeploymentSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_29,
    ),
    namespace: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    deploymentName: Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
    serviceAccountName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
      ),
    ),
    workloadType: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
      ),
    ),
  }).annotate({ identifier: "EksDeploymentSourceDetails" }),
);

export type EksDeploymentSourceDetails = {
  readonly clusterArn: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly serviceAccountName?: typeof Schema_String.Type;
  readonly workloadType: typeof Schema_String.Type;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const RecordVisibilityConfigurationChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RecordVisibilityConfigurationChange",
    }),
  );

export type RecordVisibilityConfigurationChange = typeof Schema_String.Type;

export const McpToolsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "McpToolsDescriptor" }),
);

export type McpToolsDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
};

export const AgentSkillsRepositoryProvider = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AgentSkillsRepositoryProvider" }),
);

export type AgentSkillsRepositoryProvider = typeof Schema_String.Type;

export const BotCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotCategory" }),
);

export type BotCategory = typeof Schema_String.Type;

export const WorkloadIdentityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workloadIdentityArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WorkloadIdentityDetails" }),
);

export type WorkloadIdentityDetails = {
  readonly workloadIdentityArn: typeof Schema_String.Type;
};

export const AgentCoreGatewayProtocolType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AgentCoreGatewayProtocolType" }),
);

export type AgentCoreGatewayProtocolType = typeof Schema_String.Type;

export const InboundTokenClaimValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundTokenClaimValueType" }),
);

export type InboundTokenClaimValueType = typeof Schema_String.Type;

export const SelfManagedLatticeResource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        resourceConfigurationIdentifier: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_32,
        ),
      }).annotate({ title: "resourceConfigurationIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SelfManagedLatticeResource" }),
);

export type SelfManagedLatticeResource = {
  readonly resourceConfigurationIdentifier: typeof Schema_String.Type;
};

export const S3SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "S3SourceConfiguration" }),
);

export type S3SourceConfiguration = {
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const AgentCoreRuntimeServerProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AgentCoreRuntimeServerProtocol" }),
);

export type AgentCoreRuntimeServerProtocol = typeof Schema_String.Type;

export const UpdatedDescriptorData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescriptorData" }),
);

export type UpdatedDescriptorData = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedDataSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UpdatedDataSchemaVersion" }),
);

export type UpdatedDataSchemaVersion = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const ClaimMatchValueType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        matchValueString: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_36,
        ),
      }).annotate({ title: "matchValueString" }),
      Struct({
        matchValueStringList: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_36,
          ),
        ).check(isMinLength(1)),
      }).annotate({ title: "matchValueStringList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClaimMatchValueType" }),
);

export type ClaimMatchValueType =
  | {
      readonly matchValueString: typeof Schema_String.Type;
    }
  | {
      readonly matchValueStringList: ReadonlyArray<typeof Schema_String.Type>;
    };

export const ClaimMatchOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClaimMatchOperatorType" }),
);

export type ClaimMatchOperatorType = typeof Schema_String.Type;

export const EndpointIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointIpAddressType" }),
);

export type EndpointIpAddressType = typeof Schema_String.Type;

export const RegistryRecordCredentialProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RegistryRecordCredentialProviderType",
    }),
  );

export type RegistryRecordCredentialProviderType = typeof Schema_String.Type;

export const RegistryRecordIamCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_39,
          ),
        ),
      ),
      service: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_40,
          ),
        ),
      ),
      region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordIamCredentialProvider" }),
  );

export type RegistryRecordIamCredentialProvider = {
  readonly roleArn?: typeof Schema_String.Type;
  readonly service?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const RegistryRecordOAuthGrantType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RegistryRecordOAuthGrantType" }),
);

export type RegistryRecordOAuthGrantType = typeof Schema_String.Type;

export const CustomParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "CustomParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CustomParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AssociatePublisherResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      publicIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_6,
      ),
      publisher: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      status: AssociationStatus,
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type AssociatePublisherResponseContent = {
  readonly recordArn: typeof Schema_String.Type;
  readonly publicIdentifier: typeof Schema_String.Type;
  readonly publisher: typeof Schema_String.Type;
  readonly status: AssociationStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const RegistryRecordPublisherAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      publicIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_6,
      ),
      publisherArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_23,
      ),
      status: AssociationStatus,
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(255),
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordPublisherAssociation" }),
  );

export type RegistryRecordPublisherAssociation = {
  readonly publicIdentifier: typeof Schema_String.Type;
  readonly publisherArn: typeof Schema_String.Type;
  readonly status: AssociationStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const PublisherAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    publicIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_6,
    ),
    publisher: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    status: AssociationStatus,
    statusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "PublisherAssociation" }),
);

export type PublisherAssociation = {
  readonly recordArn: typeof Schema_String.Type;
  readonly publicIdentifier: typeof Schema_String.Type;
  readonly publisher: typeof Schema_String.Type;
  readonly status: AssociationStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: suspend(
      (): Codec<ValidationExceptionReason> => ValidationExceptionReason,
    ).annotate({ default: "FieldValidationFailed" }),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const CreatePublisherRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Identifier,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreatePublisherRequest = {
  readonly value: Identifier;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PublisherSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Identifier,
    identifierType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<IdentifierType> => IdentifierType).annotate({
          default: "DOMAIN",
        }),
      ),
    ),
    status: VerificationStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    publisherArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    associationCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    pendingAssociationApprovalCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PublisherSummary" }),
);

export type PublisherSummary = {
  readonly value: Identifier;
  readonly identifierType?: IdentifierType;
  readonly status: VerificationStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly publisherArn: typeof Schema_String.Type;
  readonly associationCount?: typeof Schema_Number.Type;
  readonly pendingAssociationApprovalCount?: typeof Schema_Number.Type;
};

export const CreatePublisherResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      value: Identifier,
      identifierType: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<IdentifierType> => IdentifierType).annotate({
            default: "DOMAIN",
          }),
        ),
      ),
      status: VerificationStatus,
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      domainChallenge: optionalKey(optionalRestJsonMember(DomainChallenge)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      publisherArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    }),
);

export type CreatePublisherResponseContent = {
  readonly value: Identifier;
  readonly identifierType?: IdentifierType;
  readonly status: VerificationStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly domainChallenge?: DomainChallenge;
  readonly tags?: TagMap;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly publisherArn: typeof Schema_String.Type;
};

export const GetPublisherResponseContent = CreatePublisherResponseContent;

export type GetPublisherResponseContent = {
  readonly value: Identifier;
  readonly identifierType?: IdentifierType;
  readonly status: VerificationStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly domainChallenge?: DomainChallenge;
  readonly tags?: TagMap;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly publisherArn: typeof Schema_String.Type;
};

export const ValidatePublisherResponseContent = CreatePublisherResponseContent;

export type ValidatePublisherResponseContent = {
  readonly value: Identifier;
  readonly identifierType?: IdentifierType;
  readonly status: VerificationStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly domainChallenge?: DomainChallenge;
  readonly tags?: TagMap;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly publisherArn: typeof Schema_String.Type;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const RecordTypeSchemaOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordType: RecordType,
    schema: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(16384),
    ),
  }).annotate({ identifier: "RecordTypeSchemaOverride" }),
);

export type RecordTypeSchemaOverride = {
  readonly recordType: RecordType;
  readonly schema: typeof Schema_String.Type;
};

export const UpdatedRegistryRecordArtifact = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(RegistryRecordArtifactUpload),
      ),
    }).annotate({ identifier: "UpdatedRegistryRecordArtifact" }),
);

export type UpdatedRegistryRecordArtifact = {
  readonly optionalValue?: RegistryRecordArtifactUpload;
};

export const SubmitRegistryRecordForApprovalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      status: RegistryRecordStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type SubmitRegistryRecordForApprovalResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
      ),
    }),
  );

export type UpdateRegistryRecordStatusRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateRegistryRecordStatusResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: RegistryStatus,
    }),
);

export type DeleteRegistryResponseContent = {
  readonly status: RegistryStatus;
};

export const QuarantineRegisteredWorkloadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      quarantineStatus: QuarantineStatus,
      reason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      quarantineRequestedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type QuarantineRegisteredWorkloadResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly quarantineStatus: QuarantineStatus;
  readonly reason: typeof Schema_String.Type;
  readonly quarantineRequestedAt: typeof Schema_String.Type;
};

export const UnquarantineRegisteredWorkloadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      quarantineStatus: QuarantineStatus,
    }),
  );

export type UnquarantineRegisteredWorkloadResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly quarantineStatus: QuarantineStatus;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(ResourceTagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: ResourceTagsMap;
};

export const UpdatePublisherAssociationApprovalStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      approvalStatus: AssociationApprovalStatus,
      approvalStatusReason: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(0), isMaxCodePoints(255), schemaPattern_7),
    }),
  );

export type UpdatePublisherAssociationApprovalStatusRequest = {
  readonly recordArn: typeof Schema_String.Type;
  readonly approvalStatus: AssociationApprovalStatus;
  readonly approvalStatusReason: typeof Schema_String.Type;
};

export const ApprovalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoApprovalRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoApprovalRule).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ApprovalConfiguration" }),
);

export type ApprovalConfiguration = {
  readonly autoApprovalRules?: ReadonlyArray<AutoApprovalRule>;
};

export const AutoDetectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scope: AutoDetectionScope,
    enabled: Schema_Boolean,
  }).annotate({ identifier: "AutoDetectionConfiguration" }),
);

export type AutoDetectionConfiguration = {
  readonly scope: AutoDetectionScope;
  readonly enabled: typeof Schema_Boolean.Type;
};

export const ProvenanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relation: ProvenanceRelation,
    sourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    sourceType: optionalKey(optionalRestJsonMember(SourceType)),
  }).annotate({ identifier: "ProvenanceSummary" }),
);

export type ProvenanceSummary = {
  readonly relation: ProvenanceRelation;
  readonly sourceId: typeof Schema_String.Type;
  readonly sourceType?: SourceType;
};

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        oauth2: OAuth2AuthorizationData,
      }).annotate({ title: "oauth2" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = {
  readonly oauth2: OAuth2AuthorizationData;
};

export const RegistryRecordSynchronizedSource =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          s3: S3SynchronizedSource,
        }).annotate({ title: "s3" }),
        Struct({
          gitHub: GitHubSynchronizedSource,
        }).annotate({ title: "gitHub" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RegistryRecordSynchronizedSource" }),
  );

export type RegistryRecordSynchronizedSource =
  | {
      readonly s3: S3SynchronizedSource;
    }
  | {
      readonly gitHub: GitHubSynchronizedSource;
    };

export const RegistryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RegistryFilterName,
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "RegistryFilter" }),
);

export type RegistryFilter = {
  readonly name: RegistryFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegistryRecordFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RegistryRecordFilterName,
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "RegistryRecordFilter" }),
);

export type RegistryRecordFilter = {
  readonly name: RegistryRecordFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const RecordVisibilityConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          put: RecordVisibilityConfigurationPut,
        }).annotate({ title: "put" }),
        Struct({
          delete: RecordVisibilityConfigurationDelete,
        }).annotate({ title: "delete" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RecordVisibilityConfigurationUpdate" }),
  );

export type RecordVisibilityConfigurationUpdate =
  | {
      readonly put: RecordVisibilityConfigurationPut;
    }
  | {
      readonly delete: RecordVisibilityConfigurationDelete;
    };

export const PendingRecordVisibilityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      change: RecordVisibilityConfigurationChange,
      document: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(20480),
          ),
        ),
      ),
    }).annotate({ identifier: "PendingRecordVisibilityConfiguration" }),
  );

export type PendingRecordVisibilityConfiguration = {
  readonly change: RecordVisibilityConfigurationChange;
  readonly document?: typeof Schema_String.Type;
};

export const McpServerAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tools: optionalKey(optionalRestJsonMember(McpToolsDescriptor)),
  }).annotate({ identifier: "McpServerAdditionalData" }),
);

export type McpServerAdditionalData = {
  readonly tools?: McpToolsDescriptor;
};

export const UpdatedAgentSkillsRepositoryProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AgentSkillsRepositoryProvider),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsRepositoryProvider" }),
  );

export type UpdatedAgentSkillsRepositoryProvider = {
  readonly optionalValue?: AgentSkillsRepositoryProvider;
};

export const SignatureAgentCardAdditionalData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      category: optionalKey(optionalRestJsonMember(BotCategory)),
    }).annotate({ identifier: "SignatureAgentCardAdditionalData" }),
  );

export type SignatureAgentCardAdditionalData = {
  readonly category?: BotCategory;
};

export const UpdatedBotCategory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(BotCategory)),
  }).annotate({ identifier: "UpdatedBotCategory" }),
);

export type UpdatedBotCategory = {
  readonly optionalValue?: BotCategory;
};

export const AgentSkillsSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          s3: S3SourceConfiguration,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AgentSkillsSourceConfiguration" }),
);

export type AgentSkillsSourceConfiguration = {
  readonly s3: S3SourceConfiguration;
};

export const AgentCoreRuntimeProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serverProtocol: optionalKey(
        optionalRestJsonMember(AgentCoreRuntimeServerProtocol),
      ),
    }).annotate({ identifier: "AgentCoreRuntimeProtocolConfiguration" }),
  );

export type AgentCoreRuntimeProtocolConfiguration = {
  readonly serverProtocol?: AgentCoreRuntimeServerProtocol;
};

export const UpdatedCustomDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
    }).annotate({ identifier: "UpdatedCustomDescriptorFields" }),
);

export type UpdatedCustomDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
};

export const UpdatedMcpToolsDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
    }).annotate({ identifier: "UpdatedMcpToolsDescriptorFields" }),
);

export type UpdatedMcpToolsDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
};

export const AuthorizingClaimMatchValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      claimMatchValue: ClaimMatchValueType,
      claimMatchOperator: ClaimMatchOperatorType,
    }).annotate({ identifier: "AuthorizingClaimMatchValueType" }),
);

export type AuthorizingClaimMatchValueType = {
  readonly claimMatchValue: ClaimMatchValueType;
  readonly claimMatchOperator: ClaimMatchOperatorType;
};

export const ManagedVpcResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcIdentifier: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(48),
      schemaPattern_33,
    ),
    subnetIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(15),
        isMaxCodePoints(24),
        schemaPattern_34,
      ),
    ),
    endpointIpAddressType: EndpointIpAddressType,
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(48),
            schemaPattern_35,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    routingDomain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ManagedVpcResource" }),
);

export type ManagedVpcResource = {
  readonly vpcIdentifier: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly endpointIpAddressType: EndpointIpAddressType;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagsMap;
  readonly routingDomain?: typeof Schema_String.Type;
};

export const RegistryRecordOAuthCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      providerArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_37,
      ),
      grantType: optionalKey(
        optionalRestJsonMember(RegistryRecordOAuthGrantType),
      ),
      scopes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      customParameters: optionalKey(optionalRestJsonMember(CustomParameterMap)),
      returnUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordOAuthCredentialProvider" }),
  );

export type RegistryRecordOAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly grantType?: RegistryRecordOAuthGrantType;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: CustomParameterMap;
  readonly returnUrl?: typeof Schema_String.Type;
};

export const ListPublisherAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(PublisherAssociation),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type ListPublisherAssociationsResponseContent = {
  readonly items: ReadonlyArray<PublisherAssociation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPublishersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(PublisherSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
);

export type ListPublishersResponseContent = {
  readonly items: ReadonlyArray<PublisherSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CustomMetadataSchemaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      defaultSchema: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(16384),
          ),
        ),
      ),
      recordTypeSchemaOverrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecordTypeSchemaOverride).check(isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "CustomMetadataSchemaConfiguration",
      format: "password",
    }),
  );

export type CustomMetadataSchemaConfiguration = {
  readonly defaultSchema?: typeof Schema_String.Type;
  readonly recordTypeSchemaOverrides?: ReadonlyArray<RecordTypeSchemaOverride>;
};

export const UpdatedApprovalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(optionalRestJsonMember(ApprovalConfiguration)),
    }).annotate({ identifier: "UpdatedApprovalConfiguration" }),
);

export type UpdatedApprovalConfiguration = {
  readonly optionalValue?: ApprovalConfiguration;
};

export const AutoDetection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: AutoDetectionConfiguration,
    status: AutoDetectionStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AutoDetection" }),
);

export type AutoDetection = {
  readonly configuration: AutoDetectionConfiguration;
  readonly status: AutoDetectionStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const UpdatedAutoDetectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AutoDetectionConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAutoDetectionConfiguration" }),
  );

export type UpdatedAutoDetectionConfiguration = {
  readonly optionalValue?: AutoDetectionConfiguration;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryArn: Schema_String.check(
      isMinCodePoints(46),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    recordId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_15,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_9,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    recordType: RecordType,
    recordVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    status: RegistryRecordStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    createdByAutoDetection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_16,
        ),
      ),
    ),
    provenanceSummaryList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProvenanceSummary).check(isMaxLength(1)),
      ),
    ),
    publisherAssociation: optionalKey(
      optionalRestJsonMember(RegistryRecordPublisherAssociation),
    ),
    customMetadataSchemaComplianceStatus: optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaComplianceStatus),
    ),
    quarantineStatus: optionalKey(optionalRestJsonMember(QuarantineStatus)),
  }).annotate({ identifier: "RegistryRecordSummary" }),
);

export type RegistryRecordSummary = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly recordVersion: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly provenanceSummaryList?: ReadonlyArray<ProvenanceSummary>;
  readonly publisherAssociation?: RegistryRecordPublisherAssociation;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
  readonly quarantineStatus?: QuarantineStatus;
};

export const CreateRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      status: RegistryRecordStatus,
      authorizationData: optionalKey(optionalRestJsonMember(AuthorizationData)),
    }),
  );

export type CreateRegistryRecordResponseContent = {
  readonly recordArn: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly authorizationData?: AuthorizationData;
};

export const ListRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryFilter).check(isMaxLength(10)),
      ),
    ),
  }),
);

export type ListRegistriesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryFilter>;
};

export const ListRegistryRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryRecordFilter).check(isMaxLength(10)),
      ),
    ),
  }),
);

export type ListRegistryRecordsRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryRecordFilter>;
};

export const RecordVisibilityConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      current: optionalKey(
        optionalRestJsonMember(CurrentRecordVisibilityConfiguration),
      ),
      pending: optionalKey(
        optionalRestJsonMember(PendingRecordVisibilityConfiguration),
      ),
    }).annotate({ identifier: "RecordVisibilityConfigurationState" }),
  );

export type RecordVisibilityConfigurationState = {
  readonly current?: CurrentRecordVisibilityConfiguration;
  readonly pending?: PendingRecordVisibilityConfiguration;
};

export const UpdatedSignatureAgentCardAdditionalDataFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      category: optionalKey(optionalRestJsonMember(UpdatedBotCategory)),
    }).annotate({
      identifier: "UpdatedSignatureAgentCardAdditionalDataFields",
    }),
  );

export type UpdatedSignatureAgentCardAdditionalDataFields = {
  readonly category?: UpdatedBotCategory;
};

export const UpdatedAgentSkillsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AgentSkillsSourceConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsSourceConfiguration" }),
  );

export type UpdatedAgentSkillsSourceConfiguration = {
  readonly optionalValue?: AgentSkillsSourceConfiguration;
};

export const UpdatedCustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedCustomDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedCustomDescriptor" }),
);

export type UpdatedCustomDescriptor = {
  readonly optionalValue?: UpdatedCustomDescriptorFields;
};

export const UpdatedMcpToolsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedMcpToolsDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpToolsDescriptor" }),
);

export type UpdatedMcpToolsDescriptor = {
  readonly optionalValue?: UpdatedMcpToolsDescriptorFields;
};

export const CustomClaimValidationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inboundTokenClaimName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_30,
    ),
    inboundTokenClaimValueType: InboundTokenClaimValueType,
    authorizingClaimMatchValue: AuthorizingClaimMatchValueType,
  }).annotate({ identifier: "CustomClaimValidationType" }),
);

export type CustomClaimValidationType = {
  readonly inboundTokenClaimName: typeof Schema_String.Type;
  readonly inboundTokenClaimValueType: InboundTokenClaimValueType;
  readonly authorizingClaimMatchValue: AuthorizingClaimMatchValueType;
};

export const PrivateEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        selfManagedLatticeResource: SelfManagedLatticeResource,
      }).annotate({ title: "selfManagedLatticeResource" }),
      Struct({
        managedVpcResource: ManagedVpcResource,
      }).annotate({ title: "managedVpcResource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateEndpoint" }),
);

export type PrivateEndpoint =
  | {
      readonly selfManagedLatticeResource: SelfManagedLatticeResource;
    }
  | {
      readonly managedVpcResource: ManagedVpcResource;
    };

export const RegistryRecordCredentialProviderUnion =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oauthCredentialProvider: RegistryRecordOAuthCredentialProvider,
        }).annotate({ title: "oauthCredentialProvider" }),
        Struct({
          iamCredentialProvider: RegistryRecordIamCredentialProvider,
        }).annotate({ title: "iamCredentialProvider" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RegistryRecordCredentialProviderUnion" }),
  );

export type RegistryRecordCredentialProviderUnion =
  | {
      readonly oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    }
  | {
      readonly iamCredentialProvider: RegistryRecordIamCredentialProvider;
    };

export const UpdatedCustomMetadataSchemaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(CustomMetadataSchemaConfiguration),
      ),
    }).annotate({ identifier: "UpdatedCustomMetadataSchemaConfiguration" }),
  );

export type UpdatedCustomMetadataSchemaConfiguration = {
  readonly optionalValue?: CustomMetadataSchemaConfiguration;
};

export const ListRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type ListRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdatedSignatureAgentCardAdditionalData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedSignatureAgentCardAdditionalDataFields),
      ),
    }).annotate({ identifier: "UpdatedSignatureAgentCardAdditionalData" }),
  );

export type UpdatedSignatureAgentCardAdditionalData = {
  readonly optionalValue?: UpdatedSignatureAgentCardAdditionalDataFields;
};

export const UpdatedMcpServerAdditionalDataFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tools: optionalKey(optionalRestJsonMember(UpdatedMcpToolsDescriptor)),
    }).annotate({ identifier: "UpdatedMcpServerAdditionalDataFields" }),
  );

export type UpdatedMcpServerAdditionalDataFields = {
  readonly tools?: UpdatedMcpToolsDescriptor;
};

export const PrivateEndpointOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domain: Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
    privateEndpoint: PrivateEndpoint,
  }).annotate({ identifier: "PrivateEndpointOverride" }),
);

export type PrivateEndpointOverride = {
  readonly domain: typeof Schema_String.Type;
  readonly privateEndpoint: PrivateEndpoint;
};

export const RegistryRecordCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderType: RegistryRecordCredentialProviderType,
      credentialProvider: RegistryRecordCredentialProviderUnion,
    }).annotate({
      identifier: "RegistryRecordCredentialProviderConfiguration",
    }),
  );

export type RegistryRecordCredentialProviderConfiguration = {
  readonly credentialProviderType: RegistryRecordCredentialProviderType;
  readonly credentialProvider: RegistryRecordCredentialProviderUnion;
};

export const UpdatedMcpServerAdditionalData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedMcpServerAdditionalDataFields),
      ),
    }).annotate({ identifier: "UpdatedMcpServerAdditionalData" }),
);

export type UpdatedMcpServerAdditionalData = {
  readonly optionalValue?: UpdatedMcpServerAdditionalDataFields;
};

export const CustomJWTAuthorizerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoveryUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_27,
      ),
      allowedAudience: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ).check(isMinLength(1)),
        ),
      ),
      allowedClients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ).check(isMinLength(1)),
        ),
      ),
      allowedScopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_28,
            ),
          ).check(isMinLength(1)),
        ),
      ),
      customClaims: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomClaimValidationType).check(isMinLength(1)),
        ),
      ),
      privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
      privateEndpointOverrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "CustomJWTAuthorizerConfiguration" }),
  );

export type CustomJWTAuthorizerConfiguration = {
  readonly discoveryUrl: typeof Schema_String.Type;
  readonly allowedAudience?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedClients?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedScopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customClaims?: ReadonlyArray<CustomClaimValidationType>;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
};

export const DescriptorSourceFromUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_31,
    ),
    credentialProviderConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryRecordCredentialProviderConfiguration).check(
          isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescriptorSourceFromUrl" }),
);

export type DescriptorSourceFromUrl = {
  readonly url: typeof Schema_String.Type;
  readonly credentialProviderConfigurations?: ReadonlyArray<RegistryRecordCredentialProviderConfiguration>;
};

export const AuthorizerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customJWTAuthorizer: CustomJWTAuthorizerConfiguration,
      }).annotate({ title: "customJWTAuthorizer" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizerConfiguration" }),
);

export type AuthorizerConfiguration = {
  readonly customJWTAuthorizer: CustomJWTAuthorizerConfiguration;
};

export const DescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromUrl: optionalKey(optionalRestJsonMember(DescriptorSourceFromUrl)),
  }).annotate({ identifier: "DescriptorSource" }),
);

export type DescriptorSource = {
  readonly fromUrl?: DescriptorSourceFromUrl;
};

export const DiscoveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    authorizerType: optionalKey(optionalRestJsonMember(RegistryAuthorizerType)),
  }).annotate({ identifier: "DiscoveryConfiguration" }),
);

export type DiscoveryConfiguration = {
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly authorizerType?: RegistryAuthorizerType;
};

export const UpdatedAuthorizerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAuthorizerConfiguration" }),
);

export type UpdatedAuthorizerConfiguration = {
  readonly optionalValue?: AuthorizerConfiguration;
};

export const AgentCoreRuntimeSourceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      protocolConfiguration: optionalKey(
        optionalRestJsonMember(AgentCoreRuntimeProtocolConfiguration),
      ),
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
        ),
      ),
    }).annotate({ identifier: "AgentCoreRuntimeSourceDetails" }),
);

export type AgentCoreRuntimeSourceDetails = {
  readonly protocolConfiguration?: AgentCoreRuntimeProtocolConfiguration;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const AgentCoreGatewaySourceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      protocolType: optionalKey(
        optionalRestJsonMember(AgentCoreGatewayProtocolType),
      ),
      authorizerType: optionalKey(optionalRestJsonMember(Schema_String)),
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
        ),
      ),
    }).annotate({ identifier: "AgentCoreGatewaySourceDetails" }),
);

export type AgentCoreGatewaySourceDetails = {
  readonly protocolType?: AgentCoreGatewayProtocolType;
  readonly authorizerType?: typeof Schema_String.Type;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const McpServerDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    additionalData: optionalKey(
      optionalRestJsonMember(McpServerAdditionalData),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "McpServerDescriptor" }),
);

export type McpServerDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: McpServerAdditionalData;
  readonly source?: DescriptorSource;
};

export const A2aAgentCardDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "A2aAgentCardDescriptor" }),
);

export type A2aAgentCardDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const HttpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "HttpDescriptor" }),
);

export type HttpDescriptor = {
  readonly source?: DescriptorSource;
};

export const AgUiDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgUiDescriptor" }),
);

export type AgUiDescriptor = {
  readonly source?: DescriptorSource;
};

export const SignatureAgentCardDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(102400),
          ),
        ),
      ),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      source: optionalKey(optionalRestJsonMember(DescriptorSource)),
      additionalData: optionalKey(
        optionalRestJsonMember(SignatureAgentCardAdditionalData),
      ),
    }).annotate({ identifier: "SignatureAgentCardDescriptor" }),
);

export type SignatureAgentCardDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
  readonly additionalData?: SignatureAgentCardAdditionalData;
};

export const AgentSkillsMdDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgentSkillsMdDescriptor" }),
);

export type AgentSkillsMdDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const AgentSkillsPackageDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: optionalKey(optionalRestJsonMember(DescriptorSource)),
    }).annotate({ identifier: "AgentSkillsPackageDescriptor" }),
);

export type AgentSkillsPackageDescriptor = {
  readonly source?: DescriptorSource;
};

export const UpdatedDescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "UpdatedDescriptorSource" }),
);

export type UpdatedDescriptorSource = {
  readonly optionalValue?: DescriptorSource;
};

export const CreateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    discoveryConfiguration: optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    approvalConfiguration: optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaConfiguration),
    ),
    autoDetectionConfiguration: optionalKey(
      optionalRestJsonMember(AutoDetectionConfiguration),
    ),
    recordVisibilityConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(20480),
        ),
      ),
    ),
  }),
);

export type CreateRegistryRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly autoDetectionConfiguration?: AutoDetectionConfiguration;
  readonly recordVisibilityConfiguration?: typeof Schema_String.Type;
};

export const GetRegistryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(16),
      schemaPattern_14,
    ),
    registryArn: Schema_String.check(
      isMinCodePoints(46),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    discoveryConfiguration: optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    approvalConfiguration: optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaConfiguration),
    ),
    status: RegistryStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    autoDetection: optionalKey(optionalRestJsonMember(AutoDetection)),
    recordVisibilityConfigurationState: optionalKey(
      optionalRestJsonMember(RecordVisibilityConfigurationState),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type GetRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly recordVisibilityConfigurationState?: RecordVisibilityConfigurationState;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRegistryResponseContent = GetRegistryResponseContent;

export type UpdateRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly recordVisibilityConfigurationState?: RecordVisibilityConfigurationState;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const RegistrySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(16),
      schemaPattern_14,
    ),
    registryArn: Schema_String.check(
      isMinCodePoints(46),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    discoveryConfiguration: optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    status: RegistryStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    autoDetection: optionalKey(optionalRestJsonMember(AutoDetection)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RegistrySummary" }),
);

export type RegistrySummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdatedDiscoveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(UpdatedAuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedDiscoveryConfiguration" }),
);

export type UpdatedDiscoveryConfiguration = {
  readonly authorizerConfiguration?: UpdatedAuthorizerConfiguration;
};

export const SourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentcoreRuntime: AgentCoreRuntimeSourceDetails,
      }).annotate({ title: "agentcoreRuntime" }),
      Struct({
        agentcoreGateway: AgentCoreGatewaySourceDetails,
      }).annotate({ title: "agentcoreGateway" }),
      Struct({
        quickAgent: QuickAgentSourceDetails,
      }).annotate({ title: "quickAgent" }),
      Struct({
        devopsAgentAgentSpace: DevOpsAgentAgentSpaceSourceDetails,
      }).annotate({ title: "devopsAgentAgentSpace" }),
      Struct({
        eksDeployment: EksDeploymentSourceDetails,
      }).annotate({ title: "eksDeployment" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceDetails" }),
);

export type SourceDetails =
  | {
      readonly agentcoreRuntime: AgentCoreRuntimeSourceDetails;
    }
  | {
      readonly agentcoreGateway: AgentCoreGatewaySourceDetails;
    }
  | {
      readonly quickAgent: QuickAgentSourceDetails;
    }
  | {
      readonly devopsAgentAgentSpace: DevOpsAgentAgentSpaceSourceDetails;
    }
  | {
      readonly eksDeployment: EksDeploymentSourceDetails;
    };

export const AgentSkillsAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    skillMd: optionalKey(optionalRestJsonMember(AgentSkillsMdDescriptor)),
    skillPackage: optionalKey(
      optionalRestJsonMember(AgentSkillsPackageDescriptor),
    ),
    repositoryProvider: optionalKey(
      optionalRestJsonMember(AgentSkillsRepositoryProvider),
    ),
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(AgentSkillsSourceConfiguration),
    ),
  }).annotate({ identifier: "AgentSkillsAdditionalData" }),
);

export type AgentSkillsAdditionalData = {
  readonly skillMd?: AgentSkillsMdDescriptor;
  readonly skillPackage?: AgentSkillsPackageDescriptor;
  readonly repositoryProvider?: AgentSkillsRepositoryProvider;
  readonly sourceConfiguration?: AgentSkillsSourceConfiguration;
};

export const UpdatedAgentSkillsPackageDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AgentSkillsPackageDescriptor),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsPackageDescriptor" }),
  );

export type UpdatedAgentSkillsPackageDescriptor = {
  readonly optionalValue?: AgentSkillsPackageDescriptor;
};

export const UpdatedMcpServerDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
      additionalData: optionalKey(
        optionalRestJsonMember(UpdatedMcpServerAdditionalData),
      ),
    }).annotate({ identifier: "UpdatedMcpServerDescriptorFields" }),
  );

export type UpdatedMcpServerDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
  readonly additionalData?: UpdatedMcpServerAdditionalData;
};

export const UpdatedA2aAgentCardDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
    }).annotate({ identifier: "UpdatedA2aAgentCardDescriptorFields" }),
  );

export type UpdatedA2aAgentCardDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedHttpDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
    }).annotate({ identifier: "UpdatedHttpDescriptorFields" }),
);

export type UpdatedHttpDescriptorFields = {
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedAgUiDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
    }).annotate({ identifier: "UpdatedAgUiDescriptorFields" }),
);

export type UpdatedAgUiDescriptorFields = {
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedSignatureAgentCardDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
      additionalData: optionalKey(
        optionalRestJsonMember(UpdatedSignatureAgentCardAdditionalData),
      ),
    }).annotate({ identifier: "UpdatedSignatureAgentCardDescriptorFields" }),
  );

export type UpdatedSignatureAgentCardDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
  readonly additionalData?: UpdatedSignatureAgentCardAdditionalData;
};

export const UpdatedAgentSkillsMdDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: optionalKey(optionalRestJsonMember(UpdatedDescriptorSource)),
    }).annotate({ identifier: "UpdatedAgentSkillsMdDescriptorFields" }),
  );

export type UpdatedAgentSkillsMdDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
};

export const ListRegistriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registries: Schema_Array(RegistrySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }),
);

export type ListRegistriesResponseContent = {
  readonly registries: ReadonlyArray<RegistrySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
    discoveryConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedDiscoveryConfiguration),
    ),
    approvalConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedCustomMetadataSchemaConfiguration),
    ),
    autoDetectionConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedAutoDetectionConfiguration),
    ),
    recordVisibilityConfiguration: optionalKey(
      optionalRestJsonMember(RecordVisibilityConfigurationUpdate),
    ),
  }),
);

export type UpdateRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly discoveryConfiguration?: UpdatedDiscoveryConfiguration;
  readonly approvalConfiguration?: UpdatedApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: UpdatedCustomMetadataSchemaConfiguration;
  readonly autoDetectionConfiguration?: UpdatedAutoDetectionConfiguration;
  readonly recordVisibilityConfiguration?: RecordVisibilityConfigurationUpdate;
};

export const Provenance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relation: ProvenanceRelation,
    sourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    sourceType: optionalKey(optionalRestJsonMember(SourceType)),
    sourceDetails: optionalKey(optionalRestJsonMember(SourceDetails)),
  }).annotate({ identifier: "Provenance" }),
);

export type Provenance = {
  readonly relation: ProvenanceRelation;
  readonly sourceId: typeof Schema_String.Type;
  readonly sourceType?: SourceType;
  readonly sourceDetails?: SourceDetails;
};

export const AgentSkillsDefinitionDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(102400),
          ),
        ),
      ),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      additionalData: optionalKey(
        optionalRestJsonMember(AgentSkillsAdditionalData),
      ),
    }).annotate({ identifier: "AgentSkillsDefinitionDescriptor" }),
);

export type AgentSkillsDefinitionDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: AgentSkillsAdditionalData;
};

export const UpdatedMcpServerDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedMcpServerDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpServerDescriptor" }),
);

export type UpdatedMcpServerDescriptor = {
  readonly optionalValue?: UpdatedMcpServerDescriptorFields;
};

export const UpdatedA2aAgentCardDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedA2aAgentCardDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedA2aAgentCardDescriptor" }),
);

export type UpdatedA2aAgentCardDescriptor = {
  readonly optionalValue?: UpdatedA2aAgentCardDescriptorFields;
};

export const UpdatedHttpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedHttpDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedHttpDescriptor" }),
);

export type UpdatedHttpDescriptor = {
  readonly optionalValue?: UpdatedHttpDescriptorFields;
};

export const UpdatedAgUiDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedAgUiDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedAgUiDescriptor" }),
);

export type UpdatedAgUiDescriptor = {
  readonly optionalValue?: UpdatedAgUiDescriptorFields;
};

export const UpdatedSignatureAgentCardDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedSignatureAgentCardDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedSignatureAgentCardDescriptor" }),
  );

export type UpdatedSignatureAgentCardDescriptor = {
  readonly optionalValue?: UpdatedSignatureAgentCardDescriptorFields;
};

export const UpdatedAgentSkillsMdDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsMdDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsMdDescriptor" }),
);

export type UpdatedAgentSkillsMdDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsMdDescriptorFields;
};

export const Descriptors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mcpServer: optionalKey(optionalRestJsonMember(McpServerDescriptor)),
    a2aAgentCard: optionalKey(optionalRestJsonMember(A2aAgentCardDescriptor)),
    agentSkillsDefinition: optionalKey(
      optionalRestJsonMember(AgentSkillsDefinitionDescriptor),
    ),
    custom: optionalKey(optionalRestJsonMember(CustomDescriptor)),
    http: optionalKey(optionalRestJsonMember(HttpDescriptor)),
    agui: optionalKey(optionalRestJsonMember(AgUiDescriptor)),
    signatureAgentCard: optionalKey(
      optionalRestJsonMember(SignatureAgentCardDescriptor),
    ),
  }).annotate({ identifier: "Descriptors" }),
);

export type Descriptors = {
  readonly mcpServer?: McpServerDescriptor;
  readonly a2aAgentCard?: A2aAgentCardDescriptor;
  readonly agentSkillsDefinition?: AgentSkillsDefinitionDescriptor;
  readonly custom?: CustomDescriptor;
  readonly http?: HttpDescriptor;
  readonly agui?: AgUiDescriptor;
  readonly signatureAgentCard?: SignatureAgentCardDescriptor;
};

export const UpdatedAgentSkillsAdditionalDataFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      skillMd: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsMdDescriptor),
      ),
      skillPackage: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsPackageDescriptor),
      ),
      repositoryProvider: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsRepositoryProvider),
      ),
      sourceConfiguration: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsSourceConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsAdditionalDataFields" }),
  );

export type UpdatedAgentSkillsAdditionalDataFields = {
  readonly skillMd?: UpdatedAgentSkillsMdDescriptor;
  readonly skillPackage?: UpdatedAgentSkillsPackageDescriptor;
  readonly repositoryProvider?: UpdatedAgentSkillsRepositoryProvider;
  readonly sourceConfiguration?: UpdatedAgentSkillsSourceConfiguration;
};

export const CreateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_9,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      recordType: RecordType,
      descriptors: optionalKey(optionalRestJsonMember(Descriptors)),
      artifact: optionalKey(
        optionalRestJsonMember(RegistryRecordArtifactUpload),
      ),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      provenance: optionalKey(
        optionalRestJsonMember(Schema_Array(Provenance).check(isMaxLength(1))),
      ),
      customMetadata: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors?: Descriptors;
  readonly artifact?: RegistryRecordArtifactUpload;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly customMetadata?: typeof Json.Type;
  readonly tags?: TagsMap;
};

export const GetRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_9,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      recordType: RecordType,
      descriptors: optionalKey(optionalRestJsonMember(Descriptors)),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      provenance: optionalKey(
        optionalRestJsonMember(Schema_Array(Provenance).check(isMaxLength(1))),
      ),
      createdByAutoDetection: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_16,
          ),
        ),
      ),
      customMetadata: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      customMetadataSchemaComplianceStatus: optionalKey(
        optionalRestJsonMember(CustomMetadataSchemaComplianceStatus),
      ),
      quarantineStatus: optionalKey(optionalRestJsonMember(QuarantineStatus)),
      quarantinedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_16,
          ),
        ),
      ),
      quarantinedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      quarantineReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      publisherAssociation: optionalKey(
        optionalRestJsonMember(RegistryRecordPublisherAssociation),
      ),
      artifact: optionalKey(
        optionalRestJsonMember(RegistryRecordArtifactDownload),
      ),
      synchronizedSource: optionalKey(
        optionalRestJsonMember(RegistryRecordSynchronizedSource),
      ),
    }),
  );

export type GetRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors?: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly customMetadata?: typeof Json.Type;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
  readonly quarantineStatus?: QuarantineStatus;
  readonly quarantinedBy?: typeof Schema_String.Type;
  readonly quarantinedAt?: typeof Schema_String.Type;
  readonly quarantineReason?: typeof Schema_String.Type;
  readonly publisherAssociation?: RegistryRecordPublisherAssociation;
  readonly artifact?: RegistryRecordArtifactDownload;
  readonly synchronizedSource?: RegistryRecordSynchronizedSource;
};

export const UpdateRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_15,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_9,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      recordType: RecordType,
      descriptors: optionalKey(optionalRestJsonMember(Descriptors)),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      provenance: optionalKey(
        optionalRestJsonMember(Schema_Array(Provenance).check(isMaxLength(1))),
      ),
      createdByAutoDetection: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_16,
          ),
        ),
      ),
      customMetadata: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      customMetadataSchemaComplianceStatus: optionalKey(
        optionalRestJsonMember(CustomMetadataSchemaComplianceStatus),
      ),
      quarantineStatus: optionalKey(optionalRestJsonMember(QuarantineStatus)),
      quarantinedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_16,
          ),
        ),
      ),
      quarantinedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      quarantineReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      authorizationData: optionalKey(optionalRestJsonMember(AuthorizationData)),
    }),
  );

export type UpdateRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors?: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly customMetadata?: typeof Json.Type;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
  readonly quarantineStatus?: QuarantineStatus;
  readonly quarantinedBy?: typeof Schema_String.Type;
  readonly quarantinedAt?: typeof Schema_String.Type;
  readonly quarantineReason?: typeof Schema_String.Type;
  readonly authorizationData?: AuthorizationData;
};

export const UpdatedAgentSkillsAdditionalData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsAdditionalDataFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsAdditionalData" }),
  );

export type UpdatedAgentSkillsAdditionalData = {
  readonly optionalValue?: UpdatedAgentSkillsAdditionalDataFields;
};

export const UpdatedAgentSkillsDefinitionDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      data: optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      additionalData: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsAdditionalData),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDefinitionDescriptorFields" }),
  );

export type UpdatedAgentSkillsDefinitionDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly additionalData?: UpdatedAgentSkillsAdditionalData;
};

export const UpdatedAgentSkillsDefinitionDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsDefinitionDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDefinitionDescriptor" }),
  );

export type UpdatedAgentSkillsDefinitionDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsDefinitionDescriptorFields;
};

export const UpdatedDescriptorsFields = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mcpServer: optionalKey(optionalRestJsonMember(UpdatedMcpServerDescriptor)),
    a2aAgentCard: optionalKey(
      optionalRestJsonMember(UpdatedA2aAgentCardDescriptor),
    ),
    agentSkillsDefinition: optionalKey(
      optionalRestJsonMember(UpdatedAgentSkillsDefinitionDescriptor),
    ),
    custom: optionalKey(optionalRestJsonMember(UpdatedCustomDescriptor)),
    http: optionalKey(optionalRestJsonMember(UpdatedHttpDescriptor)),
    agui: optionalKey(optionalRestJsonMember(UpdatedAgUiDescriptor)),
    signatureAgentCard: optionalKey(
      optionalRestJsonMember(UpdatedSignatureAgentCardDescriptor),
    ),
  }).annotate({ identifier: "UpdatedDescriptorsFields" }),
);

export type UpdatedDescriptorsFields = {
  readonly mcpServer?: UpdatedMcpServerDescriptor;
  readonly a2aAgentCard?: UpdatedA2aAgentCardDescriptor;
  readonly agentSkillsDefinition?: UpdatedAgentSkillsDefinitionDescriptor;
  readonly custom?: UpdatedCustomDescriptor;
  readonly http?: UpdatedHttpDescriptor;
  readonly agui?: UpdatedAgUiDescriptor;
  readonly signatureAgentCard?: UpdatedSignatureAgentCardDescriptor;
};

export const UpdatedDescriptors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedDescriptorsFields),
    ),
  }).annotate({ identifier: "UpdatedDescriptors" }),
);

export type UpdatedDescriptors = {
  readonly optionalValue?: UpdatedDescriptorsFields;
};

export const UpdateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_9,
          ),
        ),
      ),
      displayName: optionalKey(optionalRestJsonMember(UpdatedDisplayName)),
      description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
      recordType: optionalKey(optionalRestJsonMember(RecordType)),
      descriptors: optionalKey(optionalRestJsonMember(UpdatedDescriptors)),
      artifact: optionalKey(
        optionalRestJsonMember(UpdatedRegistryRecordArtifact),
      ),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      customMetadata: optionalKey(
        optionalRestJsonMember(UpdatedCustomMetadataMap),
      ),
      triggerSynchronization: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      forceAuthentication: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      provenance: optionalKey(
        optionalRestJsonMember(Schema_Array(Provenance).check(isMaxLength(1))),
      ),
    }),
);

export type UpdateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly displayName?: UpdatedDisplayName;
  readonly description?: UpdatedDescription;
  readonly recordType?: RecordType;
  readonly descriptors?: UpdatedDescriptors;
  readonly artifact?: UpdatedRegistryRecordArtifact;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly customMetadata?: UpdatedCustomMetadataMap;
  readonly triggerSynchronization?: typeof Schema_Boolean.Type;
  readonly forceAuthentication?: typeof Schema_Boolean.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
};
