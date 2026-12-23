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
  isPattern(new globalThis.RegExp("^[a-f0-9]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("arn:aws:iam:.*:[0-9]+:", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-\\s]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,4}(-[a-z]+){1,3}(-[0-9]+)?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:iam:.*:[0-9]+:", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:([a-z\\d-]+):profile:.*:.*:.+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_-]+\\/\\d{4}-\\d{2}-\\d{2}T\\d{2}-\\d{2}-\\d{2}Z$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[a-z0-9]{1,10}:profile$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w!@#\\-.?,\\s]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][\\w!@#.-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:kms:.*:[0-9]+:", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9.-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w/!@#+=.-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\d+|\\$[A-Za-z0-9_]+)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

export const AddProfileKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String.check(schemaPattern),
    KeyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type AddProfileKeyRequest = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly KeyName: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly DomainName: typeof Schema_String.Type;
};

export const AddProfileKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Values: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
      ),
    }),
);

export type AddProfileKeyResponseContent = {
  readonly KeyName?: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const BadRequestException = AccessDeniedException;

export type BadRequestException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociateStreamForSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DestinationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      DestinationRoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_3,
      ),
    }),
  );

export type AssociateStreamForSegmentsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DestinationArn: typeof Schema_String.Type;
  readonly DestinationRoleArn: typeof Schema_String.Type;
};

export const BatchGetProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ProfileIds: Schema_Array(Schema_String.check(schemaPattern)).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }),
);

export type BatchGetProfileRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateDomainReplicaDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Region: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(31),
        schemaPattern_6,
      ),
      KmsKey: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      DeadLetterQueueUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type CreateDomainReplicaDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
  readonly KmsKey: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }),
);

export type ConflictException = {
  readonly Message: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const CreateIntegrationWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkflowId: Schema_String.check(schemaPattern),
      Message: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
  );

export type CreateIntegrationWorkflowResponseContent = {
  readonly WorkflowId: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileId: Schema_String.check(schemaPattern),
    }),
);

export type CreateProfileResponseContent = {
  readonly ProfileId: typeof Schema_String.Type;
};

export const CreateSegmentEstimateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      EstimateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      StatusCode: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateSegmentEstimateResponse = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly EstimateId?: typeof Schema_String.Type;
  readonly StatusCode?: typeof Schema_Number.Type;
};

export const CreateSegmentSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateSegmentSnapshotResponseContent = {
  readonly SnapshotId: typeof Schema_String.Type;
};

export const CreateUploadJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: Schema_String.check(schemaPattern),
    }),
);

export type CreateUploadJobResponseContent = {
  readonly JobId: typeof Schema_String.Type;
};

export const DeleteCalculatedAttributeDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      CalculatedAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteCalculatedAttributeDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly CalculatedAttributeName: typeof Schema_String.Type;
};

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDomainRequest = {
  readonly DomainName: typeof Schema_String.Type;
};

export const DeleteDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
    }),
);

export type DeleteDomainResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteDomainLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    LayoutDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDomainLayoutRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly LayoutDefinitionName: typeof Schema_String.Type;
};

export const DeleteDomainLayoutResponseContent = DeleteDomainResponseContent;

export type DeleteDomainLayoutResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteDomainObjectTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
);

export type DeleteDomainObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
};

export const DeleteEventStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventStreamName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteEventStreamRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventStreamName: typeof Schema_String.Type;
};

export const DeleteEventTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventTriggerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteEventTriggerRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventTriggerName: typeof Schema_String.Type;
};

export const DeleteEventTriggerResponseContent = DeleteDomainResponseContent;

export type DeleteEventTriggerResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type DeleteIntegrationRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
};

export const DeleteIntegrationResponseContent = DeleteDomainResponseContent;

export type DeleteIntegrationResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String.check(schemaPattern),
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteProfileRequest = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly DomainName: typeof Schema_String.Type;
};

export const DeleteProfileResponseContent = AccessDeniedException;

export type DeleteProfileResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteProfileKeyRequest = AddProfileKeyRequest;

export type DeleteProfileKeyRequest = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly KeyName: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly DomainName: typeof Schema_String.Type;
};

export const DeleteProfileKeyResponseContent = AccessDeniedException;

export type DeleteProfileKeyResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteProfileObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String.check(schemaPattern),
    ProfileObjectUniqueKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
    ),
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteProfileObjectRequest = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly ProfileObjectUniqueKey: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly DomainName: typeof Schema_String.Type;
};

export const DeleteProfileObjectResponseContent = AccessDeniedException;

export type DeleteProfileObjectResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteProfileObjectTypeRequest = DeleteDomainObjectTypeRequest;

export type DeleteProfileObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
};

export const DeleteProfileObjectTypeResponseContent =
  DeleteDomainResponseContent;

export type DeleteProfileObjectTypeResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    RecommenderName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeleteRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
};

export const DeleteRecommenderFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      RecommenderFilterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
    }),
);

export type DeleteRecommenderFilterRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderFilterName: typeof Schema_String.Type;
};

export const DeleteRecommenderFilterResponseContent =
  DeleteDomainResponseContent;

export type DeleteRecommenderFilterResponseContent = {
  readonly Message: typeof Schema_String.Type;
};

export const DeleteRecommenderSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      RecommenderSchemaName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type DeleteRecommenderSchemaRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderSchemaName: typeof Schema_String.Type;
};

export const DeleteSegmentDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type DeleteSegmentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
};

export const DeleteSegmentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type DeleteSegmentDefinitionResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteSegmentSubscriptionRequest = DeleteSegmentDefinitionRequest;

export type DeleteSegmentSubscriptionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
};

export const DeleteSegmentSubscriptionResponseContent =
  DeleteSegmentDefinitionResponseContent;

export type DeleteSegmentSubscriptionResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    WorkflowId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type DeleteWorkflowRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly WorkflowId: typeof Schema_String.Type;
};

export const DetectProfileObjectTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Objects: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256000),
        ),
      )
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(5)),
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type DetectProfileObjectTypeRequest = {
  readonly Objects: ReadonlyArray<typeof Schema_String.Type>;
  readonly DomainName: typeof Schema_String.Type;
};

export const DisassociateStreamForSegmentsRequest = DeleteDomainRequest;

export type DisassociateStreamForSegmentsRequest = {
  readonly DomainName: typeof Schema_String.Type;
};

export const DisassociateStreamForSegmentsResponseContent =
  DeleteSegmentDefinitionResponseContent;

export type DisassociateStreamForSegmentsResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetAutoMergingPreviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      NumberOfMatchesInSample: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      NumberOfProfilesInSample: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      NumberOfProfilesWillBeMerged: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetAutoMergingPreviewResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NumberOfMatchesInSample?: typeof Schema_Number.Type;
  readonly NumberOfProfilesInSample?: typeof Schema_Number.Type;
  readonly NumberOfProfilesWillBeMerged?: typeof Schema_Number.Type;
};

export const GetCalculatedAttributeDefinitionRequest =
  DeleteCalculatedAttributeDefinitionRequest;

export type GetCalculatedAttributeDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly CalculatedAttributeName: typeof Schema_String.Type;
};

export const GetCalculatedAttributeForProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileId: Schema_String.check(schemaPattern),
      CalculatedAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
  );

export type GetCalculatedAttributeForProfileRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly CalculatedAttributeName: typeof Schema_String.Type;
};

export const GetCalculatedAttributeForProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      IsDataPartial: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      LastObjectTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetCalculatedAttributeForProfileResponseContent = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly IsDataPartial?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly LastObjectTimestamp?: typeof Schema_Number.Type;
};

export const GetDomainRequest = DeleteDomainRequest;

export type GetDomainRequest = {
  readonly DomainName: typeof Schema_String.Type;
};

export const GetDomainLayoutRequest = DeleteDomainLayoutRequest;

export type GetDomainLayoutRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly LayoutDefinitionName: typeof Schema_String.Type;
};

export const GetDomainObjectTypeRequest = DeleteDomainObjectTypeRequest;

export type GetDomainObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
};

export const GetDomainReplicaDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Region: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(31),
        schemaPattern_6,
      ),
    }),
  );

export type GetDomainReplicaDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
};

export const GetEventStreamRequest = DeleteEventStreamRequest;

export type GetEventStreamRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventStreamName: typeof Schema_String.Type;
};

export const GetEventTriggerRequest = DeleteEventTriggerRequest;

export type GetEventTriggerRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventTriggerName: typeof Schema_String.Type;
};

export const GetIdentityResolutionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      JobId: Schema_String.check(schemaPattern),
    }),
);

export type GetIdentityResolutionJobRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly JobId: typeof Schema_String.Type;
};

export const GetIntegrationRequest = DeleteIntegrationRequest;

export type GetIntegrationRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
};

export const GetMatchesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type GetMatchesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
};

export const GetObjectTypeAttributeStatisticsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      AttributeName: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    }),
  );

export type GetObjectTypeAttributeStatisticsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly AttributeName: typeof Schema_String.Type;
};

export const GetProfileHistoryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileId: Schema_String.check(schemaPattern),
      Id: Schema_String.check(schemaPattern),
    }),
);

export type GetProfileHistoryRecordRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
};

export const GetProfileObjectTypeRequest = DeleteDomainObjectTypeRequest;

export type GetProfileObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
};

export const GetProfileObjectTypeTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type GetProfileObjectTypeTemplateRequest = {
  readonly TemplateId: typeof Schema_String.Type;
};

export const GetRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    RecommenderName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    TrainingMetricsCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }),
);

export type GetRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly TrainingMetricsCount?: typeof Schema_Number.Type;
};

export const GetRecommenderFilterRequest = DeleteRecommenderFilterRequest;

export type GetRecommenderFilterRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderFilterName: typeof Schema_String.Type;
};

export const GetRecommenderSchemaRequest = DeleteRecommenderSchemaRequest;

export type GetRecommenderSchemaRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderSchemaName: typeof Schema_String.Type;
};

export const GetSegmentDefinitionRequest = DeleteSegmentDefinitionRequest;

export type GetSegmentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
};

export const GetSegmentEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EstimateId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type GetSegmentEstimateRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EstimateId: typeof Schema_String.Type;
};

export const GetSegmentMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileIds: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type GetSegmentMembershipRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly ProfileIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetSegmentSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    SegmentDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    SnapshotId: Schema_String.check(schemaPattern),
  }),
);

export type GetSegmentSnapshotRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly SnapshotId: typeof Schema_String.Type;
};

export const GetSegmentSubscriptionRequest = DeleteSegmentDefinitionRequest;

export type GetSegmentSubscriptionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
};

export const GetStreamForSegmentsRequest = DeleteDomainRequest;

export type GetStreamForSegmentsRequest = {
  readonly DomainName: typeof Schema_String.Type;
};

export const GetUploadJobRequest = GetIdentityResolutionJobRequest;

export type GetUploadJobRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly JobId: typeof Schema_String.Type;
};

export const GetUploadJobPathRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    JobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type GetUploadJobPathRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly JobId: typeof Schema_String.Type;
};

export const GetUploadJobPathResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Url: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      ValidUntil: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetUploadJobPathResponseContent = {
  readonly Url: typeof Schema_String.Type;
  readonly ClientToken?: typeof Schema_String.Type;
  readonly ValidUntil?: typeof Schema_Number.Type;
};

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    WorkflowId: Schema_String.check(schemaPattern),
  }),
);

export type GetWorkflowRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly WorkflowId: typeof Schema_String.Type;
};

export const GetWorkflowStepsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    WorkflowId: Schema_String.check(schemaPattern),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type GetWorkflowStepsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly WorkflowId: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListAccountIntegrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
      IncludeHidden: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type ListAccountIntegrationsRequest = {
  readonly Uri: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly IncludeHidden?: typeof Schema_Boolean.Type;
};

export const ListCalculatedAttributeDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
    }),
  );

export type ListCalculatedAttributeDefinitionsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListCalculatedAttributesForProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileId: Schema_String.check(schemaPattern),
    }),
  );

export type ListCalculatedAttributesForProfileRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
};

export const ListDomainLayoutsRequest =
  ListCalculatedAttributeDefinitionsRequest;

export type ListDomainLayoutsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDomainObjectTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListDomainObjectTypesRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDomainReplicaDefinitionsRequest = ListDomainObjectTypesRequest;

export type ListDomainReplicaDefinitionsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListDomainsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListEventStreamsRequest =
  ListCalculatedAttributeDefinitionsRequest;

export type ListEventStreamsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListEventTriggersRequest =
  ListCalculatedAttributeDefinitionsRequest;

export type ListEventTriggersRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListIdentityResolutionJobsRequest =
  ListCalculatedAttributeDefinitionsRequest;

export type ListIdentityResolutionJobsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListIntegrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
    IncludeHidden: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListIntegrationsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly IncludeHidden?: typeof Schema_Boolean.Type;
};

export const ListObjectTypeAttributeValuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      AttributeName: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    }),
  );

export type ListObjectTypeAttributeValuesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly AttributeName: typeof Schema_String.Type;
};

export const ListObjectTypeAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
);

export type ListObjectTypeAttributesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
};

export const ProfileAttributeValuesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      AttributeName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
);

export type ProfileAttributeValuesRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly AttributeName: typeof Schema_String.Type;
};

export const ListProfileObjectTypeTemplatesRequest = ListDomainsRequest;

export type ListProfileObjectTypeTemplatesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListProfileObjectTypesRequest =
  ListCalculatedAttributeDefinitionsRequest;

export type ListProfileObjectTypesRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListRecommenderFiltersRequest = ListDomainObjectTypesRequest;

export type ListRecommenderFiltersRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListRecommenderRecipesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(10).annotate({
              expected: "a value greater than or equal to 10",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListRecommenderRecipesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListRecommenderSchemasRequest = ListDomainObjectTypesRequest;

export type ListRecommenderSchemasRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListRecommendersRequest = ListDomainObjectTypesRequest;

export type ListRecommendersRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListRuleBasedMatchesRequest = GetMatchesRequest;

export type ListRuleBasedMatchesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
};

export const ListRuleBasedMatchesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MatchIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListRuleBasedMatchesResponseContent = {
  readonly MatchIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSegmentDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListSegmentDefinitionsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSegmentSubscriptionEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListSegmentSubscriptionEventsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListUploadJobsRequest = ListSegmentDefinitionsRequest;

export type ListUploadJobsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const MergeProfilesResponseContent = AccessDeniedException;

export type MergeProfilesResponseContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const PutProfileObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Object: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256000),
    ),
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type PutProfileObjectRequest = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Object: typeof Schema_String.Type;
  readonly DomainName: typeof Schema_String.Type;
};

export const PutProfileObjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileObjectUniqueKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
);

export type PutProfileObjectResponseContent = {
  readonly ProfileObjectUniqueKey?: typeof Schema_String.Type;
};

export const StartRecommenderRequest = DeleteRecommenderRequest;

export type StartRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
};

export const StartUploadJobRequest = GetUploadJobPathRequest;

export type StartUploadJobRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly JobId: typeof Schema_String.Type;
};

export const StopRecommenderRequest = DeleteRecommenderRequest;

export type StopRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
};

export const StopUploadJobRequest = GetUploadJobPathRequest;

export type StopUploadJobRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly JobId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateDomainReplicaDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Region: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(31),
        schemaPattern_6,
      ),
      DeadLetterQueueUrl: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
      ),
    }),
  );

export type UpdateDomainReplicaDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl: typeof Schema_String.Type;
};

export const UpdateProfileResponseContent = CreateProfileResponseContent;

export type UpdateProfileResponseContent = {
  readonly ProfileId: typeof Schema_String.Type;
};

export const UpdateRecommenderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type UpdateRecommenderResponseContent = {
  readonly RecommenderName: typeof Schema_String.Type;
};

export const BatchGetCalculatedAttributeForProfileError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ProfileId: Schema_String.check(schemaPattern),
    }).annotate({ identifier: "BatchGetCalculatedAttributeForProfileError" }),
  );

export type BatchGetCalculatedAttributeForProfileError = {
  readonly Code: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
};

export const CalculatedAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CalculatedAttributeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    IsDataPartial: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ProfileId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    LastObjectTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CalculatedAttributeValue" }),
);

export type CalculatedAttributeValue = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly IsDataPartial?: typeof Schema_String.Type;
  readonly ProfileId?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly LastObjectTimestamp?: typeof Schema_Number.Type;
};

export const IntentDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentDomain" }),
);

export type IntentDomain = typeof Schema_String.Type;

export const IntentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentType" }),
);

export type IntentType = typeof Schema_String.Type;

export const BatchGetProfileError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    ProfileId: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "BatchGetProfileError" }),
);

export type BatchGetProfileError = {
  readonly Code: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
};

export const BatchPutProfileObjectRequestItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Object: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256000),
      ),
    }).annotate({ identifier: "BatchPutProfileObjectRequestItem" }),
  );

export type BatchPutProfileObjectRequestItem = {
  readonly Id: typeof Schema_String.Type;
  readonly Object: typeof Schema_String.Type;
};

export const BatchPutProfileObjectResponseItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileObjectUniqueKey: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "BatchPutProfileObjectResponseItem" }),
  );

export type BatchPutProfileObjectResponseItem = {
  readonly Id: typeof Schema_String.Type;
  readonly ProfileObjectUniqueKey: typeof Schema_String.Type;
};

export const BatchPutProfileObjectErrorItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Code: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(200).annotate({
          expected: "a value greater than or equal to 200",
        }),
        isLessThanOrEqualTo(599).annotate({
          expected: "a value less than or equal to 599",
        }),
      ),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
    }).annotate({ identifier: "BatchPutProfileObjectErrorItem" }),
);

export type BatchPutProfileObjectErrorItem = {
  readonly Id: typeof Schema_String.Type;
  readonly Code: typeof Schema_Number.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Statistic", format: "password" }),
);

