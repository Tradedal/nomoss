// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceExistsException = LimitExceededException;

export type ResourceExistsException = typeof ResourceExistsException.Type;

export const ResourceNotFoundException = LimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const AssociateResourceToProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Name: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      ResourceProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type AssociateResourceToProfileRequest =
  typeof AssociateResourceToProfileRequest.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const DeleteProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type DeleteProfileRequest = typeof DeleteProfileRequest.Type;

export const DisassociateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ResourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type DisassociateProfileRequest = typeof DisassociateProfileRequest.Type;

export const DisassociateResourceFromProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
  );

export type DisassociateResourceFromProfileRequest =
  typeof DisassociateResourceFromProfileRequest.Type;

export const GetProfileRequest = DeleteProfileRequest;

export type GetProfileRequest = typeof GetProfileRequest.Type;

export const GetProfileAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProfileAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type GetProfileAssociationRequest =
  typeof GetProfileAssociationRequest.Type;

export const GetProfileResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileResourceAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
  );

export type GetProfileResourceAssociationRequest =
  typeof GetProfileResourceAssociationRequest.Type;

export const ListProfileAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ProfileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProfileAssociationsRequest =
  typeof ListProfileAssociationsRequest.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListProfileResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfileResourceAssociationsRequest =
  typeof ListProfileResourceAssociationsRequest.Type;

export const ListProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListProfilesRequest = typeof ListProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProfileResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileResourceAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      ResourceProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type UpdateProfileResourceAssociationRequest =
  typeof UpdateProfileResourceAssociationRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileStatus" }),
);

export type ProfileStatus = typeof ProfileStatus.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const AssociateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ResourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type AssociateProfileRequest = typeof AssociateProfileRequest.Type;

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    ClientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateProfileRequest = typeof CreateProfileRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ProfileAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    ProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileAssociation" }),
);

export type ProfileAssociation = typeof ProfileAssociation.Type;

export const ProfileResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    ProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileResourceAssociation" }),
);

export type ProfileResourceAssociation = typeof ProfileResourceAssociation.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ShareStatus: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const ProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    ShareStatus: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }).annotate({ identifier: "ProfileSummary" }),
);

export type ProfileSummary = typeof ProfileSummary.Type;

export const AssociateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProfileAssociation: Schema_optionalKey(
        optionalRestJsonMember(ProfileAssociation),
      ),
    }),
);

export type AssociateProfileResponseContent =
  typeof AssociateProfileResponseContent.Type;

export const DisassociateProfileResponseContent =
  AssociateProfileResponseContent;

export type DisassociateProfileResponseContent =
  typeof DisassociateProfileResponseContent.Type;

export const GetProfileAssociationResponseContent =
  AssociateProfileResponseContent;

export type GetProfileAssociationResponseContent =
  typeof GetProfileAssociationResponseContent.Type;

export const ListProfileAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileAssociation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfileAssociationsResponseContent =
  typeof ListProfileAssociationsResponseContent.Type;

export const AssociateResourceToProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileResourceAssociation: Schema_optionalKey(
        optionalRestJsonMember(ProfileResourceAssociation),
      ),
    }),
  );

export type AssociateResourceToProfileResponseContent =
  typeof AssociateResourceToProfileResponseContent.Type;

export const DisassociateResourceFromProfileResponseContent =
  AssociateResourceToProfileResponseContent;

export type DisassociateResourceFromProfileResponseContent =
  typeof DisassociateResourceFromProfileResponseContent.Type;

export const GetProfileResourceAssociationResponseContent =
  AssociateResourceToProfileResponseContent;

export type GetProfileResourceAssociationResponseContent =
  typeof GetProfileResourceAssociationResponseContent.Type;

export const ListProfileResourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileResourceAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileResourceAssociation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfileResourceAssociationsResponseContent =
  typeof ListProfileResourceAssociationsResponseContent.Type;

export const UpdateProfileResourceAssociationResponseContent =
  AssociateResourceToProfileResponseContent;

export type UpdateProfileResourceAssociationResponseContent =
  typeof UpdateProfileResourceAssociationResponseContent.Type;

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Profile: Schema_optionalKey(optionalRestJsonMember(Profile)),
    }),
);

export type CreateProfileResponseContent =
  typeof CreateProfileResponseContent.Type;

export const DeleteProfileResponseContent = CreateProfileResponseContent;

export type DeleteProfileResponseContent =
  typeof DeleteProfileResponseContent.Type;

export const GetProfileResponseContent = CreateProfileResponseContent;

export type GetProfileResponseContent = typeof GetProfileResponseContent.Type;

export const ListProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProfileSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProfilesResponseContent =
  typeof ListProfilesResponseContent.Type;
