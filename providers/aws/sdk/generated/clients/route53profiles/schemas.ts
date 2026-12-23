// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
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
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      ResourceProperties: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateResourceToProfileRequest =
  typeof AssociateResourceToProfileRequest.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const DeleteProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type DeleteProfileRequest = typeof DeleteProfileRequest.Type;

export const DisassociateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ResourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type DisassociateProfileRequest = typeof DisassociateProfileRequest.Type;

export const DisassociateResourceFromProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    }),
  );

export type DisassociateResourceFromProfileRequest =
  typeof DisassociateResourceFromProfileRequest.Type;

export const GetProfileRequest = DeleteProfileRequest;

export type GetProfileRequest = typeof GetProfileRequest.Type;

export const GetProfileAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileAssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
    }),
);

export type GetProfileAssociationRequest =
  typeof GetProfileAssociationRequest.Type;

export const GetProfileResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileResourceAssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
    }),
  );

export type GetProfileResourceAssociationRequest =
  typeof GetProfileResourceAssociationRequest.Type;

export const ListProfileAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      ProfileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProfileAssociationsRequest =
  typeof ListProfileAssociationsRequest.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListProfileResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfileResourceAssociationsRequest =
  typeof ListProfileResourceAssociationsRequest.Type;

export const ListProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListProfilesRequest = typeof ListProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProfileAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileAssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Priority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(9900).annotate({
              expected: "a value less than or equal to 9900",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateProfileAssociationRequest =
  typeof UpdateProfileAssociationRequest.Type;

export const UpdateProfileResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileResourceAssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      ResourceProperties: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateProfileResourceAssociationRequest =
  typeof UpdateProfileResourceAssociationRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ResourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    Priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(9900).annotate({
            expected: "a value less than or equal to 9900",
          }),
        ),
      ),
    ),
  }),
);

export type AssociateProfileRequest = typeof AssociateProfileRequest.Type;

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    ClientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateProfileRequest = typeof CreateProfileRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ProfileAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(32)),
      ),
    ),
    ProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(9900).annotate({
            expected: "a value less than or equal to 9900",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileAssociation" }),
);

export type ProfileAssociation = typeof ProfileAssociation.Type;

export const ProfileResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(32)),
      ),
    ),
    ProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceProperties: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileResourceAssociation" }),
);

export type ProfileResourceAssociation = typeof ProfileResourceAssociation.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(32)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ProfileStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ShareStatus: optionalKey(optionalRestJsonMember(ShareStatus)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ModificationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const ProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    ShareStatus: optionalKey(optionalRestJsonMember(ShareStatus)),
  }).annotate({ identifier: "ProfileSummary" }),
);

export type ProfileSummary = typeof ProfileSummary.Type;

export const AssociateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileAssociation: optionalKey(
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
    Struct({
      ProfileAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileAssociation)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfileAssociationsResponseContent =
  typeof ListProfileAssociationsResponseContent.Type;

export const UpdateProfileAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileAssociation: ProfileAssociation,
    }),
  );

export type UpdateProfileAssociationResponseContent =
  typeof UpdateProfileAssociationResponseContent.Type;

export const AssociateResourceToProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileResourceAssociation: optionalKey(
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
    Struct({
      ProfileResourceAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileResourceAssociation)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      Profile: optionalKey(optionalRestJsonMember(Profile)),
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
    Struct({
      ProfileSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProfilesResponseContent =
  typeof ListProfilesResponseContent.Type;