export type Statistic = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_12,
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

export const ReadinessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadinessStatus" }),
);

export type ReadinessStatus = typeof Schema_String.Type;

export const Readiness = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProgressPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "Readiness" }),
);

export type Readiness = {
  readonly ProgressPercentage?: typeof Schema_Number.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const DataStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "DataStoreRequest" }),
);

export type DataStoreRequest = {
  readonly Enabled?: typeof Schema_Boolean.Type;
};

export const LayoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayoutType" }),
);

export type LayoutType = typeof Schema_String.Type;

export const DomainReplicaDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_6,
    ),
    KmsKey: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    DeadLetterQueueUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DomainReplicaDefinition" }),
);

export type DomainReplicaDefinition = {
  readonly Region: typeof Schema_String.Type;
  readonly KmsKey: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const WorkflowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowType" }),
);

export type WorkflowType = typeof Schema_String.Type;

export const PartyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartyType", format: "password" }),
);

export type PartyType = typeof Schema_String.Type;

export const Gender = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Gender", format: "password" }),
);

export type Gender = typeof Schema_String.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address1: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Address2: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Address3: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Address4: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    City: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    County: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    State: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Province: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Country: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    PostalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Address", format: "password" }),
);

export type Address = {
  readonly Address1?: typeof Schema_String.Type;
  readonly Address2?: typeof Schema_String.Type;
  readonly Address3?: typeof Schema_String.Type;
  readonly Address4?: typeof Schema_String.Type;
  readonly City?: typeof Schema_String.Type;
  readonly County?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly Province?: typeof Schema_String.Type;
  readonly Country?: typeof Schema_String.Type;
  readonly PostalCode?: typeof Schema_String.Type;
};

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ).annotate({
        identifier: "Attributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Attributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileType", format: "password" }),
);

export type ProfileType = typeof Schema_String.Type;

export const RecommenderRecipeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommenderRecipeName" }),
);

export type RecommenderRecipeName = typeof Schema_String.Type;

export const RecommenderSchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommenderSchemaStatus" }),
);

export type RecommenderSchemaStatus = typeof Schema_String.Type;

export const DataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataFormat" }),
);

export type DataFormat = typeof Schema_String.Type;

export const Consolidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchingAttributesList: Schema_Array(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ).check(isMinLength(1), isMaxLength(20)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "Consolidation" }),
);

export type Consolidation = {
  readonly MatchingAttributesList: ReadonlyArray<
    ReadonlyArray<typeof Schema_String.Type>
  >;
};

export const DomainStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MeteringProfileCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ObjectCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    TotalSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DomainStats" }),
);

export type DomainStats = {
  readonly ProfileCount?: typeof Schema_Number.Type;
  readonly MeteringProfileCount?: typeof Schema_Number.Type;
  readonly ObjectCount?: typeof Schema_Number.Type;
  readonly TotalSize?: typeof Schema_Number.Type;
};

export const EventStreamState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventStreamState" }),
);

export type EventStreamState = typeof Schema_String.Type;

export const IdentityResolutionJobStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "IdentityResolutionJobStatus" }),
);

export type IdentityResolutionJobStatus = typeof Schema_String.Type;

export const JobStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfProfilesReviewed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    NumberOfMatchesFound: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    NumberOfMergesDone: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobStats" }),
);

export type JobStats = {
  readonly NumberOfProfilesReviewed?: typeof Schema_Number.Type;
  readonly NumberOfMatchesFound?: typeof Schema_Number.Type;
  readonly NumberOfMergesDone?: typeof Schema_Number.Type;
};

export const ObjectTypeNames = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern_4),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).annotate({
      identifier: "ObjectTypeNames",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ObjectTypeNames = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scope" }),
);

export type Scope = typeof Schema_String.Type;

export const MatchItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ProfileIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    ConfidenceScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MatchItem" }),
);

export type MatchItem = {
  readonly MatchId?: typeof Schema_String.Type;
  readonly ProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ConfidenceScore?: typeof Schema_Number.Type;
};

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof Schema_String.Type;

export const RecommenderContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ).annotate({
        identifier: "RecommenderContext",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RecommenderContext = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MetadataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetadataColumns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MetadataConfig" }),
);

export type MetadataConfig = {
  readonly MetadataColumns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RecommenderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommenderStatus" }),
);

export type RecommenderStatus = typeof Schema_String.Type;

export const RecommenderFilterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommenderFilterStatus" }),
);

export type RecommenderFilterStatus = typeof Schema_String.Type;

export const SegmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentType" }),
);

export type SegmentType = typeof Schema_String.Type;

export const EstimateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EstimateStatus" }),
);

export type EstimateStatus = typeof Schema_String.Type;

export const ProfileQueryFailures = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String,
    Message: Schema_String,
    Status: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ProfileQueryFailures" }),
);

export type ProfileQueryFailures = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
  readonly Status?: typeof Schema_Number.Type;
};

export const SegmentSnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentSnapshotStatus" }),
);

export type SegmentSnapshotStatus = typeof Schema_String.Type;

export const SegmentSubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentSubscriptionStatus" }),
);

export type SegmentSubscriptionStatus = typeof Schema_String.Type;

export const ScheduledExecutions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextExecutedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastExecutedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScheduledExecutions" }),
);

export type ScheduledExecutions = {
  readonly NextExecutedAt?: typeof Schema_Number.Type;
  readonly LastExecutedAt?: typeof Schema_Number.Type;
};

export const MatchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MatchType" }),
);

export type MatchType = typeof Schema_String.Type;

export const EventSubscriptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSubscriptionState" }),
);

export type EventSubscriptionState = typeof Schema_String.Type;

export const UploadJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UploadJobStatus" }),
);

export type UploadJobStatus = typeof Schema_String.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof Schema_String.Type;

export const ResultsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdatedRecords: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreatedRecords: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedRecords: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResultsSummary" }),
);

export type ResultsSummary = {
  readonly UpdatedRecords?: typeof Schema_Number.Type;
  readonly CreatedRecords?: typeof Schema_Number.Type;
  readonly FailedRecords?: typeof Schema_Number.Type;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const ListCalculatedAttributeForProfileItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      IsDataPartial: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      LastObjectTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ListCalculatedAttributeForProfileItem" }),
  );

export type ListCalculatedAttributeForProfileItem = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly IsDataPartial?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly LastObjectTimestamp?: typeof Schema_Number.Type;
};

export const ListObjectTypeAttributeValuesItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ListObjectTypeAttributeValuesItem" }),
  );

export type ListObjectTypeAttributeValuesItem = {
  readonly Value: typeof Schema_String.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const ListObjectTypeAttributeItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ListObjectTypeAttributeItem" }),
);

export type ListObjectTypeAttributeItem = {
  readonly AttributeName: typeof Schema_String.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const AttributeValueItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "AttributeValueItem" }),
);

export type AttributeValueItem = {
  readonly Value?: typeof Schema_String.Type;
};

export const ListProfileObjectTypeTemplateItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      SourceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      SourceObject: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ListProfileObjectTypeTemplateItem" }),
  );

export type ListProfileObjectTypeTemplateItem = {
  readonly TemplateId?: typeof Schema_String.Type;
  readonly SourceName?: typeof Schema_String.Type;
  readonly SourceObject?: typeof Schema_String.Type;
};

export const ObjectFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }).annotate({ identifier: "ObjectFilter" }),
);

export type ObjectFilter = {
  readonly KeyName: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListProfileObjectsItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectTypeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    ProfileObjectUniqueKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Object: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256000),
        ),
      ),
    ),
  }).annotate({ identifier: "ListProfileObjectsItem" }),
);

export type ListProfileObjectsItem = {
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly ProfileObjectUniqueKey?: typeof Schema_String.Type;
  readonly Object?: typeof Schema_String.Type;
};

export const AdditionalSearchKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
  }).annotate({ identifier: "AdditionalSearchKey" }),
);

export type AdditionalSearchKey = {
  readonly KeyName: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "logicalOperator" }),
);

export type LogicalOperator = typeof Schema_String.Type;

export const RecommendationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Columns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "RecommendationMetadata" }),
);

export type RecommendationMetadata = {
  readonly Columns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address1: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Address2: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Address3: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Address4: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    City: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    County: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    State: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Province: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Country: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    PostalCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UpdateAddress", format: "password" }),
);

export type UpdateAddress = {
  readonly Address1?: typeof Schema_String.Type;
  readonly Address2?: typeof Schema_String.Type;
  readonly Address3?: typeof Schema_String.Type;
  readonly Address4?: typeof Schema_String.Type;
  readonly City?: typeof Schema_String.Type;
  readonly County?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly Province?: typeof Schema_String.Type;
  readonly Country?: typeof Schema_String.Type;
  readonly PostalCode?: typeof Schema_String.Type;
};

export const UpdateAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ).annotate({
        identifier: "UpdateAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type UpdateAttributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const IntentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentErrorCode" }),
);

export type IntentErrorCode = typeof Schema_String.Type;

export const FoundByKeyValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(255))),
      ),
    ),
  }).annotate({ identifier: "FoundByKeyValue" }),
);

export type FoundByKeyValue = {
  readonly KeyName?: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AttributeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "AttributeItem" }),
);

export type AttributeItem = {
  readonly Name: typeof Schema_String.Type;
};

export const Include = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Include" }),
);

export type Include = typeof Schema_String.Type;

export const MatchingRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Rule: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(15)),
  }).annotate({ identifier: "MatchingRule" }),
);

export type MatchingRule = {
  readonly Rule: ReadonlyArray<typeof Schema_String.Type>;
};

export const RuleBasedMatchingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleBasedMatchingStatus" }),
);

export type RuleBasedMatchingStatus = typeof Schema_String.Type;

export const EventTriggerLogicalOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EventTriggerLogicalOperator" }),
);

export type EventTriggerLogicalOperator = typeof Schema_String.Type;

export const InferenceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinProvisionedTPS: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InferenceConfig" }),
);

export type InferenceConfig = {
  readonly MinProvisionedTPS?: typeof Schema_Number.Type;
};

export const IncludedColumns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    ).check(isMinLength(1), isMaxLength(100)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(2).annotate({ expected: "a value with at most 2 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "IncludedColumns",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IncludedColumns = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const IncludeOptions: Codec<IncludeOptions> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IncludeOptions" }),
  );

export type IncludeOptions = typeof Schema_String.Type;

export const ConflictResolvingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictResolvingModel" }),
);

export type ConflictResolvingModel = typeof Schema_String.Type;

export const EventStreamDestinationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EventStreamDestinationStatus" }),
);

export type EventStreamDestinationStatus = typeof Schema_String.Type;

export const S3ExportingLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_18,
        ),
      ),
    ),
    S3KeyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "S3ExportingLocation" }),
);

export type S3ExportingLocation = {
  readonly S3BucketName?: typeof Schema_String.Type;
  readonly S3KeyName?: typeof Schema_String.Type;
};

export const PriceSensitivityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "PriceSensitivityConfig" }),
);

export type PriceSensitivityConfig = {
  readonly Enabled: typeof Schema_Boolean.Type;
};

export const WebSessionSummaryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "WebSessionSummaryConfig" }),
);

export type WebSessionSummaryConfig = {
  readonly Enabled: typeof Schema_Boolean.Type;
};

export const UpgradeUpsellPropensityConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
    }).annotate({ identifier: "UpgradeUpsellPropensityConfig" }),
);

export type UpgradeUpsellPropensityConfig = {
  readonly Enabled: typeof Schema_Boolean.Type;
};

export const LastSearchIntentConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "LastSearchIntentConfig" }),
);

export type LastSearchIntentConfig = {
  readonly Enabled: typeof Schema_Boolean.Type;
};

export const GetObjectTypeAttributeStatisticsPercentiles =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      P5: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      P25: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      P50: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      P75: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      P95: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "GetObjectTypeAttributeStatisticsPercentiles" }),
  );

export type GetObjectTypeAttributeStatisticsPercentiles = {
  readonly P5: typeof Schema_Number.Type;
  readonly P25: typeof Schema_Number.Type;
  readonly P50: typeof Schema_Number.Type;
  readonly P75: typeof Schema_Number.Type;
  readonly P95: typeof Schema_Number.Type;
};

export const RecommenderFilterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(3000),
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "RecommenderFilterValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommenderFilterValues = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DiversityValuesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(200).annotate({
        expected: "a value less than or equal to 200",
      }),
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(2).annotate({ expected: "a value with at most 2 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "DiversityValuesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DiversityValuesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Metrics",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metrics = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const QueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryResult" }),
);

export type QueryResult = typeof Schema_String.Type;

export const ScheduleConfigurationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleConfigurationUnit" }),
);

export type ScheduleConfigurationUnit = typeof Schema_String.Type;

export const EventSubscriptionSegmentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EventSubscriptionSegmentStatus" }),
);

export type EventSubscriptionSegmentStatus = typeof Schema_String.Type;

export const AppflowIntegrationWorkflowMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecordsProcessed: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      StepsCompleted: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      TotalSteps: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "AppflowIntegrationWorkflowMetrics" }),
  );

export type AppflowIntegrationWorkflowMetrics = {
  readonly RecordsProcessed: typeof Schema_Number.Type;
  readonly StepsCompleted: typeof Schema_Number.Type;
  readonly TotalSteps: typeof Schema_Number.Type;
};

export const SubscriptionEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionEventType" }),
);

export type SubscriptionEventType = typeof Schema_String.Type;

export const SubscriptionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionEvent" }),
);

export type SubscriptionEvent = typeof Schema_String.Type;

export const AttributeSourceIdMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern)).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).annotate({
      identifier: "AttributeSourceIdMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeSourceIdMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RangeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RangeUnit" }),
);

export type RangeUnit = typeof Schema_String.Type;

export const Unit: Codec<Unit> = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Unit" }),
);

export type Unit = typeof Schema_String.Type;

export const ValueRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: Schema_Number.check(Schema_isFinite()),
    End: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ValueRange" }),
);

export type ValueRange = {
  readonly Start: typeof Schema_Number.Type;
  readonly End: typeof Schema_Number.Type;
};

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Schema_String.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

export const JobScheduleDayOfTheWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobScheduleDayOfTheWeek" }),
);

export type JobScheduleDayOfTheWeek = typeof Schema_String.Type;

export const S3ExportingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_18,
    ),
    S3KeyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(800),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "S3ExportingConfig" }),
);

export type S3ExportingConfig = {
  readonly S3BucketName: typeof Schema_String.Type;
  readonly S3KeyName?: typeof Schema_String.Type;
};

export const AttributeMatchingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeMatchingModel" }),
);

export type AttributeMatchingModel = typeof Schema_String.Type;

export const PeriodUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeriodUnit" }),
);

export type PeriodUnit = typeof Schema_String.Type;

export const Batch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Batch" }),
);

export type Batch = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
};

export const ContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactType" }),
);

export type ContactType = typeof Schema_String.Type;

export const EventParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventType: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    EventValueThreshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EventWeight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EventParameters" }),
);

export type EventParameters = {
  readonly EventType: typeof Schema_String.Type;
  readonly EventValueThreshold?: typeof Schema_Number.Type;
  readonly EventWeight?: typeof Schema_Number.Type;
};

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof Schema_String.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof Schema_String.Type;

export const SourceSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentDefinitionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceSegment" }),
);

export type SourceSegment = {
  readonly SegmentDefinitionName?: typeof Schema_String.Type;
};

export const SegmentSortDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentSortDataType" }),
);

export type SegmentSortDataType = typeof Schema_String.Type;

export const SegmentSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentSortOrder" }),
);

export type SegmentSortOrder = typeof Schema_String.Type;

export const SortAttributeType: Codec<SortAttributeType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SortAttributeType" }),
  );

export type SortAttributeType = typeof Schema_String.Type;

export const FieldContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldContentType" }),
);

export type FieldContentType = typeof Schema_String.Type;

export const StandardIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardIdentifier" }),
);

export type StandardIdentifier = typeof Schema_String.Type;

export const SourceConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceConnectorType" }),
);

export type SourceConnectorType = typeof Schema_String.Type;

export const IncrementalPullConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatetimeTypeFieldName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "IncrementalPullConfig" }),
);

export type IncrementalPullConfig = {
  readonly DatetimeTypeFieldName?: typeof Schema_String.Type;
};

export const TaskPropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_23,
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TaskPropertiesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TaskPropertiesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskType" }),
);

export type TaskType = typeof Schema_String.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof Schema_String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof Schema_String.Type;

export const IntentFilterComparisonOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "IntentFilterComparisonOperator" }),
);

export type IntentFilterComparisonOperator = typeof Schema_String.Type;

export const DiversityCapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiversityCapType" }),
);

export type DiversityCapType = typeof Schema_String.Type;

export const MarketoSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Object: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "MarketoSourceProperties" }),
);

export type MarketoSourceProperties = {
  readonly Object: typeof Schema_String.Type;
};

export const S3SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_24,
    ),
    BucketPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "S3SourceProperties" }),
);

export type S3SourceProperties = {
  readonly BucketName: typeof Schema_String.Type;
  readonly BucketPrefix?: typeof Schema_String.Type;
};

export const SalesforceSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Object: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_24,
    ),
    EnableDynamicFieldUpdate: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    IncludeDeletedRecords: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SalesforceSourceProperties" }),
);

export type SalesforceSourceProperties = {
  readonly Object: typeof Schema_String.Type;
  readonly EnableDynamicFieldUpdate?: typeof Schema_Boolean.Type;
  readonly IncludeDeletedRecords?: typeof Schema_Boolean.Type;
};

export const ServiceNowSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Object: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "ServiceNowSourceProperties" }),
);

export type ServiceNowSourceProperties = {
  readonly Object: typeof Schema_String.Type;
};

export const ZendeskSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Object: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "ZendeskSourceProperties" }),
);

export type ZendeskSourceProperties = {
  readonly Object: typeof Schema_String.Type;
};

export const MarketoConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MarketoConnectorOperator" }),
);

export type MarketoConnectorOperator = typeof Schema_String.Type;

export const S3ConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3ConnectorOperator" }),
);

export type S3ConnectorOperator = typeof Schema_String.Type;

export const SalesforceConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SalesforceConnectorOperator" }),
);

export type SalesforceConnectorOperator = typeof Schema_String.Type;

export const ServiceNowConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ServiceNowConnectorOperator" }),
);

export type ServiceNowConnectorOperator = typeof Schema_String.Type;

export const ZendeskConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZendeskConnectorOperator" }),
);

export type ZendeskConnectorOperator = typeof Schema_String.Type;

export const DataPullMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataPullMode" }),
);

export type DataPullMode = typeof Schema_String.Type;

export const FilterDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterDimensionType" }),
);

export type FilterDimensionType = typeof Schema_String.Type;

export const StringDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StringDimensionType" }),
);

export type StringDimensionType = typeof Schema_String.Type;

export const DateDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateDimensionType" }),
);

export type DateDimensionType = typeof Schema_String.Type;

export const ProfileTypeDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileTypeDimensionType" }),
);

export type ProfileTypeDimensionType = typeof Schema_String.Type;

export const AttributeDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeDimensionType" }),
);

export type AttributeDimensionType = typeof Schema_String.Type;

export const DeleteIntentDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      IntentDomain: IntentDomain,
    }),
);

export type DeleteIntentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
};

export const GetIntentDefinitionRequest = DeleteIntentDefinitionRequest;

export type GetIntentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
};

export const ListIntentTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentDomain: optionalKey(optionalRestJsonMember(IntentDomain)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type ListIntentTypesRequest = {
  readonly IntentDomain?: IntentDomain;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const BatchGetIntentForProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      IntentDomain: IntentDomain,
      Intents: Schema_Array(IntentType).check(isMinLength(1), isMaxLength(10)),
      KeyName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      KeyValues: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      )
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(10)),
    }),
);

export type BatchGetIntentForProfileRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
  readonly Intents: ReadonlyArray<IntentType>;
  readonly KeyName: typeof Schema_String.Type;
  readonly KeyValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const IntentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentType: IntentType,
    Summary: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
  }).annotate({ identifier: "IntentResult" }),
);

export type IntentResult = {
  readonly IntentType: IntentType;
  readonly Summary?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const IntentTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentType: IntentType,
    Description: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "IntentTypeInfo" }),
);

export type IntentTypeInfo = {
  readonly IntentType: IntentType;
  readonly Description: typeof Schema_String.Type;
};

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentDomain: IntentDomain,
    Type: IntentType,
  }).annotate({ identifier: "Intent" }),
);

export type Intent = {
  readonly IntentDomain: IntentDomain;
  readonly Type: IntentType;
};

export const BatchPutProfileObjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Items: Schema_Array(BatchPutProfileObjectRequestItem).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type BatchPutProfileObjectRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Items: ReadonlyArray<BatchPutProfileObjectRequestItem>;
};

export const BatchPutProfileObjectResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchPutProfileObjectResponseItem)),
      ),
      Failed: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchPutProfileObjectErrorItem)),
      ),
    }),
  );

export type BatchPutProfileObjectResponseContent = {
  readonly Successful?: ReadonlyArray<BatchPutProfileObjectResponseItem>;
  readonly Failed?: ReadonlyArray<BatchPutProfileObjectErrorItem>;
};

export const CreateEventStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    EventStreamName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateEventStreamRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
  readonly EventStreamName: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateEventStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventStreamArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEventStreamResponseContent = {
  readonly EventStreamArn: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateRecommenderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderArn: Schema_String.check(schemaPattern_8),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateRecommenderResponseContent = {
  readonly RecommenderArn: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateRecommenderFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      RecommenderFilterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
      RecommenderFilterExpression: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(2500)),
      RecommenderSchemaName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRecommenderFilterRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderFilterName: typeof Schema_String.Type;
  readonly RecommenderFilterExpression: typeof Schema_String.Type;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateRecommenderFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderFilterArn: Schema_String.check(schemaPattern_8),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateRecommenderFilterResponseContent = {
  readonly RecommenderFilterArn: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateSegmentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4000),
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SegmentDefinitionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateSegmentDefinitionResponseContent = {
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly SegmentDefinitionArn?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const DomainObjectTypesListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(10000),
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DomainObjectTypesListItem" }),
);

export type DomainObjectTypesListItem = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const ListDomainItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ListDomainItem" }),
);

export type ListDomainItem = {
  readonly DomainName: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const EventTriggerSummaryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectTypeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    EventTriggerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EventTriggerSummaryItem" }),
);

export type EventTriggerSummaryItem = {
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly EventTriggerName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const ListProfileObjectTypeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Description: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MaxProfileObjectCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxAvailableProfileObjectCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    SourcePriority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ListProfileObjectTypeItem" }),
);

export type ListProfileObjectTypeItem = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly MaxProfileObjectCount?: typeof Schema_Number.Type;
  readonly MaxAvailableProfileObjectCount?: typeof Schema_Number.Type;
  readonly SourcePriority?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const ListCalculatedAttributeDefinitionItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UseHistoricalData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Status: optionalKey(optionalRestJsonMember(ReadinessStatus)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "ListCalculatedAttributeDefinitionItem" }),
  );

export type ListCalculatedAttributeDefinitionItem = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly UseHistoricalData?: typeof Schema_Boolean.Type;
  readonly Status?: ReadinessStatus;
  readonly Tags?: TagMap;
};

export const DataStoreResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Readiness: optionalKey(optionalRestJsonMember(Readiness)),
  }).annotate({ identifier: "DataStoreResponse" }),
);

export type DataStoreResponse = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Readiness?: Readiness;
};

export const CreateDomainLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    LayoutDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
    ),
    DisplayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    IsDefault: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LayoutType: LayoutType,
    Layout: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2000000),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainLayoutRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly LayoutDefinitionName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType: LayoutType;
  readonly Layout: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateDomainLayoutResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LayoutDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      DisplayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      IsDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LayoutType: LayoutType,
      Layout: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2000000),
      ),
      Version: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateDomainLayoutResponseContent = {
  readonly LayoutDefinitionName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType: LayoutType;
  readonly Layout: typeof Schema_String.Type;
  readonly Version: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
};

export const GetDomainLayoutResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LayoutDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      DisplayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
      IsDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LayoutType: LayoutType,
      Layout: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2000000),
      ),
      Version: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetDomainLayoutResponseContent = {
  readonly LayoutDefinitionName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType: LayoutType;
  readonly Layout: typeof Schema_String.Type;
  readonly Version: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const UpdateDomainLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    LayoutDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    IsDefault: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LayoutType: optionalKey(optionalRestJsonMember(LayoutType)),
    Layout: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2000000),
        ),
      ),
    ),
  }),
);

export type UpdateDomainLayoutRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly LayoutDefinitionName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType?: LayoutType;
  readonly Layout?: typeof Schema_String.Type;
};

export const UpdateDomainLayoutResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LayoutDefinitionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      IsDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LayoutType: optionalKey(optionalRestJsonMember(LayoutType)),
      Layout: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2000000),
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type UpdateDomainLayoutResponseContent = {
  readonly LayoutDefinitionName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType?: LayoutType;
  readonly Layout?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const LayoutItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayoutDefinitionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
    ),
    DisplayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    IsDefault: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LayoutType: LayoutType,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "LayoutItem" }),
);

export type LayoutItem = {
  readonly LayoutDefinitionName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly LayoutType: LayoutType;
  readonly Tags?: TagMap;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const CreateDomainReplicaDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainReplicaDefinition: DomainReplicaDefinition,
    }),
  );

export type CreateDomainReplicaDefinitionResponseContent = {
  readonly DomainReplicaDefinition: DomainReplicaDefinition;
};

export const GetDomainReplicaDefinitionResponseContent =
  CreateDomainReplicaDefinitionResponseContent;

export type GetDomainReplicaDefinitionResponseContent = {
  readonly DomainReplicaDefinition: DomainReplicaDefinition;
};

export const ListDomainReplicaDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainReplicaDefinitions: Schema_Array(DomainReplicaDefinition),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListDomainReplicaDefinitionsResponseContent = {
  readonly DomainReplicaDefinitions: ReadonlyArray<DomainReplicaDefinition>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const UpdateDomainReplicaDefinitionResponseContent =
  CreateDomainReplicaDefinitionResponseContent;

export type UpdateDomainReplicaDefinitionResponseContent = {
  readonly DomainReplicaDefinition: DomainReplicaDefinition;
};

export const CatalogItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Code: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Category: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    ImageLink: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    Link: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Price: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
  }).annotate({ identifier: "CatalogItem" }),
);

export type CatalogItem = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Code?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Category?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly AdditionalInformation?: typeof Schema_String.Type;
  readonly ImageLink?: typeof Schema_String.Type;
  readonly Link?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Price?: typeof Schema_String.Type;
  readonly Attributes?: Attributes;
};

export const RecommenderRecipe = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(RecommenderRecipeName)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RecommenderRecipe" }),
);

export type RecommenderRecipe = {
  readonly name?: RecommenderRecipeName;
  readonly description?: typeof Schema_String.Type;
};

export const CreateSegmentSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DataFormat: DataFormat,
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      DestinationUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
);

export type CreateSegmentSnapshotRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly DataFormat: DataFormat;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly DestinationUri?: typeof Schema_String.Type;
};

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ObjectTypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ObjectTypeNames: optionalKey(optionalRestJsonMember(ObjectTypeNames)),
      WorkflowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      IsUnstructured: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      EventTriggerNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_2,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      Scope: optionalKey(optionalRestJsonMember(Scope)),
    }),
);

export type GetIntegrationResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly ObjectTypeNames?: ObjectTypeNames;
  readonly WorkflowId?: typeof Schema_String.Type;
  readonly IsUnstructured?: typeof Schema_Boolean.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly EventTriggerNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: Scope;
};

export const PutIntegrationResponseContent = GetIntegrationResponseContent;

export type PutIntegrationResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly ObjectTypeNames?: ObjectTypeNames;
  readonly WorkflowId?: typeof Schema_String.Type;
  readonly IsUnstructured?: typeof Schema_Boolean.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly EventTriggerNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: Scope;
};

export const ListIntegrationItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ObjectTypeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ObjectTypeNames: optionalKey(optionalRestJsonMember(ObjectTypeNames)),
    WorkflowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    IsUnstructured: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    EventTriggerNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    Scope: optionalKey(optionalRestJsonMember(Scope)),
  }).annotate({ identifier: "ListIntegrationItem" }),
);

export type ListIntegrationItem = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly ObjectTypeNames?: ObjectTypeNames;
  readonly WorkflowId?: typeof Schema_String.Type;
  readonly IsUnstructured?: typeof Schema_Boolean.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly EventTriggerNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: Scope;
};

export const GetMatchesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MatchGenerationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PotentialMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Matches: optionalKey(optionalRestJsonMember(Schema_Array(MatchItem))),
  }),
);

export type GetMatchesResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MatchGenerationDate?: typeof Schema_Number.Type;
  readonly PotentialMatches?: typeof Schema_Number.Type;
  readonly Matches?: ReadonlyArray<MatchItem>;
};

export const GetProfileHistoryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(schemaPattern),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ActionType: ActionType,
      ProfileObjectUniqueKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256000),
          ),
        ),
      ),
      PerformedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetProfileHistoryRecordResponseContent = {
  readonly Id: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly ActionType: ActionType;
  readonly ProfileObjectUniqueKey?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly PerformedBy?: typeof Schema_String.Type;
};

export const ListProfileHistoryRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileId: Schema_String.check(schemaPattern),
      ObjectTypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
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
      ActionType: optionalKey(optionalRestJsonMember(ActionType)),
      PerformedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type ListProfileHistoryRecordsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly ActionType?: ActionType;
  readonly PerformedBy?: typeof Schema_String.Type;
};

export const ProfileHistoryRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(schemaPattern),
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ActionType: ActionType,
    ProfileObjectUniqueKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    PerformedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ProfileHistoryRecord" }),
);

export type ProfileHistoryRecord = {
  readonly Id: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly ActionType: ActionType;
  readonly ProfileObjectUniqueKey?: typeof Schema_String.Type;
  readonly PerformedBy?: typeof Schema_String.Type;
};

export const GetRecommenderFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderFilterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
      RecommenderFilterExpression: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(2500)),
      RecommenderSchemaName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: RecommenderFilterStatus,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: TagMap,
    }),
  );

export type GetRecommenderFilterResponseContent = {
  readonly RecommenderFilterName: typeof Schema_String.Type;
  readonly RecommenderFilterExpression: typeof Schema_String.Type;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Status: RecommenderFilterStatus;
  readonly Description?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly Tags: TagMap;
};

export const RecommenderFilterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommenderFilterName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    RecommenderSchemaName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    RecommenderFilterExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2500),
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RecommenderFilterStatus)),
    FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "RecommenderFilterSummary" }),
);

export type RecommenderFilterSummary = {
  readonly RecommenderFilterName?: typeof Schema_String.Type;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly RecommenderFilterExpression?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: RecommenderFilterStatus;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const SegmentDefinitionItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentDefinitionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    SegmentDefinitionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    SegmentType: optionalKey(optionalRestJsonMember(SegmentType)),
  }).annotate({ identifier: "SegmentDefinitionItem" }),
);

export type SegmentDefinitionItem = {
  readonly SegmentDefinitionName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly SegmentDefinitionArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly SegmentType?: SegmentType;
};

export const GetSegmentEstimateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    EstimateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(EstimateStatus)),
    Estimate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    StatusCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetSegmentEstimateResponse = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly EstimateId?: typeof Schema_String.Type;
  readonly Status?: EstimateStatus;
  readonly Estimate?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
  readonly StatusCode?: typeof Schema_Number.Type;
};

export const GetSegmentSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotId: Schema_String.check(schemaPattern),
      Status: SegmentSnapshotStatus,
      StatusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      DataFormat: DataFormat,
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      DestinationUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetSegmentSnapshotResponseContent = {
  readonly SnapshotId: typeof Schema_String.Type;
  readonly Status: SegmentSnapshotStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly DataFormat: DataFormat;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly DestinationUri?: typeof Schema_String.Type;
};

export const GetSimilarProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    MatchType: MatchType,
    SearchKey: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    SearchValue: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type GetSimilarProfilesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly MatchType: MatchType;
  readonly SearchKey: typeof Schema_String.Type;
  readonly SearchValue: typeof Schema_String.Type;
};

export const GetSimilarProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      MatchId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      MatchType: optionalKey(optionalRestJsonMember(MatchType)),
      RuleLevel: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      ConfidenceScore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type GetSimilarProfilesResponseContent = {
  readonly ProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchId?: typeof Schema_String.Type;
  readonly MatchType?: MatchType;
  readonly RuleLevel?: typeof Schema_Number.Type;
  readonly ConfidenceScore?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const UploadJobItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(UploadJobStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(StatusReason)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DataExpiry: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1098).annotate({
            expected: "a value less than or equal to 1098",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "UploadJobItem" }),
);

export type UploadJobItem = {
  readonly JobId?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Status?: UploadJobStatus;
  readonly StatusReason?: StatusReason;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly CompletedAt?: typeof Schema_Number.Type;
  readonly DataExpiry?: typeof Schema_Number.Type;
};

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    WorkflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
    Status: optionalKey(optionalRestJsonMember(Status)),
    QueryStartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    QueryEndDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListWorkflowsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly WorkflowType?: WorkflowType;
  readonly Status?: Status;
  readonly QueryStartDate?: typeof Schema_Number.Type;
  readonly QueryEndDate?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListWorkflowsItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowType: WorkflowType,
    WorkflowId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Status: Status,
    StatusDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ListWorkflowsItem" }),
);

export type ListWorkflowsItem = {
  readonly WorkflowType: WorkflowType;
  readonly WorkflowId: typeof Schema_String.Type;
  readonly Status: Status;
  readonly StatusDescription: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const AppflowIntegrationWorkflowStep = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      Status: Status,
      ExecutionMessage: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      RecordsProcessed: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      BatchRecordsStartTime: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      BatchRecordsEndTime: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "AppflowIntegrationWorkflowStep" }),
);

export type AppflowIntegrationWorkflowStep = {
  readonly FlowName: typeof Schema_String.Type;
  readonly Status: Status;
  readonly ExecutionMessage: typeof Schema_String.Type;
  readonly RecordsProcessed: typeof Schema_Number.Type;
  readonly BatchRecordsStartTime: typeof Schema_String.Type;
  readonly BatchRecordsEndTime: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const ListCalculatedAttributesForProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListCalculatedAttributeForProfileItem),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListCalculatedAttributesForProfileResponseContent = {
  readonly Items?: ReadonlyArray<ListCalculatedAttributeForProfileItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListObjectTypeAttributeValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListObjectTypeAttributeValuesItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListObjectTypeAttributeValuesResponseContent = {
  readonly Items?: ReadonlyArray<ListObjectTypeAttributeValuesItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListObjectTypeAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListObjectTypeAttributeItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListObjectTypeAttributesResponseContent = {
  readonly Items?: ReadonlyArray<ListObjectTypeAttributeItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ProfileAttributeValuesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      AttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeValueItem)),
      ),
      StatusCode: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type ProfileAttributeValuesResponse = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly AttributeName?: typeof Schema_String.Type;
  readonly Items?: ReadonlyArray<AttributeValueItem>;
  readonly StatusCode?: typeof Schema_Number.Type;
};

export const ListProfileObjectTypeTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListProfileObjectTypeTemplateItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListProfileObjectTypeTemplatesResponseContent = {
  readonly Items?: ReadonlyArray<ListProfileObjectTypeTemplateItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListProfileObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    ProfileId: Schema_String.check(schemaPattern),
    ObjectFilter: optionalKey(optionalRestJsonMember(ObjectFilter)),
  }),
);

export type ListProfileObjectsRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly ObjectFilter?: ObjectFilter;
};

export const ListProfileObjectsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListProfileObjectsItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListProfileObjectsResponseContent = {
  readonly Items?: ReadonlyArray<ListProfileObjectsItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const SearchProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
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
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    KeyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    AdditionalSearchKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdditionalSearchKey).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    LogicalOperator: optionalKey(optionalRestJsonMember(LogicalOperator)),
  }),
);

export type SearchProfilesRequest = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly KeyName: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly AdditionalSearchKeys?: ReadonlyArray<AdditionalSearchKey>;
  readonly LogicalOperator?: LogicalOperator;
};

export const IntentError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentType: IntentType,
    Code: IntentErrorCode,
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "IntentError" }),
);

export type IntentError = {
  readonly IntentType: IntentType;
  readonly Code: IntentErrorCode;
  readonly Message?: typeof Schema_String.Type;
};

export const AttributeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: Schema_Array(AttributeItem).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    Expression: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }).annotate({ identifier: "AttributeDetails", format: "password" }),
);

export type AttributeDetails = {
  readonly Attributes: ReadonlyArray<AttributeItem>;
  readonly Expression: typeof Schema_String.Type;
};

export const ConflictResolution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConflictResolvingModel: ConflictResolvingModel,
    SourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ConflictResolution" }),
);

export type ConflictResolution = {
  readonly ConflictResolvingModel: ConflictResolvingModel;
  readonly SourceName?: typeof Schema_String.Type;
};

export const EventStreamDestinationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Status: EventStreamDestinationStatus,
      UnhealthySince: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
    }).annotate({ identifier: "EventStreamDestinationDetails" }),
);

export type EventStreamDestinationDetails = {
  readonly Uri: typeof Schema_String.Type;
  readonly Status: EventStreamDestinationStatus;
  readonly UnhealthySince?: typeof Schema_Number.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const DestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uri: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Status: EventStreamDestinationStatus,
    UnhealthySince: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DestinationSummary" }),
);

export type DestinationSummary = {
  readonly Uri: typeof Schema_String.Type;
  readonly Status: EventStreamDestinationStatus;
  readonly UnhealthySince?: typeof Schema_Number.Type;
};

export const ExportingLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Exporting: optionalKey(optionalRestJsonMember(S3ExportingLocation)),
  }).annotate({ identifier: "ExportingLocation" }),
);

export type ExportingLocation = {
  readonly S3Exporting?: S3ExportingLocation;
};

export const IntentConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PriceSensitivityConfig: PriceSensitivityConfig,
      }).annotate({ title: "PriceSensitivityConfig" }),
      Struct({
        WebSessionSummaryConfig: WebSessionSummaryConfig,
      }).annotate({ title: "WebSessionSummaryConfig" }),
      Struct({
        UpgradeUpsellPropensityConfig: UpgradeUpsellPropensityConfig,
      }).annotate({ title: "UpgradeUpsellPropensityConfig" }),
      Struct({
        LastSearchIntentConfig: LastSearchIntentConfig,
      }).annotate({ title: "LastSearchIntentConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntentConfig" }),
);

export type IntentConfig =
  | {
      readonly PriceSensitivityConfig: PriceSensitivityConfig;
    }
  | {
      readonly WebSessionSummaryConfig: WebSessionSummaryConfig;
    }
  | {
      readonly UpgradeUpsellPropensityConfig: UpgradeUpsellPropensityConfig;
    }
  | {
      readonly LastSearchIntentConfig: LastSearchIntentConfig;
    };

export const GetObjectTypeAttributeStatisticsStats =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Maximum: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Minimum: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Average: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StandardDeviation: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Percentiles: GetObjectTypeAttributeStatisticsPercentiles,
    }).annotate({ identifier: "GetObjectTypeAttributeStatisticsStats" }),
  );

export type GetObjectTypeAttributeStatisticsStats = {
  readonly Maximum: typeof Schema_Number.Type;
  readonly Minimum: typeof Schema_Number.Type;
  readonly Average: typeof Schema_Number.Type;
  readonly StandardDeviation: typeof Schema_Number.Type;
  readonly Percentiles: GetObjectTypeAttributeStatisticsPercentiles;
};

export const RecommenderFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Values: optionalKey(optionalRestJsonMember(RecommenderFilterValues)),
  }).annotate({ identifier: "RecommenderFilter" }),
);

export type RecommenderFilter = {
  readonly Name?: typeof Schema_String.Type;
  readonly Values?: RecommenderFilterValues;
};

export const RecommenderPromotionalFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Values: optionalKey(optionalRestJsonMember(RecommenderFilterValues)),
      PromotionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      PercentPromotedItems: optionalKey(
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
    }).annotate({ identifier: "RecommenderPromotionalFilter" }),
);

export type RecommenderPromotionalFilter = {
  readonly Name?: typeof Schema_String.Type;
  readonly Values?: RecommenderFilterValues;
  readonly PromotionName?: typeof Schema_String.Type;
  readonly PercentPromotedItems?: typeof Schema_Number.Type;
};

export const RecommendationDiversityConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
      Values: optionalKey(optionalRestJsonMember(DiversityValuesMap)),
    }).annotate({ identifier: "RecommendationDiversityConfig" }),
);

export type RecommendationDiversityConfig = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly Values?: DiversityValuesMap;
};

export const TrainingMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Time: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Metrics: optionalKey(optionalRestJsonMember(Metrics)),
    RecommenderVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "TrainingMetrics" }),
);

export type TrainingMetrics = {
  readonly Time?: typeof Schema_Number.Type;
  readonly Metrics?: Metrics;
  readonly RecommenderVersionName?: typeof Schema_String.Type;
};

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Interval: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(24).annotate({
        expected: "a value less than or equal to 24",
      }),
    ),
    Unit: optionalKey(optionalRestJsonMember(ScheduleConfigurationUnit)),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = {
  readonly Interval: typeof Schema_Number.Type;
  readonly Unit?: ScheduleConfigurationUnit;
};

export const AssociatedSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(EventSubscriptionSegmentStatus)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "AssociatedSegment" }),
);

export type AssociatedSegment = {
  readonly SegmentName?: typeof Schema_String.Type;
  readonly Status?: EventSubscriptionSegmentStatus;
  readonly Message?: typeof Schema_String.Type;
};

export const WorkflowMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppflowIntegration: optionalKey(
      optionalRestJsonMember(AppflowIntegrationWorkflowMetrics),
    ),
  }).annotate({ identifier: "WorkflowMetrics" }),
);

export type WorkflowMetrics = {
  readonly AppflowIntegration?: AppflowIntegrationWorkflowMetrics;
};

export const SubscriptionEventItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EventType: optionalKey(optionalRestJsonMember(SubscriptionEventType)),
    Event: optionalKey(optionalRestJsonMember(SubscriptionEvent)),
  }).annotate({ identifier: "SubscriptionEventItem" }),
);

export type SubscriptionEventItem = {
  readonly ProfileId?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly EventType?: SubscriptionEventType;
  readonly Event?: SubscriptionEvent;
};

export const FieldSourceProfileIds = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PartyType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BusinessName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FirstName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MiddleName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BirthDate: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Gender: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MobilePhoneNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    HomePhoneNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BusinessPhoneNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    PersonalEmailAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BusinessEmailAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Address: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ShippingAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MailingAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BillingAddress: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Attributes: optionalKey(optionalRestJsonMember(AttributeSourceIdMap)),
    ProfileType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    EngagementPreferences: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "FieldSourceProfileIds" }),
);

export type FieldSourceProfileIds = {
  readonly AccountNumber?: typeof Schema_String.Type;
  readonly AdditionalInformation?: typeof Schema_String.Type;
  readonly PartyType?: typeof Schema_String.Type;
  readonly BusinessName?: typeof Schema_String.Type;
  readonly FirstName?: typeof Schema_String.Type;
  readonly MiddleName?: typeof Schema_String.Type;
  readonly LastName?: typeof Schema_String.Type;
  readonly BirthDate?: typeof Schema_String.Type;
  readonly Gender?: typeof Schema_String.Type;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly MobilePhoneNumber?: typeof Schema_String.Type;
  readonly HomePhoneNumber?: typeof Schema_String.Type;
  readonly BusinessPhoneNumber?: typeof Schema_String.Type;
  readonly EmailAddress?: typeof Schema_String.Type;
  readonly PersonalEmailAddress?: typeof Schema_String.Type;
  readonly BusinessEmailAddress?: typeof Schema_String.Type;
  readonly Address?: typeof Schema_String.Type;
  readonly ShippingAddress?: typeof Schema_String.Type;
  readonly MailingAddress?: typeof Schema_String.Type;
  readonly BillingAddress?: typeof Schema_String.Type;
  readonly Attributes?: AttributeSourceIdMap;
  readonly ProfileType?: typeof Schema_String.Type;
  readonly EngagementPreferences?: typeof Schema_String.Type;
};

export const RangeOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: Schema_Number.annotate({ default: 366 }).check(Schema_isFinite()),
    End: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Unit: RangeUnit,
  }).annotate({ identifier: "RangeOverride" }),
);

export type RangeOverride = {
  readonly Start: typeof Schema_Number.Type;
  readonly End?: typeof Schema_Number.Type;
  readonly Unit: RangeUnit;
};

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    Unit: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<Unit> => Unit).annotate({ default: "DAYS" }),
      ),
    ),
    ValueRange: optionalKey(optionalRestJsonMember(ValueRange)),
    TimestampSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    TimestampFormat: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = {
  readonly Value?: typeof Schema_Number.Type;
  readonly Unit?: Unit;
  readonly ValueRange?: ValueRange;
  readonly TimestampSource?: typeof Schema_String.Type;
  readonly TimestampFormat?: typeof Schema_String.Type;
};

export const Threshold = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Operator: Operator,
  }).annotate({ identifier: "Threshold" }),
);

export type Threshold = {
  readonly Value: typeof Schema_String.Type;
  readonly Operator: Operator;
};

export const JobSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DayOfTheWeek: JobScheduleDayOfTheWeek,
    Time: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(5),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "JobSchedule" }),
);

export type JobSchedule = {
  readonly DayOfTheWeek: JobScheduleDayOfTheWeek;
  readonly Time: typeof Schema_String.Type;
};

export const ExportingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Exporting: optionalKey(optionalRestJsonMember(S3ExportingConfig)),
  }).annotate({ identifier: "ExportingConfig" }),
);

export type ExportingConfig = {
  readonly S3Exporting?: S3ExportingConfig;
};

export const AttributeTypesSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeMatchingModel: AttributeMatchingModel,
    Address: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(1), isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "AttributeTypesSelector" }),
);

export type AttributeTypesSelector = {
  readonly AttributeMatchingModel: AttributeMatchingModel;
  readonly Address?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PhoneNumber?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EmailAddress?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Period = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Unit: PeriodUnit,
    Value: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    MaxInvocationsPerProfile: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Unlimited: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Period" }),
);

export type Period = {
  readonly Unit: PeriodUnit;
  readonly Value: typeof Schema_Number.Type;
  readonly MaxInvocationsPerProfile?: typeof Schema_Number.Type;
  readonly Unlimited?: typeof Schema_Boolean.Type;
};

export const ContactPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    KeyValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ProfileId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ContactType: optionalKey(optionalRestJsonMember(ContactType)),
  }).annotate({ identifier: "ContactPreference" }),
);

export type ContactPreference = {
  readonly KeyName?: typeof Schema_String.Type;
  readonly KeyValue?: typeof Schema_String.Type;
  readonly ProfileId?: typeof Schema_String.Type;
  readonly ContactType?: ContactType;
};

export const EventsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventParametersList: Schema_Array(EventParameters).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "EventsConfig" }),
);

export type EventsConfig = {
  readonly EventParametersList: ReadonlyArray<EventParameters>;
};

export const RecommenderSchemaField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetFieldName: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    ContentType: optionalKey(optionalRestJsonMember(ContentType)),
    FeatureType: optionalKey(optionalRestJsonMember(FeatureType)),
  }).annotate({ identifier: "RecommenderSchemaField" }),
);

export type RecommenderSchemaField = {
  readonly TargetFieldName: typeof Schema_String.Type;
  readonly ContentType?: ContentType;
  readonly FeatureType?: FeatureType;
};

export const DomainObjectTypeField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    Target: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    ContentType: optionalKey(optionalRestJsonMember(ContentType)),
    FeatureType: optionalKey(optionalRestJsonMember(FeatureType)),
  }).annotate({ identifier: "DomainObjectTypeField" }),
);

export type DomainObjectTypeField = {
  readonly Source: typeof Schema_String.Type;
  readonly Target: typeof Schema_String.Type;
  readonly ContentType?: ContentType;
  readonly FeatureType?: FeatureType;
};

export const SortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    DataType: optionalKey(optionalRestJsonMember(SegmentSortDataType)),
    Order: SegmentSortOrder,
    Type: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<SortAttributeType> => SortAttributeType).annotate({
          default: "PROFILE",
        }),
      ),
    ),
  }).annotate({ identifier: "SortAttribute" }),
);

export type SortAttribute = {
  readonly Name: typeof Schema_String.Type;
  readonly DataType?: SegmentSortDataType;
  readonly Order: SegmentSortOrder;
  readonly Type?: SortAttributeType;
};

export const ObjectTypeField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    Target: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    ContentType: optionalKey(optionalRestJsonMember(FieldContentType)),
  }).annotate({ identifier: "ObjectTypeField" }),
);

export type ObjectTypeField = {
  readonly Source?: typeof Schema_String.Type;
  readonly Target?: typeof Schema_String.Type;
  readonly ContentType?: FieldContentType;
};

export const ObjectTypeKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StandardIdentifiers: optionalKey(
      optionalRestJsonMember(Schema_Array(StandardIdentifier)),
    ),
    FieldNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ObjectTypeKey" }),
);

export type ObjectTypeKey = {
  readonly StandardIdentifiers?: ReadonlyArray<StandardIdentifier>;
  readonly FieldNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AppflowIntegrationWorkflowAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceConnectorType: SourceConnectorType,
      ConnectorProfileName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_21,
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "AppflowIntegrationWorkflowAttributes" }),
  );

export type AppflowIntegrationWorkflowAttributes = {
  readonly SourceConnectorType: SourceConnectorType;
  readonly ConnectorProfileName: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
};

export const ObjectAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    FieldName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    ComparisonOperator: ComparisonOperator,
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "ObjectAttribute" }),
);

export type ObjectAttribute = {
  readonly Source?: typeof Schema_String.Type;
  readonly FieldName?: typeof Schema_String.Type;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const DiversityColumn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    CapType: DiversityCapType,
    Target: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "DiversityColumn" }),
);

export type DiversityColumn = {
  readonly Name: typeof Schema_String.Type;
  readonly CapType: DiversityCapType;
  readonly Target: typeof Schema_String.Type;
};

export const SourceConnectorProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Marketo: optionalKey(optionalRestJsonMember(MarketoSourceProperties)),
    S3: optionalKey(optionalRestJsonMember(S3SourceProperties)),
    Salesforce: optionalKey(optionalRestJsonMember(SalesforceSourceProperties)),
    ServiceNow: optionalKey(optionalRestJsonMember(ServiceNowSourceProperties)),
    Zendesk: optionalKey(optionalRestJsonMember(ZendeskSourceProperties)),
  }).annotate({ identifier: "SourceConnectorProperties" }),
);

export type SourceConnectorProperties = {
  readonly Marketo?: MarketoSourceProperties;
  readonly S3?: S3SourceProperties;
  readonly Salesforce?: SalesforceSourceProperties;
  readonly ServiceNow?: ServiceNowSourceProperties;
  readonly Zendesk?: ZendeskSourceProperties;
};

export const ConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Marketo: optionalKey(optionalRestJsonMember(MarketoConnectorOperator)),
    S3: optionalKey(optionalRestJsonMember(S3ConnectorOperator)),
    Salesforce: optionalKey(
      optionalRestJsonMember(SalesforceConnectorOperator),
    ),
    ServiceNow: optionalKey(
      optionalRestJsonMember(ServiceNowConnectorOperator),
    ),
    Zendesk: optionalKey(optionalRestJsonMember(ZendeskConnectorOperator)),
  }).annotate({ identifier: "ConnectorOperator" }),
);

export type ConnectorOperator = {
  readonly Marketo?: MarketoConnectorOperator;
  readonly S3?: S3ConnectorOperator;
  readonly Salesforce?: SalesforceConnectorOperator;
  readonly ServiceNow?: ServiceNowConnectorOperator;
  readonly Zendesk?: ZendeskConnectorOperator;
};

export const ScheduledTriggerProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduleExpression: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    DataPullMode: optionalKey(optionalRestJsonMember(DataPullMode)),
    ScheduleStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ScheduleEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Timezone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    ScheduleOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(36000).annotate({
            expected: "a value less than or equal to 36000",
          }),
        ),
      ),
    ),
    FirstExecutionFrom: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScheduledTriggerProperties" }),
);

export type ScheduledTriggerProperties = {
  readonly ScheduleExpression: typeof Schema_String.Type;
  readonly DataPullMode?: DataPullMode;
  readonly ScheduleStartTime?: typeof Schema_Number.Type;
  readonly ScheduleEndTime?: typeof Schema_Number.Type;
  readonly Timezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly FirstExecutionFrom?: typeof Schema_Number.Type;
};

export const FilterAttributeDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionType: FilterDimensionType,
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "FilterAttributeDimension" }),
);

export type FilterAttributeDimension = {
  readonly DimensionType: FilterDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const ProfileDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionType: StringDimensionType,
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "ProfileDimension" }),
);

export type ProfileDimension = {
  readonly DimensionType: StringDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const ExtraLengthValueProfileDimension =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DimensionType: StringDimensionType,
      Values: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ).check(isMinLength(1), isMaxLength(50)),
    }).annotate({ identifier: "ExtraLengthValueProfileDimension" }),
  );

export type ExtraLengthValueProfileDimension = {
  readonly DimensionType: StringDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const DateDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionType: DateDimensionType,
    Values: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "DateDimension" }),
);

export type DateDimension = {
  readonly DimensionType: DateDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const ProfileTypeDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionType: ProfileTypeDimensionType,
    Values: Schema_Array(ProfileType).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "ProfileTypeDimension" }),
);

export type ProfileTypeDimension = {
  readonly DimensionType: ProfileTypeDimensionType;
  readonly Values: ReadonlyArray<ProfileType>;
};

export const AttributeDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionType: AttributeDimensionType,
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "AttributeDimension" }),
);

export type AttributeDimension = {
  readonly DimensionType: AttributeDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const IntentTypeGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntentDomain: IntentDomain,
    Types: Schema_Array(IntentTypeInfo).check(isMinLength(0), isMaxLength(25)),
  }).annotate({ identifier: "IntentTypeGroup" }),
);

export type IntentTypeGroup = {
  readonly IntentDomain: IntentDomain;
  readonly Types: ReadonlyArray<IntentTypeInfo>;
};

export const IntentFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Intent: Intent,
    ComparisonOperator: IntentFilterComparisonOperator,
    Values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "IntentFilterCondition" }),
);

export type IntentFilterCondition = {
  readonly Intent: Intent;
  readonly ComparisonOperator: IntentFilterComparisonOperator;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListDomainObjectTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainObjectTypesListItem).annotate({
            format: "password",
          }),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListDomainObjectTypesResponseContent = {
  readonly Items?: ReadonlyArray<DomainObjectTypesListItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(optionalRestJsonMember(Schema_Array(ListDomainItem))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type ListDomainsResponseContent = {
  readonly Items?: ReadonlyArray<ListDomainItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListEventTriggersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventTriggerSummaryItem).annotate({
            format: "password",
          }),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListEventTriggersResponseContent = {
  readonly Items?: ReadonlyArray<EventTriggerSummaryItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListProfileObjectTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListProfileObjectTypeItem).annotate({
            format: "password",
          }),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListProfileObjectTypesResponseContent = {
  readonly Items?: ReadonlyArray<ListProfileObjectTypeItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCalculatedAttributeDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListCalculatedAttributeDefinitionItem).annotate({
            format: "password",
          }),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListCalculatedAttributeDefinitionsResponseContent = {
  readonly Items?: ReadonlyArray<ListCalculatedAttributeDefinitionItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDomainLayoutsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(LayoutItem))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListDomainLayoutsResponseContent = {
  readonly Items?: ReadonlyArray<LayoutItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogItem: optionalKey(optionalRestJsonMember(CatalogItem)),
    Score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly CatalogItem?: CatalogItem;
  readonly Score?: typeof Schema_Number.Type;
};

export const ListRecommenderRecipesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      RecommenderRecipes: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommenderRecipe)),
      ),
    }),
  );

export type ListRecommenderRecipesResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly RecommenderRecipes?: ReadonlyArray<RecommenderRecipe>;
};

export const ListAccountIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListIntegrationItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListAccountIntegrationsResponseContent = {
  readonly Items?: ReadonlyArray<ListIntegrationItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListIntegrationsResponseContent =
  ListAccountIntegrationsResponseContent;

export type ListIntegrationsResponseContent = {
  readonly Items?: ReadonlyArray<ListIntegrationItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListProfileHistoryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileHistoryRecords: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileHistoryRecord)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListProfileHistoryRecordsResponseContent = {
  readonly ProfileHistoryRecords?: ReadonlyArray<ProfileHistoryRecord>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListRecommenderFiltersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      RecommenderFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommenderFilterSummary)),
      ),
    }),
  );

export type ListRecommenderFiltersResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly RecommenderFilters?: ReadonlyArray<RecommenderFilterSummary>;
};

export const ListSegmentDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(SegmentDefinitionItem)),
      ),
    }),
  );

export type ListSegmentDefinitionsResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Items?: ReadonlyArray<SegmentDefinitionItem>;
};

export const ListUploadJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Items: optionalKey(optionalRestJsonMember(Schema_Array(UploadJobItem))),
    }),
);

export type ListUploadJobsResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Items?: ReadonlyArray<UploadJobItem>;
};

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListWorkflowsItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListWorkflowsResponseContent = {
  readonly Items?: ReadonlyArray<ListWorkflowsItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const WorkflowStepItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppflowIntegration: optionalKey(
      optionalRestJsonMember(AppflowIntegrationWorkflowStep),
    ),
  }).annotate({ identifier: "WorkflowStepItem" }),
);

export type WorkflowStepItem = {
  readonly AppflowIntegration?: AppflowIntegrationWorkflowStep;
};

export const BatchGetIntentForProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Intents: Schema_Array(IntentResult).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      Errors: Schema_Array(IntentError).check(isMinLength(0), isMaxLength(10)),
    }),
  );

export type BatchGetIntentForProfileResponseContent = {
  readonly Intents: ReadonlyArray<IntentResult>;
  readonly Errors: ReadonlyArray<IntentError>;
};

export const GetAutoMergingPreviewRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Consolidation: Consolidation,
      ConflictResolution: ConflictResolution,
      MinAllowedConfidenceScoreForMerging: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type GetAutoMergingPreviewRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Consolidation: Consolidation;
  readonly ConflictResolution: ConflictResolution;
  readonly MinAllowedConfidenceScoreForMerging?: typeof Schema_Number.Type;
};

export const AutoMerging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    Consolidation: optionalKey(optionalRestJsonMember(Consolidation)),
    ConflictResolution: optionalKey(optionalRestJsonMember(ConflictResolution)),
    MinAllowedConfidenceScoreForMerging: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AutoMerging" }),
);

export type AutoMerging = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly Consolidation?: Consolidation;
  readonly ConflictResolution?: ConflictResolution;
  readonly MinAllowedConfidenceScoreForMerging?: typeof Schema_Number.Type;
};

export const GetEventStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      EventStreamArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      State: EventStreamState,
      StoppedSince: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DestinationDetails: EventStreamDestinationDetails,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetEventStreamResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventStreamArn: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly State: EventStreamState;
  readonly StoppedSince?: typeof Schema_Number.Type;
  readonly DestinationDetails: EventStreamDestinationDetails;
  readonly Tags?: TagMap;
};

export const EventStreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventStreamName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventStreamArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    State: EventStreamState,
    StoppedSince: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DestinationSummary: optionalKey(optionalRestJsonMember(DestinationSummary)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EventStreamSummary" }),
);

export type EventStreamSummary = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventStreamName: typeof Schema_String.Type;
  readonly EventStreamArn: typeof Schema_String.Type;
  readonly State: EventStreamState;
  readonly StoppedSince?: typeof Schema_Number.Type;
  readonly DestinationSummary?: DestinationSummary;
  readonly Tags?: TagMap;
};

export const IdentityResolutionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    JobId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: optionalKey(optionalRestJsonMember(IdentityResolutionJobStatus)),
    JobStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    JobEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    JobStats: optionalKey(optionalRestJsonMember(JobStats)),
    ExportingLocation: optionalKey(optionalRestJsonMember(ExportingLocation)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentityResolutionJob" }),
);

export type IdentityResolutionJob = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly JobId?: typeof Schema_String.Type;
  readonly Status?: IdentityResolutionJobStatus;
  readonly JobStartTime?: typeof Schema_Number.Type;
  readonly JobEndTime?: typeof Schema_Number.Type;
  readonly JobStats?: JobStats;
  readonly ExportingLocation?: ExportingLocation;
  readonly Message?: typeof Schema_String.Type;
};

export const GetIntentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      IntentDomain: IntentDomain,
      Intents: Schema_Array(IntentConfig).check(
        isMinLength(1),
        isMaxLength(20),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetIntentDefinitionResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
  readonly Intents: ReadonlyArray<IntentConfig>;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
};

export const PutIntentDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    IntentDomain: IntentDomain,
    Intents: Schema_Array(IntentConfig).check(isMinLength(1), isMaxLength(20)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type PutIntentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
  readonly Intents: ReadonlyArray<IntentConfig>;
  readonly Tags?: TagMap;
};

export const PutIntentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      IntentDomain: IntentDomain,
      IntentDefinitionArn: Schema_String.check(schemaPattern_8),
      Intents: Schema_Array(IntentConfig).check(
        isMinLength(1),
        isMaxLength(20),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type PutIntentDefinitionResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly IntentDomain: IntentDomain;
  readonly IntentDefinitionArn: typeof Schema_String.Type;
  readonly Intents: ReadonlyArray<IntentConfig>;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const GetObjectTypeAttributeStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Statistics: GetObjectTypeAttributeStatisticsStats,
      CalculatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetObjectTypeAttributeStatisticsResponseContent = {
  readonly Statistics: GetObjectTypeAttributeStatisticsStats;
  readonly CalculatedAt: typeof Schema_Number.Type;
};

export const Recommender = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecommenderFilter).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    PromotionalFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecommenderPromotionalFilter).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "Recommender" }),
);

export type Recommender = {
  readonly Name: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<RecommenderFilter>;
  readonly PromotionalFilters?: ReadonlyArray<RecommenderPromotionalFilter>;
};

export const GetProfileRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileId: Schema_String.check(schemaPattern),
      RecommenderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Context: optionalKey(optionalRestJsonMember(RecommenderContext)),
      RecommenderFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommenderFilter).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      RecommenderPromotionalFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommenderPromotionalFilter).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      CandidateIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      MetadataConfig: optionalKey(optionalRestJsonMember(MetadataConfig)),
      DiversityConfig: optionalKey(
        optionalRestJsonMember(RecommendationDiversityConfig),
      ),
    }),
  );

export type GetProfileRecommendationsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly Context?: RecommenderContext;
  readonly RecommenderFilters?: ReadonlyArray<RecommenderFilter>;
  readonly RecommenderPromotionalFilters?: ReadonlyArray<RecommenderPromotionalFilter>;
  readonly CandidateIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly MetadataConfig?: MetadataConfig;
  readonly DiversityConfig?: RecommendationDiversityConfig;
};

export const GetSegmentSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(SegmentSubscriptionStatus)),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      ScheduleConfiguration: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      ScheduledExecutions: optionalKey(
        optionalRestJsonMember(ScheduledExecutions),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetSegmentSubscriptionResponseContent = {
  readonly Status?: SegmentSubscriptionStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly ScheduleConfiguration?: ScheduleConfiguration;
  readonly ScheduledExecutions?: ScheduledExecutions;
  readonly StartedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
};

export const PutSegmentSubscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ScheduleConfiguration: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
    }),
);

export type PutSegmentSubscriptionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly ScheduleConfiguration?: ScheduleConfiguration;
};

export const PutSegmentSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(SegmentSubscriptionStatus)),
      ScheduleConfiguration: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type PutSegmentSubscriptionResponseContent = {
  readonly Status?: SegmentSubscriptionStatus;
  readonly ScheduleConfiguration?: ScheduleConfiguration;
  readonly StartedAt?: typeof Schema_Number.Type;
};

export const GetStreamForSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssociatedSegments: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedSegment)),
      ),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      DestinationRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(EventSubscriptionState)),
      DisassociatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FailureReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetStreamForSegmentsResponseContent = {
  readonly AssociatedAt?: typeof Schema_Number.Type;
  readonly AssociatedSegments?: ReadonlyArray<AssociatedSegment>;
  readonly DomainName?: typeof Schema_String.Type;
  readonly DestinationArn?: typeof Schema_String.Type;
  readonly DestinationRoleArn?: typeof Schema_String.Type;
  readonly State?: EventSubscriptionState;
  readonly DisassociatedAt?: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
};

export const ListSegmentSubscriptionEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Events: optionalKey(
        optionalRestJsonMember(Schema_Array(SubscriptionEventItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListSegmentSubscriptionEventsResponseContent = {
  readonly Events?: ReadonlyArray<SubscriptionEventItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const MergeProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    MainProfileId: Schema_String.check(schemaPattern),
    ProfileIdsToBeMerged: Schema_Array(
      Schema_String.check(schemaPattern),
    ).check(isMinLength(1), isMaxLength(20)),
    FieldSourceProfileIds: optionalKey(
      optionalRestJsonMember(FieldSourceProfileIds),
    ),
  }),
);

export type MergeProfilesRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly MainProfileId: typeof Schema_String.Type;
  readonly ProfileIdsToBeMerged: ReadonlyArray<typeof Schema_String.Type>;
  readonly FieldSourceProfileIds?: FieldSourceProfileIds;
};

export const ConditionOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Range: optionalKey(optionalRestJsonMember(RangeOverride)),
  }).annotate({ identifier: "ConditionOverrides", format: "password" }),
);

export type ConditionOverrides = {
  readonly Range?: RangeOverride;
};

export const Conditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Range: optionalKey(optionalRestJsonMember(Range)),
    ObjectCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Threshold: optionalKey(optionalRestJsonMember(Threshold)),
  }).annotate({ identifier: "Conditions", format: "password" }),
);

export type Conditions = {
  readonly Range?: Range;
  readonly ObjectCount?: typeof Schema_Number.Type;
  readonly Threshold?: Threshold;
};

export const RuleBasedMatchingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    MatchingRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MatchingRule).check(isMinLength(1), isMaxLength(15)),
      ),
    ),
    MaxAllowedRuleLevelForMerging: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    MaxAllowedRuleLevelForMatching: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    AttributeTypesSelector: optionalKey(
      optionalRestJsonMember(AttributeTypesSelector),
    ),
    ConflictResolution: optionalKey(optionalRestJsonMember(ConflictResolution)),
    ExportingConfig: optionalKey(optionalRestJsonMember(ExportingConfig)),
  }).annotate({ identifier: "RuleBasedMatchingRequest" }),
);

export type RuleBasedMatchingRequest = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly MatchingRules?: ReadonlyArray<MatchingRule>;
  readonly MaxAllowedRuleLevelForMerging?: typeof Schema_Number.Type;
  readonly MaxAllowedRuleLevelForMatching?: typeof Schema_Number.Type;
  readonly AttributeTypesSelector?: AttributeTypesSelector;
  readonly ConflictResolution?: ConflictResolution;
  readonly ExportingConfig?: ExportingConfig;
};

export const RuleBasedMatchingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MatchingRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MatchingRule).check(isMinLength(1), isMaxLength(15)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RuleBasedMatchingStatus)),
    MaxAllowedRuleLevelForMerging: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    MaxAllowedRuleLevelForMatching: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    AttributeTypesSelector: optionalKey(
      optionalRestJsonMember(AttributeTypesSelector),
    ),
    ConflictResolution: optionalKey(optionalRestJsonMember(ConflictResolution)),
    ExportingConfig: optionalKey(optionalRestJsonMember(ExportingConfig)),
  }).annotate({ identifier: "RuleBasedMatchingResponse" }),
);

export type RuleBasedMatchingResponse = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly MatchingRules?: ReadonlyArray<MatchingRule>;
  readonly Status?: RuleBasedMatchingStatus;
  readonly MaxAllowedRuleLevelForMerging?: typeof Schema_Number.Type;
  readonly MaxAllowedRuleLevelForMatching?: typeof Schema_Number.Type;
  readonly AttributeTypesSelector?: AttributeTypesSelector;
  readonly ConflictResolution?: ConflictResolution;
  readonly ExportingConfig?: ExportingConfig;
};

export const EventTriggerLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventExpiration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Periods: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Period).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "EventTriggerLimits" }),
);

export type EventTriggerLimits = {
  readonly EventExpiration?: typeof Schema_Number.Type;
  readonly Periods?: ReadonlyArray<Period>;
};

export const EngagementPreferences = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Phone: optionalKey(optionalRestJsonMember(Schema_Array(ContactPreference))),
    Email: optionalKey(optionalRestJsonMember(Schema_Array(ContactPreference))),
  }).annotate({ identifier: "EngagementPreferences", format: "password" }),
);

export type EngagementPreferences = {
  readonly Phone?: ReadonlyArray<ContactPreference>;
  readonly Email?: ReadonlyArray<ContactPreference>;
};

export const RecommenderSchemaFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(RecommenderSchemaField).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(2).annotate({ expected: "a value with at most 2 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "RecommenderSchemaFields",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommenderSchemaFields = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<RecommenderSchemaField>>
>;

export const DomainObjectTypeFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DomainObjectTypeField).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "DomainObjectTypeFields",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DomainObjectTypeFields = Readonly<
  Record<typeof Schema_String.Type, DomainObjectTypeField>
>;

export const SegmentSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: Schema_Array(SortAttribute).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "SegmentSort", format: "password" }),
);

export type SegmentSort = {
  readonly Attributes: ReadonlyArray<SortAttribute>;
};

export const FieldMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ObjectTypeField)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ).annotate({
        identifier: "FieldMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FieldMap = Readonly<
  Record<typeof Schema_String.Type, ObjectTypeField>
>;

export const KeyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ObjectTypeKey))
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ).annotate({
        identifier: "KeyMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type KeyMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<ObjectTypeKey>>
>;

export const WorkflowAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppflowIntegration: optionalKey(
      optionalRestJsonMember(AppflowIntegrationWorkflowAttributes),
    ),
  }).annotate({ identifier: "WorkflowAttributes" }),
);

export type WorkflowAttributes = {
  readonly AppflowIntegration?: AppflowIntegrationWorkflowAttributes;
};

export const EventTriggerDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectAttributes: Schema_Array(ObjectAttribute).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "EventTriggerDimension" }),
);

export type EventTriggerDimension = {
  readonly ObjectAttributes: ReadonlyArray<ObjectAttribute>;
};

export const DiversityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DiversityColumns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DiversityColumn).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "DiversityConfig" }),
);

export type DiversityConfig = {
  readonly DiversityColumns?: ReadonlyArray<DiversityColumn>;
};

export const SourceFlowConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_21,
        ),
      ),
    ),
    ConnectorType: SourceConnectorType,
    IncrementalPullConfig: optionalKey(
      optionalRestJsonMember(IncrementalPullConfig),
    ),
    SourceConnectorProperties: SourceConnectorProperties,
  }).annotate({ identifier: "SourceFlowConfig" }),
);

export type SourceFlowConfig = {
  readonly ConnectorProfileName?: typeof Schema_String.Type;
  readonly ConnectorType: SourceConnectorType;
  readonly IncrementalPullConfig?: IncrementalPullConfig;
  readonly SourceConnectorProperties: SourceConnectorProperties;
};

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorOperator: optionalKey(optionalRestJsonMember(ConnectorOperator)),
    DestinationField: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    SourceFields: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
    ),
    TaskProperties: optionalKey(optionalRestJsonMember(TaskPropertiesMap)),
    TaskType: TaskType,
  }).annotate({ identifier: "Task" }),
);

export type Task = {
  readonly ConnectorOperator?: ConnectorOperator;
  readonly DestinationField?: typeof Schema_String.Type;
  readonly SourceFields: ReadonlyArray<typeof Schema_String.Type>;
  readonly TaskProperties?: TaskPropertiesMap;
  readonly TaskType: TaskType;
};

export const TriggerProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scheduled: optionalKey(optionalRestJsonMember(ScheduledTriggerProperties)),
  }).annotate({ identifier: "TriggerProperties" }),
);

export type TriggerProperties = {
  readonly Scheduled?: ScheduledTriggerProperties;
};

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FilterAttributeDimension).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = Readonly<
  Record<typeof Schema_String.Type, FilterAttributeDimension>
>;

export const AddressDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    City: optionalKey(optionalRestJsonMember(ProfileDimension)),
    Country: optionalKey(optionalRestJsonMember(ProfileDimension)),
    County: optionalKey(optionalRestJsonMember(ProfileDimension)),
    PostalCode: optionalKey(optionalRestJsonMember(ProfileDimension)),
    Province: optionalKey(optionalRestJsonMember(ProfileDimension)),
    State: optionalKey(optionalRestJsonMember(ProfileDimension)),
  }).annotate({ identifier: "AddressDimension" }),
);

export type AddressDimension = {
  readonly City?: ProfileDimension;
  readonly Country?: ProfileDimension;
  readonly County?: ProfileDimension;
  readonly PostalCode?: ProfileDimension;
  readonly Province?: ProfileDimension;
  readonly State?: ProfileDimension;
};

export const CustomAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeDimension).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).annotate({
      identifier: "CustomAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomAttributes = Readonly<
  Record<typeof Schema_String.Type, AttributeDimension>
>;

export const ListIntentTypesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: Schema_Array(IntentTypeGroup).check(
        isMinLength(0),
        isMaxLength(25),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListIntentTypesResponseContent = {
  readonly Items: ReadonlyArray<IntentTypeGroup>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const IntentFilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Conditions: Schema_Array(IntentFilterCondition).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    LogicalOperator: EventTriggerLogicalOperator,
  }).annotate({ identifier: "IntentFilterGroup" }),
);

export type IntentFilterGroup = {
  readonly Conditions: ReadonlyArray<IntentFilterCondition>;
  readonly LogicalOperator: EventTriggerLogicalOperator;
};

export const GetProfileRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Recommendations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Recommendation).annotate({ format: "password" }),
        ),
      ),
    }),
  );

export type GetProfileRecommendationsResponseContent = {
  readonly Recommendations?: ReadonlyArray<Recommendation>;
};

export const SearchRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Recommendations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Recommendation).annotate({ format: "password" }),
        ),
      ),
    }),
  );

export type SearchRecommendationsResponseContent = {
  readonly ProfileId?: typeof Schema_String.Type;
  readonly Recommendations?: ReadonlyArray<Recommendation>;
};

export const GetWorkflowStepsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkflowId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      WorkflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowStepItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type GetWorkflowStepsResponseContent = {
  readonly WorkflowId?: typeof Schema_String.Type;
  readonly WorkflowType?: WorkflowType;
  readonly Items?: ReadonlyArray<WorkflowStepItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetIdentityResolutionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      JobId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(optionalRestJsonMember(IdentityResolutionJobStatus)),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      JobStartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      JobEndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      JobExpirationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AutoMerging: optionalKey(optionalRestJsonMember(AutoMerging)),
      ExportingLocation: optionalKey(optionalRestJsonMember(ExportingLocation)),
      JobStats: optionalKey(optionalRestJsonMember(JobStats)),
    }),
  );

export type GetIdentityResolutionJobResponseContent = {
  readonly DomainName?: typeof Schema_String.Type;
  readonly JobId?: typeof Schema_String.Type;
  readonly Status?: IdentityResolutionJobStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly JobStartTime?: typeof Schema_Number.Type;
  readonly JobEndTime?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly JobExpirationTime?: typeof Schema_Number.Type;
  readonly AutoMerging?: AutoMerging;
  readonly ExportingLocation?: ExportingLocation;
  readonly JobStats?: JobStats;
};

export const MatchingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    JobSchedule: optionalKey(optionalRestJsonMember(JobSchedule)),
    AutoMerging: optionalKey(optionalRestJsonMember(AutoMerging)),
    ExportingConfig: optionalKey(optionalRestJsonMember(ExportingConfig)),
  }).annotate({ identifier: "MatchingRequest" }),
);

export type MatchingRequest = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly JobSchedule?: JobSchedule;
  readonly AutoMerging?: AutoMerging;
  readonly ExportingConfig?: ExportingConfig;
};

export const MatchingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    JobSchedule: optionalKey(optionalRestJsonMember(JobSchedule)),
    AutoMerging: optionalKey(optionalRestJsonMember(AutoMerging)),
    ExportingConfig: optionalKey(optionalRestJsonMember(ExportingConfig)),
  }).annotate({ identifier: "MatchingResponse" }),
);

export type MatchingResponse = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly JobSchedule?: JobSchedule;
  readonly AutoMerging?: AutoMerging;
  readonly ExportingConfig?: ExportingConfig;
};

export const ListEventStreamsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(EventStreamSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListEventStreamsResponseContent = {
  readonly Items?: ReadonlyArray<EventStreamSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListIdentityResolutionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdentityResolutionJobsList: optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityResolutionJob)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListIdentityResolutionJobsResponseContent = {
  readonly IdentityResolutionJobsList?: ReadonlyArray<IdentityResolutionJob>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const SearchRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      KeyName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      KeyValues: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      )
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(10)),
      Recommender: Recommender,
      CandidateIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Context: optionalKey(optionalRestJsonMember(RecommenderContext)),
      Diversity: optionalKey(
        optionalRestJsonMember(RecommendationDiversityConfig),
      ),
      Metadata: optionalKey(optionalRestJsonMember(RecommendationMetadata)),
      MaxRecommendations: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
);

export type SearchRecommendationsRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly KeyName: typeof Schema_String.Type;
  readonly KeyValues: ReadonlyArray<typeof Schema_String.Type>;
  readonly Recommender: Recommender;
  readonly CandidateIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Context?: RecommenderContext;
  readonly Diversity?: RecommendationDiversityConfig;
  readonly Metadata?: RecommendationMetadata;
  readonly MaxRecommendations?: typeof Schema_Number.Type;
};

export const BatchGetCalculatedAttributeForProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ProfileIds: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      ConditionOverrides: optionalKey(
        optionalRestJsonMember(ConditionOverrides),
      ),
    }),
  );

export type BatchGetCalculatedAttributeForProfileRequest = {
  readonly CalculatedAttributeName: typeof Schema_String.Type;
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly ConditionOverrides?: ConditionOverrides;
};

export const BatchGetCalculatedAttributeForProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchGetCalculatedAttributeForProfileError),
        ),
      ),
      CalculatedAttributeValues: optionalKey(
        optionalRestJsonMember(Schema_Array(CalculatedAttributeValue)),
      ),
      ConditionOverrides: optionalKey(
        optionalRestJsonMember(ConditionOverrides),
      ),
    }),
  );

export type BatchGetCalculatedAttributeForProfileResponseContent = {
  readonly Errors?: ReadonlyArray<BatchGetCalculatedAttributeForProfileError>;
  readonly CalculatedAttributeValues?: ReadonlyArray<CalculatedAttributeValue>;
  readonly ConditionOverrides?: ConditionOverrides;
};

export const CalculatedAttributeDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DimensionType: AttributeDimensionType,
      Values: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ).check(isMinLength(1), isMaxLength(50)),
      ConditionOverrides: optionalKey(
        optionalRestJsonMember(ConditionOverrides),
      ),
    }).annotate({ identifier: "CalculatedAttributeDimension" }),
);

export type CalculatedAttributeDimension = {
  readonly DimensionType: AttributeDimensionType;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly ConditionOverrides?: ConditionOverrides;
};

export const UpdateCalculatedAttributeDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      CalculatedAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      Conditions: optionalKey(optionalRestJsonMember(Conditions)),
    }),
  );

export type UpdateCalculatedAttributeDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly CalculatedAttributeName: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Conditions?: Conditions;
};

export const UpdateCalculatedAttributeDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Statistic: optionalKey(optionalRestJsonMember(Statistic)),
      Conditions: optionalKey(optionalRestJsonMember(Conditions)),
      AttributeDetails: optionalKey(optionalRestJsonMember(AttributeDetails)),
      UseHistoricalData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Status: optionalKey(optionalRestJsonMember(ReadinessStatus)),
      Readiness: optionalKey(optionalRestJsonMember(Readiness)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type UpdateCalculatedAttributeDefinitionResponseContent = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Statistic?: Statistic;
  readonly Conditions?: Conditions;
  readonly AttributeDetails?: AttributeDetails;
  readonly UseHistoricalData?: typeof Schema_Boolean.Type;
  readonly Status?: ReadinessStatus;
  readonly Readiness?: Readiness;
  readonly Tags?: TagMap;
};

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    AccountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    PartyType: optionalKey(optionalRestJsonMember(PartyType)),
    BusinessName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    FirstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MiddleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BirthDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Gender: optionalKey(optionalRestJsonMember(Gender)),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MobilePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    HomePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessPhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    PersonalEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Address: optionalKey(optionalRestJsonMember(Address)),
    ShippingAddress: optionalKey(optionalRestJsonMember(Address)),
    MailingAddress: optionalKey(optionalRestJsonMember(Address)),
    BillingAddress: optionalKey(optionalRestJsonMember(Address)),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    PartyTypeString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    GenderString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    ProfileType: optionalKey(optionalRestJsonMember(ProfileType)),
    EngagementPreferences: optionalKey(
      optionalRestJsonMember(EngagementPreferences),
    ),
  }),
);

export type CreateProfileRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly AccountNumber?: typeof Schema_String.Type;
  readonly AdditionalInformation?: typeof Schema_String.Type;
  readonly PartyType?: PartyType;
  readonly BusinessName?: typeof Schema_String.Type;
  readonly FirstName?: typeof Schema_String.Type;
  readonly MiddleName?: typeof Schema_String.Type;
  readonly LastName?: typeof Schema_String.Type;
  readonly BirthDate?: typeof Schema_String.Type;
  readonly Gender?: Gender;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly MobilePhoneNumber?: typeof Schema_String.Type;
  readonly HomePhoneNumber?: typeof Schema_String.Type;
  readonly BusinessPhoneNumber?: typeof Schema_String.Type;
  readonly EmailAddress?: typeof Schema_String.Type;
  readonly PersonalEmailAddress?: typeof Schema_String.Type;
  readonly BusinessEmailAddress?: typeof Schema_String.Type;
  readonly Address?: Address;
  readonly ShippingAddress?: Address;
  readonly MailingAddress?: Address;
  readonly BillingAddress?: Address;
  readonly Attributes?: Attributes;
  readonly PartyTypeString?: typeof Schema_String.Type;
  readonly GenderString?: typeof Schema_String.Type;
  readonly ProfileType?: ProfileType;
  readonly EngagementPreferences?: EngagementPreferences;
};

export const UpdateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ProfileId: Schema_String.check(schemaPattern),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    AccountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    PartyType: optionalKey(optionalRestJsonMember(PartyType)),
    BusinessName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    FirstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MiddleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BirthDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Gender: optionalKey(optionalRestJsonMember(Gender)),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MobilePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    HomePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessPhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    PersonalEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Address: optionalKey(optionalRestJsonMember(UpdateAddress)),
    ShippingAddress: optionalKey(optionalRestJsonMember(UpdateAddress)),
    MailingAddress: optionalKey(optionalRestJsonMember(UpdateAddress)),
    BillingAddress: optionalKey(optionalRestJsonMember(UpdateAddress)),
    Attributes: optionalKey(optionalRestJsonMember(UpdateAttributes)),
    PartyTypeString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    GenderString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    ProfileType: optionalKey(optionalRestJsonMember(ProfileType)),
    EngagementPreferences: optionalKey(
      optionalRestJsonMember(EngagementPreferences),
    ),
  }),
);

export type UpdateProfileRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ProfileId: typeof Schema_String.Type;
  readonly AdditionalInformation?: typeof Schema_String.Type;
  readonly AccountNumber?: typeof Schema_String.Type;
  readonly PartyType?: PartyType;
  readonly BusinessName?: typeof Schema_String.Type;
  readonly FirstName?: typeof Schema_String.Type;
  readonly MiddleName?: typeof Schema_String.Type;
  readonly LastName?: typeof Schema_String.Type;
  readonly BirthDate?: typeof Schema_String.Type;
  readonly Gender?: Gender;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly MobilePhoneNumber?: typeof Schema_String.Type;
  readonly HomePhoneNumber?: typeof Schema_String.Type;
  readonly BusinessPhoneNumber?: typeof Schema_String.Type;
  readonly EmailAddress?: typeof Schema_String.Type;
  readonly PersonalEmailAddress?: typeof Schema_String.Type;
  readonly BusinessEmailAddress?: typeof Schema_String.Type;
  readonly Address?: UpdateAddress;
  readonly ShippingAddress?: UpdateAddress;
  readonly MailingAddress?: UpdateAddress;
  readonly BillingAddress?: UpdateAddress;
  readonly Attributes?: UpdateAttributes;
  readonly PartyTypeString?: typeof Schema_String.Type;
  readonly GenderString?: typeof Schema_String.Type;
  readonly ProfileType?: ProfileType;
  readonly EngagementPreferences?: EngagementPreferences;
};

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AccountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    PartyType: optionalKey(optionalRestJsonMember(PartyType)),
    BusinessName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    FirstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MiddleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BirthDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Gender: optionalKey(optionalRestJsonMember(Gender)),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    MobilePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    HomePhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessPhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    PersonalEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    BusinessEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    Address: optionalKey(optionalRestJsonMember(Address)),
    ShippingAddress: optionalKey(optionalRestJsonMember(Address)),
    MailingAddress: optionalKey(optionalRestJsonMember(Address)),
    BillingAddress: optionalKey(optionalRestJsonMember(Address)),
    Attributes: optionalKey(optionalRestJsonMember(Attributes)),
    FoundByItems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FoundByKeyValue).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    PartyTypeString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    GenderString: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    ProfileType: optionalKey(optionalRestJsonMember(ProfileType)),
    EngagementPreferences: optionalKey(
      optionalRestJsonMember(EngagementPreferences),
    ),
  }).annotate({ identifier: "Profile" }),
);

export type Profile = {
  readonly ProfileId?: typeof Schema_String.Type;
  readonly AccountNumber?: typeof Schema_String.Type;
  readonly AdditionalInformation?: typeof Schema_String.Type;
  readonly PartyType?: PartyType;
  readonly BusinessName?: typeof Schema_String.Type;
  readonly FirstName?: typeof Schema_String.Type;
  readonly MiddleName?: typeof Schema_String.Type;
  readonly LastName?: typeof Schema_String.Type;
  readonly BirthDate?: typeof Schema_String.Type;
  readonly Gender?: Gender;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly MobilePhoneNumber?: typeof Schema_String.Type;
  readonly HomePhoneNumber?: typeof Schema_String.Type;
  readonly BusinessPhoneNumber?: typeof Schema_String.Type;
  readonly EmailAddress?: typeof Schema_String.Type;
  readonly PersonalEmailAddress?: typeof Schema_String.Type;
  readonly BusinessEmailAddress?: typeof Schema_String.Type;
  readonly Address?: Address;
  readonly ShippingAddress?: Address;
  readonly MailingAddress?: Address;
  readonly BillingAddress?: Address;
  readonly Attributes?: Attributes;
  readonly FoundByItems?: ReadonlyArray<FoundByKeyValue>;
  readonly PartyTypeString?: typeof Schema_String.Type;
  readonly GenderString?: typeof Schema_String.Type;
  readonly ProfileType?: ProfileType;
  readonly EngagementPreferences?: EngagementPreferences;
};

export const CreateRecommenderSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      RecommenderSchemaName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Fields: RecommenderSchemaFields,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateRecommenderSchemaRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderSchemaName: typeof Schema_String.Type;
  readonly Fields: RecommenderSchemaFields;
  readonly Tags?: TagMap;
};

export const CreateRecommenderSchemaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderSchemaArn: Schema_String.check(schemaPattern_8),
      RecommenderSchemaName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Fields: RecommenderSchemaFields,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: RecommenderSchemaStatus,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateRecommenderSchemaResponseContent = {
  readonly RecommenderSchemaArn: typeof Schema_String.Type;
  readonly RecommenderSchemaName: typeof Schema_String.Type;
  readonly Fields: RecommenderSchemaFields;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Status: RecommenderSchemaStatus;
  readonly Tags?: TagMap;
};

export const GetRecommenderSchemaResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommenderSchemaName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Fields: RecommenderSchemaFields,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: RecommenderSchemaStatus,
    }),
  );

export type GetRecommenderSchemaResponseContent = {
  readonly RecommenderSchemaName: typeof Schema_String.Type;
  readonly Fields: RecommenderSchemaFields;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Status: RecommenderSchemaStatus;
};

export const RecommenderSchemaSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommenderSchemaName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Fields: RecommenderSchemaFields,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: RecommenderSchemaStatus,
  }).annotate({ identifier: "RecommenderSchemaSummary" }),
);

export type RecommenderSchemaSummary = {
  readonly RecommenderSchemaName: typeof Schema_String.Type;
  readonly Fields: RecommenderSchemaFields;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Status: RecommenderSchemaStatus;
};

export const GetDomainObjectTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10000),
          ),
        ),
      ),
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(DomainObjectTypeFields)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetDomainObjectTypeResponseContent = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly Fields?: DomainObjectTypeFields;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const PutDomainObjectTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(10000),
        ),
      ),
    ),
    EncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Fields: DomainObjectTypeFields,
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type PutDomainObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly Fields: DomainObjectTypeFields;
  readonly Tags?: TagMap;
};

export const PutDomainObjectTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ObjectTypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10000),
          ),
        ),
      ),
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(DomainObjectTypeFields)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type PutDomainObjectTypeResponseContent = {
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly Fields?: DomainObjectTypeFields;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const CreateUploadJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DisplayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Fields: FieldMap,
    UniqueKey: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    DataExpiry: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1098).annotate({
            expected: "a value less than or equal to 1098",
          }),
        ),
      ),
    ),
  }),
);

export type CreateUploadJobRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly Fields: FieldMap;
  readonly UniqueKey: typeof Schema_String.Type;
  readonly DataExpiry?: typeof Schema_Number.Type;
};

export const GetUploadJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(UploadJobStatus)),
      StatusReason: optionalKey(optionalRestJsonMember(StatusReason)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(FieldMap)),
      UniqueKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      ResultsSummary: optionalKey(optionalRestJsonMember(ResultsSummary)),
      DataExpiry: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1098).annotate({
              expected: "a value less than or equal to 1098",
            }),
          ),
        ),
      ),
    }),
);

export type GetUploadJobResponseContent = {
  readonly JobId?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Status?: UploadJobStatus;
  readonly StatusReason?: StatusReason;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly CompletedAt?: typeof Schema_Number.Type;
  readonly Fields?: FieldMap;
  readonly UniqueKey?: typeof Schema_String.Type;
  readonly ResultsSummary?: ResultsSummary;
  readonly DataExpiry?: typeof Schema_Number.Type;
};

export const GetProfileObjectTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ExpirationDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1098).annotate({
              expected: "a value less than or equal to 1098",
            }),
          ),
        ),
      ),
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      AllowProfileCreation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SourceLastUpdatedTimestampFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      MaxAvailableProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      MaxProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      SourcePriority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(FieldMap)),
      Keys: optionalKey(optionalRestJsonMember(KeyMap)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetProfileObjectTypeResponseContent = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly TemplateId?: typeof Schema_String.Type;
  readonly ExpirationDays?: typeof Schema_Number.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly AllowProfileCreation?: typeof Schema_Boolean.Type;
  readonly SourceLastUpdatedTimestampFormat?: typeof Schema_String.Type;
  readonly MaxAvailableProfileObjectCount?: typeof Schema_Number.Type;
  readonly MaxProfileObjectCount?: typeof Schema_Number.Type;
  readonly SourcePriority?: typeof Schema_Number.Type;
  readonly Fields?: FieldMap;
  readonly Keys?: KeyMap;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const GetProfileObjectTypeTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      SourceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      SourceObject: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      DefaultMaxProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      DefaultMaxProfileObjectCountEffectiveAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StoreOnly: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AllowProfileCreation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SourceLastUpdatedTimestampFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(FieldMap)),
      Keys: optionalKey(optionalRestJsonMember(KeyMap)),
    }),
  );

export type GetProfileObjectTypeTemplateResponseContent = {
  readonly TemplateId?: typeof Schema_String.Type;
  readonly SourceName?: typeof Schema_String.Type;
  readonly SourceObject?: typeof Schema_String.Type;
  readonly DefaultMaxProfileObjectCount?: typeof Schema_Number.Type;
  readonly DefaultMaxProfileObjectCountEffectiveAfter?: typeof Schema_Number.Type;
  readonly StoreOnly?: typeof Schema_Boolean.Type;
  readonly AllowProfileCreation?: typeof Schema_Boolean.Type;
  readonly SourceLastUpdatedTimestampFormat?: typeof Schema_String.Type;
  readonly Fields?: FieldMap;
  readonly Keys?: KeyMap;
};

export const PutProfileObjectTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ExpirationDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1098).annotate({
              expected: "a value less than or equal to 1098",
            }),
          ),
        ),
      ),
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      AllowProfileCreation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SourceLastUpdatedTimestampFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      MaxProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      SourcePriority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(FieldMap)),
      Keys: optionalKey(optionalRestJsonMember(KeyMap)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type PutProfileObjectTypeRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly TemplateId?: typeof Schema_String.Type;
  readonly ExpirationDays?: typeof Schema_Number.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly AllowProfileCreation?: typeof Schema_Boolean.Type;
  readonly SourceLastUpdatedTimestampFormat?: typeof Schema_String.Type;
  readonly MaxProfileObjectCount?: typeof Schema_Number.Type;
  readonly SourcePriority?: typeof Schema_Number.Type;
  readonly Fields?: FieldMap;
  readonly Keys?: KeyMap;
  readonly Tags?: TagMap;
};

export const PutProfileObjectTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ExpirationDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1098).annotate({
              expected: "a value less than or equal to 1098",
            }),
          ),
        ),
      ),
      EncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      AllowProfileCreation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SourceLastUpdatedTimestampFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      MaxProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      MaxAvailableProfileObjectCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      SourcePriority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Fields: optionalKey(optionalRestJsonMember(FieldMap)),
      Keys: optionalKey(optionalRestJsonMember(KeyMap)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type PutProfileObjectTypeResponseContent = {
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description: typeof Schema_String.Type;
  readonly TemplateId?: typeof Schema_String.Type;
  readonly ExpirationDays?: typeof Schema_Number.Type;
  readonly EncryptionKey?: typeof Schema_String.Type;
  readonly AllowProfileCreation?: typeof Schema_Boolean.Type;
  readonly SourceLastUpdatedTimestampFormat?: typeof Schema_String.Type;
  readonly MaxProfileObjectCount?: typeof Schema_Number.Type;
  readonly MaxAvailableProfileObjectCount?: typeof Schema_Number.Type;
  readonly SourcePriority?: typeof Schema_Number.Type;
  readonly Fields?: FieldMap;
  readonly Keys?: KeyMap;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const DetectedProfileObjectType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceLastUpdatedTimestampFormat: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Fields: optionalKey(optionalRestJsonMember(FieldMap)),
    Keys: optionalKey(optionalRestJsonMember(KeyMap)),
  }).annotate({ identifier: "DetectedProfileObjectType" }),
);

export type DetectedProfileObjectType = {
  readonly SourceLastUpdatedTimestampFormat?: typeof Schema_String.Type;
  readonly Fields?: FieldMap;
  readonly Keys?: KeyMap;
};

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkflowId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    WorkflowType: optionalKey(optionalRestJsonMember(WorkflowType)),
    Status: optionalKey(optionalRestJsonMember(Status)),
    ErrorDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    StartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Attributes: optionalKey(optionalRestJsonMember(WorkflowAttributes)),
    Metrics: optionalKey(optionalRestJsonMember(WorkflowMetrics)),
  }),
);

export type GetWorkflowResponseContent = {
  readonly WorkflowId?: typeof Schema_String.Type;
  readonly WorkflowType?: WorkflowType;
  readonly Status?: Status;
  readonly ErrorDescription?: typeof Schema_String.Type;
  readonly StartDate?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Attributes?: WorkflowAttributes;
  readonly Metrics?: WorkflowMetrics;
};

export const EventTriggerCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventTriggerDimensions: Schema_Array(EventTriggerDimension).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    LogicalOperator: EventTriggerLogicalOperator,
  }).annotate({ identifier: "EventTriggerCondition" }),
);

export type EventTriggerCondition = {
  readonly EventTriggerDimensions: ReadonlyArray<EventTriggerDimension>;
  readonly LogicalOperator: EventTriggerLogicalOperator;
};

export const RecommenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventsConfig: optionalKey(optionalRestJsonMember(EventsConfig)),
    TrainingFrequency: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    InferenceConfig: optionalKey(optionalRestJsonMember(InferenceConfig)),
    IncludedColumns: optionalKey(optionalRestJsonMember(IncludedColumns)),
    ExcludedColumns: optionalKey(optionalRestJsonMember(IncludedColumns)),
    DiversityConfig: optionalKey(optionalRestJsonMember(DiversityConfig)),
  }).annotate({ identifier: "RecommenderConfig" }),
);

export type RecommenderConfig = {
  readonly EventsConfig?: EventsConfig;
  readonly TrainingFrequency?: typeof Schema_Number.Type;
  readonly InferenceConfig?: InferenceConfig;
  readonly IncludedColumns?: IncludedColumns;
  readonly ExcludedColumns?: IncludedColumns;
  readonly DiversityConfig?: DiversityConfig;
};

export const TriggerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TriggerType: TriggerType,
    TriggerProperties: optionalKey(optionalRestJsonMember(TriggerProperties)),
  }).annotate({ identifier: "TriggerConfig" }),
);

export type TriggerConfig = {
  readonly TriggerType: TriggerType;
  readonly TriggerProperties?: TriggerProperties;
};

export const FilterDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: AttributeMap,
  }).annotate({ identifier: "FilterDimension" }),
);

export type FilterDimension = {
  readonly Attributes: AttributeMap;
};

export const ProfileAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountNumber: optionalKey(optionalRestJsonMember(ProfileDimension)),
    AdditionalInformation: optionalKey(
      optionalRestJsonMember(ExtraLengthValueProfileDimension),
    ),
    FirstName: optionalKey(optionalRestJsonMember(ProfileDimension)),
    LastName: optionalKey(optionalRestJsonMember(ProfileDimension)),
    MiddleName: optionalKey(optionalRestJsonMember(ProfileDimension)),
    GenderString: optionalKey(optionalRestJsonMember(ProfileDimension)),
    PartyTypeString: optionalKey(optionalRestJsonMember(ProfileDimension)),
    BirthDate: optionalKey(optionalRestJsonMember(DateDimension)),
    PhoneNumber: optionalKey(optionalRestJsonMember(ProfileDimension)),
    BusinessName: optionalKey(optionalRestJsonMember(ProfileDimension)),
    BusinessPhoneNumber: optionalKey(optionalRestJsonMember(ProfileDimension)),
    HomePhoneNumber: optionalKey(optionalRestJsonMember(ProfileDimension)),
    MobilePhoneNumber: optionalKey(optionalRestJsonMember(ProfileDimension)),
    EmailAddress: optionalKey(optionalRestJsonMember(ProfileDimension)),
    PersonalEmailAddress: optionalKey(optionalRestJsonMember(ProfileDimension)),
    BusinessEmailAddress: optionalKey(optionalRestJsonMember(ProfileDimension)),
    Address: optionalKey(optionalRestJsonMember(AddressDimension)),
    ShippingAddress: optionalKey(optionalRestJsonMember(AddressDimension)),
    MailingAddress: optionalKey(optionalRestJsonMember(AddressDimension)),
    BillingAddress: optionalKey(optionalRestJsonMember(AddressDimension)),
    Attributes: optionalKey(optionalRestJsonMember(CustomAttributes)),
    ProfileType: optionalKey(optionalRestJsonMember(ProfileTypeDimension)),
  }).annotate({ identifier: "ProfileAttributes", format: "password" }),
);

export type ProfileAttributes = {
  readonly AccountNumber?: ProfileDimension;
  readonly AdditionalInformation?: ExtraLengthValueProfileDimension;
  readonly FirstName?: ProfileDimension;
  readonly LastName?: ProfileDimension;
  readonly MiddleName?: ProfileDimension;
  readonly GenderString?: ProfileDimension;
  readonly PartyTypeString?: ProfileDimension;
  readonly BirthDate?: DateDimension;
  readonly PhoneNumber?: ProfileDimension;
  readonly BusinessName?: ProfileDimension;
  readonly BusinessPhoneNumber?: ProfileDimension;
  readonly HomePhoneNumber?: ProfileDimension;
  readonly MobilePhoneNumber?: ProfileDimension;
  readonly EmailAddress?: ProfileDimension;
  readonly PersonalEmailAddress?: ProfileDimension;
  readonly BusinessEmailAddress?: ProfileDimension;
  readonly Address?: AddressDimension;
  readonly ShippingAddress?: AddressDimension;
  readonly MailingAddress?: AddressDimension;
  readonly BillingAddress?: AddressDimension;
  readonly Attributes?: CustomAttributes;
  readonly ProfileType?: ProfileTypeDimension;
};

export const IntentFilterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Groups: Schema_Array(IntentFilterGroup).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    LogicalOperator: EventTriggerLogicalOperator,
  }).annotate({ identifier: "IntentFilterDefinition" }),
);

export type IntentFilterDefinition = {
  readonly Groups: ReadonlyArray<IntentFilterGroup>;
  readonly LogicalOperator: EventTriggerLogicalOperator;
};

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DefaultExpirationDays: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1098).annotate({
        expected: "a value less than or equal to 1098",
      }),
    ),
    DefaultEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    DeadLetterQueueUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Matching: optionalKey(optionalRestJsonMember(MatchingRequest)),
    RuleBasedMatching: optionalKey(
      optionalRestJsonMember(RuleBasedMatchingRequest),
    ),
    DataStore: optionalKey(optionalRestJsonMember(DataStoreRequest)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DefaultExpirationDays: typeof Schema_Number.Type;
  readonly DefaultEncryptionKey?: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly Matching?: MatchingRequest;
  readonly RuleBasedMatching?: RuleBasedMatchingRequest;
  readonly DataStore?: DataStoreRequest;
  readonly Tags?: TagMap;
};

export const UpdateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DefaultExpirationDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1098).annotate({
            expected: "a value less than or equal to 1098",
          }),
        ),
      ),
    ),
    DefaultEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    DeadLetterQueueUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Matching: optionalKey(optionalRestJsonMember(MatchingRequest)),
    RuleBasedMatching: optionalKey(
      optionalRestJsonMember(RuleBasedMatchingRequest),
    ),
    DataStore: optionalKey(optionalRestJsonMember(DataStoreRequest)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type UpdateDomainRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DefaultExpirationDays?: typeof Schema_Number.Type;
  readonly DefaultEncryptionKey?: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly Matching?: MatchingRequest;
  readonly RuleBasedMatching?: RuleBasedMatchingRequest;
  readonly DataStore?: DataStoreRequest;
  readonly Tags?: TagMap;
};

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DefaultExpirationDays: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1098).annotate({
          expected: "a value less than or equal to 1098",
        }),
      ),
      DefaultEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      DeadLetterQueueUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      Matching: optionalKey(optionalRestJsonMember(MatchingResponse)),
      RuleBasedMatching: optionalKey(
        optionalRestJsonMember(RuleBasedMatchingResponse),
      ),
      DataStore: optionalKey(optionalRestJsonMember(DataStoreResponse)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDomainResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DefaultExpirationDays: typeof Schema_Number.Type;
  readonly DefaultEncryptionKey?: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly Matching?: MatchingResponse;
  readonly RuleBasedMatching?: RuleBasedMatchingResponse;
  readonly DataStore?: DataStoreResponse;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const GetDomainResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DefaultExpirationDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1098).annotate({
            expected: "a value less than or equal to 1098",
          }),
        ),
      ),
    ),
    DefaultEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    DeadLetterQueueUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Stats: optionalKey(optionalRestJsonMember(DomainStats)),
    Matching: optionalKey(optionalRestJsonMember(MatchingResponse)),
    RuleBasedMatching: optionalKey(
      optionalRestJsonMember(RuleBasedMatchingResponse),
    ),
    DataStore: optionalKey(optionalRestJsonMember(DataStoreResponse)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetDomainResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DefaultExpirationDays?: typeof Schema_Number.Type;
  readonly DefaultEncryptionKey?: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly Stats?: DomainStats;
  readonly Matching?: MatchingResponse;
  readonly RuleBasedMatching?: RuleBasedMatchingResponse;
  readonly DataStore?: DataStoreResponse;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const UpdateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DefaultExpirationDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1098).annotate({
              expected: "a value less than or equal to 1098",
            }),
          ),
        ),
      ),
      DefaultEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      DeadLetterQueueUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      Matching: optionalKey(optionalRestJsonMember(MatchingResponse)),
      RuleBasedMatching: optionalKey(
        optionalRestJsonMember(RuleBasedMatchingResponse),
      ),
      DataStore: optionalKey(optionalRestJsonMember(DataStoreResponse)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type UpdateDomainResponseContent = {
  readonly DomainName: typeof Schema_String.Type;
  readonly DefaultExpirationDays?: typeof Schema_Number.Type;
  readonly DefaultEncryptionKey?: typeof Schema_String.Type;
  readonly DeadLetterQueueUrl?: typeof Schema_String.Type;
  readonly Matching?: MatchingResponse;
  readonly RuleBasedMatching?: RuleBasedMatchingResponse;
  readonly DataStore?: DataStoreResponse;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly LastUpdatedAt: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const CalculatedCustomAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CalculatedAttributeDimension).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "CalculatedCustomAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CalculatedCustomAttributes = Readonly<
  Record<typeof Schema_String.Type, CalculatedAttributeDimension>
>;

export const BatchGetProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchGetProfileError)),
      ),
      Profiles: optionalKey(optionalRestJsonMember(Schema_Array(Profile))),
    }),
);

export type BatchGetProfileResponseContent = {
  readonly Errors?: ReadonlyArray<BatchGetProfileError>;
  readonly Profiles?: ReadonlyArray<Profile>;
};

export const SearchProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(Profile))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type SearchProfilesResponseContent = {
  readonly Items?: ReadonlyArray<Profile>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ProfileQueryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String,
    QueryResult: QueryResult,
    Profile: optionalKey(optionalRestJsonMember(Profile)),
  }).annotate({ identifier: "ProfileQueryResult" }),
);

export type ProfileQueryResult = {
  readonly ProfileId: typeof Schema_String.Type;
  readonly QueryResult: QueryResult;
  readonly Profile?: Profile;
};

export const ListRecommenderSchemasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      RecommenderSchemas: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommenderSchemaSummary)),
      ),
    }),
  );

export type ListRecommenderSchemasResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly RecommenderSchemas?: ReadonlyArray<RecommenderSchemaSummary>;
};

export const DetectProfileObjectTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectedProfileObjectTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(DetectedProfileObjectType)),
      ),
    }),
  );

export type DetectProfileObjectTypeResponseContent = {
  readonly DetectedProfileObjectTypes?: ReadonlyArray<DetectedProfileObjectType>;
};

export const CreateRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    RecommenderName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    RecommenderRecipeName: RecommenderRecipeName,
    RecommenderConfig: optionalKey(optionalRestJsonMember(RecommenderConfig)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    RecommenderSchemaName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly RecommenderRecipeName: RecommenderRecipeName;
  readonly RecommenderConfig?: RecommenderConfig;
  readonly Description?: typeof Schema_String.Type;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const UpdateRecommenderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    RecommenderName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    RecommenderConfig: optionalKey(optionalRestJsonMember(RecommenderConfig)),
    RecommenderVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type UpdateRecommenderRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly RecommenderConfig?: RecommenderConfig;
  readonly RecommenderVersionName?: typeof Schema_String.Type;
};

export const RecommenderUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommenderConfig: optionalKey(optionalRestJsonMember(RecommenderConfig)),
    Status: optionalKey(optionalRestJsonMember(RecommenderStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    RecommenderVersionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "RecommenderUpdate" }),
);

export type RecommenderUpdate = {
  readonly RecommenderConfig?: RecommenderConfig;
  readonly Status?: RecommenderStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly RecommenderVersionName?: typeof Schema_String.Type;
};

export const FlowDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    FlowName: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_15,
    ),
    KmsArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    SourceFlowConfig: SourceFlowConfig,
    Tasks: Schema_Array(Task),
    TriggerConfig: TriggerConfig,
  }).annotate({ identifier: "FlowDefinition", format: "password" }),
);

export type FlowDefinition = {
  readonly Description?: typeof Schema_String.Type;
  readonly FlowName: typeof Schema_String.Type;
  readonly KmsArn: typeof Schema_String.Type;
  readonly SourceFlowConfig: SourceFlowConfig;
  readonly Tasks: ReadonlyArray<Task>;
  readonly TriggerConfig: TriggerConfig;
};

export const FilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: Type,
    Dimensions: Schema_Array(FilterDimension).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "FilterGroup" }),
);

export type FilterGroup = {
  readonly Type: Type;
  readonly Dimensions: ReadonlyArray<FilterDimension>;
};

export const CreateEventTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventTriggerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ObjectTypeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    EventTriggerConditions: Schema_Array(EventTriggerCondition)
      .annotate({ format: "password" })
      .check(isMinLength(1), isMaxLength(5)),
    SegmentFilter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    IntentFilterDefinition: optionalKey(
      optionalRestJsonMember(IntentFilterDefinition),
    ),
    EventTriggerLimits: optionalKey(optionalRestJsonMember(EventTriggerLimits)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateEventTriggerRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventTriggerName: typeof Schema_String.Type;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EventTriggerConditions: ReadonlyArray<EventTriggerCondition>;
  readonly SegmentFilter?: typeof Schema_String.Type;
  readonly IntentFilterDefinition?: IntentFilterDefinition;
  readonly EventTriggerLimits?: EventTriggerLimits;
  readonly Tags?: TagMap;
};

export const CreateEventTriggerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventTriggerName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ObjectTypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      EventTriggerConditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventTriggerCondition)
            .annotate({ format: "password" })
            .check(isMinLength(1), isMaxLength(5)),
        ),
      ),
      SegmentFilter: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      IntentFilterDefinition: optionalKey(
        optionalRestJsonMember(IntentFilterDefinition),
      ),
      EventTriggerLimits: optionalKey(
        optionalRestJsonMember(EventTriggerLimits),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEventTriggerResponseContent = {
  readonly EventTriggerName?: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EventTriggerConditions?: ReadonlyArray<EventTriggerCondition>;
  readonly SegmentFilter?: typeof Schema_String.Type;
  readonly IntentFilterDefinition?: IntentFilterDefinition;
  readonly EventTriggerLimits?: EventTriggerLimits;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const GetEventTriggerResponseContent = CreateEventTriggerResponseContent;

export type GetEventTriggerResponseContent = {
  readonly EventTriggerName?: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EventTriggerConditions?: ReadonlyArray<EventTriggerCondition>;
  readonly SegmentFilter?: typeof Schema_String.Type;
  readonly IntentFilterDefinition?: IntentFilterDefinition;
  readonly EventTriggerLimits?: EventTriggerLimits;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const UpdateEventTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EventTriggerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ObjectTypeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    EventTriggerConditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventTriggerCondition)
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    SegmentFilter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    IntentFilterDefinition: optionalKey(
      optionalRestJsonMember(IntentFilterDefinition),
    ),
    EventTriggerLimits: optionalKey(optionalRestJsonMember(EventTriggerLimits)),
  }),
);

export type UpdateEventTriggerRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly EventTriggerName: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EventTriggerConditions?: ReadonlyArray<EventTriggerCondition>;
  readonly SegmentFilter?: typeof Schema_String.Type;
  readonly IntentFilterDefinition?: IntentFilterDefinition;
  readonly EventTriggerLimits?: EventTriggerLimits;
};

export const UpdateEventTriggerResponseContent =
  CreateEventTriggerResponseContent;

export type UpdateEventTriggerResponseContent = {
  readonly EventTriggerName?: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EventTriggerConditions?: ReadonlyArray<EventTriggerCondition>;
  readonly SegmentFilter?: typeof Schema_String.Type;
  readonly IntentFilterDefinition?: IntentFilterDefinition;
  readonly EventTriggerLimits?: EventTriggerLimits;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ProfileAttributes: ProfileAttributes,
      }).annotate({ title: "ProfileAttributes" }),
      Struct({
        CalculatedAttributes: CalculatedCustomAttributes,
      }).annotate({ title: "CalculatedAttributes" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Dimension" }),
);

export type Dimension =
  | {
      readonly ProfileAttributes: ProfileAttributes;
    }
  | {
      readonly CalculatedAttributes: CalculatedCustomAttributes;
    };

export const GetSegmentMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SegmentDefinitionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Profiles: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileQueryResult)),
      ),
      Failures: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileQueryFailures)),
      ),
      LastComputedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetSegmentMembershipResponseContent = {
  readonly SegmentDefinitionName?: typeof Schema_String.Type;
  readonly Profiles?: ReadonlyArray<ProfileQueryResult>;
  readonly Failures?: ReadonlyArray<ProfileQueryFailures>;
  readonly LastComputedAt?: typeof Schema_Number.Type;
};

export const GetRecommenderResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecommenderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      RecommenderRecipeName: RecommenderRecipeName,
      RecommenderSchemaName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      RecommenderConfig: optionalKey(optionalRestJsonMember(RecommenderConfig)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(RecommenderStatus)),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      LatestRecommenderUpdate: optionalKey(
        optionalRestJsonMember(RecommenderUpdate),
      ),
      ActiveRecommenderVersionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_10,
          ),
        ),
      ),
      TrainingMetrics: optionalKey(
        optionalRestJsonMember(Schema_Array(TrainingMetrics)),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetRecommenderResponseContent = {
  readonly RecommenderName: typeof Schema_String.Type;
  readonly RecommenderRecipeName: RecommenderRecipeName;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly RecommenderConfig?: RecommenderConfig;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: RecommenderStatus;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly LatestRecommenderUpdate?: RecommenderUpdate;
  readonly ActiveRecommenderVersionName?: typeof Schema_String.Type;
  readonly TrainingMetrics?: ReadonlyArray<TrainingMetrics>;
  readonly Tags?: TagMap;
};

export const RecommenderSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommenderName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    RecipeName: optionalKey(optionalRestJsonMember(RecommenderRecipeName)),
    RecommenderSchemaName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    RecommenderConfig: optionalKey(optionalRestJsonMember(RecommenderConfig)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RecommenderStatus)),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    LatestRecommenderUpdate: optionalKey(
      optionalRestJsonMember(RecommenderUpdate),
    ),
  }).annotate({ identifier: "RecommenderSummary" }),
);

export type RecommenderSummary = {
  readonly RecommenderName?: typeof Schema_String.Type;
  readonly RecipeName?: RecommenderRecipeName;
  readonly RecommenderSchemaName?: typeof Schema_String.Type;
  readonly RecommenderConfig?: RecommenderConfig;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: RecommenderStatus;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly LatestRecommenderUpdate?: RecommenderUpdate;
};

export const PutIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ObjectTypeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    ObjectTypeNames: optionalKey(optionalRestJsonMember(ObjectTypeNames)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    FlowDefinition: optionalKey(optionalRestJsonMember(FlowDefinition)),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    EventTriggerNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    Scope: optionalKey(optionalRestJsonMember(Scope)),
  }),
);

export type PutIntegrationRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly Uri?: typeof Schema_String.Type;
  readonly ObjectTypeName?: typeof Schema_String.Type;
  readonly ObjectTypeNames?: ObjectTypeNames;
  readonly Tags?: TagMap;
  readonly FlowDefinition?: FlowDefinition;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly EventTriggerNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: Scope;
};

export const AppflowIntegration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowDefinition: FlowDefinition,
    Batches: optionalKey(optionalRestJsonMember(Schema_Array(Batch))),
  }).annotate({ identifier: "AppflowIntegration" }),
);

export type AppflowIntegration = {
  readonly FlowDefinition: FlowDefinition;
  readonly Batches?: ReadonlyArray<Batch>;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Include: Include,
    Groups: Schema_Array(FilterGroup).check(isMinLength(1), isMaxLength(2)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Include: Include;
  readonly Groups: ReadonlyArray<FilterGroup>;
};

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Dimensions: optionalKey(optionalRestJsonMember(Schema_Array(Dimension))),
    SourceSegments: optionalKey(
      optionalRestJsonMember(Schema_Array(SourceSegment)),
    ),
    SourceType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<IncludeOptions> => IncludeOptions).annotate({
          default: "ALL",
        }),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<IncludeOptions> => IncludeOptions).annotate({
          default: "ALL",
        }),
      ),
    ),
  }).annotate({ identifier: "Group" }),
);

export type Group = {
  readonly Dimensions?: ReadonlyArray<Dimension>;
  readonly SourceSegments?: ReadonlyArray<SourceSegment>;
  readonly SourceType?: IncludeOptions;
  readonly Type?: IncludeOptions;
};

export const ListRecommendersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Recommenders: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommenderSummary)),
      ),
    }),
);

export type ListRecommendersResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Recommenders?: ReadonlyArray<RecommenderSummary>;
};

export const IntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppflowIntegration: optionalKey(optionalRestJsonMember(AppflowIntegration)),
  }).annotate({ identifier: "IntegrationConfig" }),
);

export type IntegrationConfig = {
  readonly AppflowIntegration?: AppflowIntegration;
};

export const CreateCalculatedAttributeDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      CalculatedAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      AttributeDetails: AttributeDetails,
      Conditions: optionalKey(optionalRestJsonMember(Conditions)),
      Filter: optionalKey(optionalRestJsonMember(Filter)),
      Statistic: Statistic,
      UseHistoricalData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCalculatedAttributeDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly CalculatedAttributeName: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly AttributeDetails: AttributeDetails;
  readonly Conditions?: Conditions;
  readonly Filter?: Filter;
  readonly Statistic: Statistic;
  readonly UseHistoricalData?: typeof Schema_Boolean.Type;
  readonly Tags?: TagMap;
};

export const CreateCalculatedAttributeDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      AttributeDetails: optionalKey(optionalRestJsonMember(AttributeDetails)),
      Conditions: optionalKey(optionalRestJsonMember(Conditions)),
      Filter: optionalKey(optionalRestJsonMember(Filter)),
      Statistic: optionalKey(optionalRestJsonMember(Statistic)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UseHistoricalData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Status: optionalKey(optionalRestJsonMember(ReadinessStatus)),
      Readiness: optionalKey(optionalRestJsonMember(Readiness)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCalculatedAttributeDefinitionResponseContent = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly AttributeDetails?: AttributeDetails;
  readonly Conditions?: Conditions;
  readonly Filter?: Filter;
  readonly Statistic?: Statistic;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly UseHistoricalData?: typeof Schema_Boolean.Type;
  readonly Status?: ReadinessStatus;
  readonly Readiness?: Readiness;
  readonly Tags?: TagMap;
};

export const GetCalculatedAttributeDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculatedAttributeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1000),
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Statistic: optionalKey(optionalRestJsonMember(Statistic)),
      Filter: optionalKey(optionalRestJsonMember(Filter)),
      Conditions: optionalKey(optionalRestJsonMember(Conditions)),
      AttributeDetails: optionalKey(optionalRestJsonMember(AttributeDetails)),
      UseHistoricalData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Status: optionalKey(optionalRestJsonMember(ReadinessStatus)),
      Readiness: optionalKey(optionalRestJsonMember(Readiness)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCalculatedAttributeDefinitionResponseContent = {
  readonly CalculatedAttributeName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly Statistic?: Statistic;
  readonly Filter?: Filter;
  readonly Conditions?: Conditions;
  readonly AttributeDetails?: AttributeDetails;
  readonly UseHistoricalData?: typeof Schema_Boolean.Type;
  readonly Status?: ReadinessStatus;
  readonly Readiness?: Readiness;
  readonly Tags?: TagMap;
};

export const SegmentGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Groups: optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    Include: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<IncludeOptions> => IncludeOptions).annotate({
          default: "ALL",
        }),
      ),
    ),
  }).annotate({ identifier: "SegmentGroup", format: "password" }),
);

export type SegmentGroup = {
  readonly Groups?: ReadonlyArray<Group>;
  readonly Include?: IncludeOptions;
};

export const SegmentGroupStructure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Groups: optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    Include: optionalKey(optionalRestJsonMember(IncludeOptions)),
  }).annotate({ identifier: "SegmentGroupStructure" }),
);

export type SegmentGroupStructure = {
  readonly Groups?: ReadonlyArray<Group>;
  readonly Include?: IncludeOptions;
};

export const CreateIntegrationWorkflowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      WorkflowType: WorkflowType,
      IntegrationConfig: IntegrationConfig,
      ObjectTypeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      RoleArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_7,
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateIntegrationWorkflowRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly WorkflowType: WorkflowType;
  readonly IntegrationConfig: IntegrationConfig;
  readonly ObjectTypeName: typeof Schema_String.Type;
  readonly RoleArn: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const CreateSegmentDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentDefinitionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      DisplayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4000),
          ),
        ),
      ),
      SegmentGroups: optionalKey(optionalRestJsonMember(SegmentGroup)),
      SegmentSqlQuery: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(50000),
          ),
        ),
      ),
      SegmentSort: optionalKey(optionalRestJsonMember(SegmentSort)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateSegmentDefinitionRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentDefinitionName: typeof Schema_String.Type;
  readonly DisplayName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly SegmentGroups?: SegmentGroup;
  readonly SegmentSqlQuery?: typeof Schema_String.Type;
  readonly SegmentSort?: SegmentSort;
  readonly Tags?: TagMap;
};

export const GetSegmentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SegmentDefinitionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4000),
          ),
        ),
      ),
      SegmentGroups: optionalKey(optionalRestJsonMember(SegmentGroup)),
      SegmentSort: optionalKey(optionalRestJsonMember(SegmentSort)),
      SegmentDefinitionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      SegmentSqlQuery: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(50000),
          ),
        ),
      ),
      SegmentType: optionalKey(optionalRestJsonMember(SegmentType)),
    }),
  );

export type GetSegmentDefinitionResponseContent = {
  readonly SegmentDefinitionName?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly SegmentGroups?: SegmentGroup;
  readonly SegmentSort?: SegmentSort;
  readonly SegmentDefinitionArn: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
  readonly SegmentSqlQuery?: typeof Schema_String.Type;
  readonly SegmentType?: SegmentType;
};

export const CreateSegmentEstimateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      SegmentQuery: optionalKey(optionalRestJsonMember(SegmentGroupStructure)),
      SegmentSqlQuery: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(50000),
          ),
        ),
      ),
    }),
);

export type CreateSegmentEstimateRequest = {
  readonly DomainName: typeof Schema_String.Type;
  readonly SegmentQuery?: SegmentGroupStructure;
  readonly SegmentSqlQuery?: typeof Schema_String.Type;
};
