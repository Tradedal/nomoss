// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

export const ApprovalRuleTemplateDoesNotExistException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
  );

export type ApprovalRuleTemplateDoesNotExistException =
  typeof ApprovalRuleTemplateDoesNotExistException.Type;

export const ApprovalRuleTemplateNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleTemplateNameRequiredException =
  typeof ApprovalRuleTemplateNameRequiredException.Type;

export const EncryptionKeyAccessDeniedException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyAccessDeniedException =
  typeof EncryptionKeyAccessDeniedException.Type;

export const EncryptionKeyDisabledException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyDisabledException =
  typeof EncryptionKeyDisabledException.Type;

export const EncryptionKeyNotFoundException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyNotFoundException =
  typeof EncryptionKeyNotFoundException.Type;

export const EncryptionKeyUnavailableException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyUnavailableException =
  typeof EncryptionKeyUnavailableException.Type;

export const InvalidApprovalRuleTemplateNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalRuleTemplateNameException =
  typeof InvalidApprovalRuleTemplateNameException.Type;

export const InvalidRepositoryNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryNameException =
  typeof InvalidRepositoryNameException.Type;

export const MaximumRuleTemplatesAssociatedWithRepositoryException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumRuleTemplatesAssociatedWithRepositoryException =
  typeof MaximumRuleTemplatesAssociatedWithRepositoryException.Type;

export const RepositoryDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryDoesNotExistException =
  typeof RepositoryDoesNotExistException.Type;

export const RepositoryNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryNameRequiredException =
  typeof RepositoryNameRequiredException.Type;

export const EncryptionIntegrityChecksFailedException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionIntegrityChecksFailedException =
  typeof EncryptionIntegrityChecksFailedException.Type;

export const MaximumRepositoryNamesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumRepositoryNamesExceededException =
  typeof MaximumRepositoryNamesExceededException.Type;

export const RepositoryNamesRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryNamesRequiredException =
  typeof RepositoryNamesRequiredException.Type;

export const CommitDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitDoesNotExistException =
  typeof CommitDoesNotExistException.Type;

export const CommitRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitRequiredException = typeof CommitRequiredException.Type;

export const InvalidCommitException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidCommitException = typeof InvalidCommitException.Type;

export const InvalidConflictDetailLevelException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidConflictDetailLevelException =
  typeof InvalidConflictDetailLevelException.Type;

export const InvalidConflictResolutionStrategyException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidConflictResolutionStrategyException =
  typeof InvalidConflictResolutionStrategyException.Type;

export const InvalidContinuationTokenException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidContinuationTokenException =
  typeof InvalidContinuationTokenException.Type;

export const InvalidMaxConflictFilesException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidMaxConflictFilesException =
  typeof InvalidMaxConflictFilesException.Type;

export const InvalidMaxMergeHunksException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidMaxMergeHunksException =
  typeof InvalidMaxMergeHunksException.Type;

export const InvalidMergeOptionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidMergeOptionException =
  typeof InvalidMergeOptionException.Type;

export const MaximumFileContentToLoadExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumFileContentToLoadExceededException =
  typeof MaximumFileContentToLoadExceededException.Type;

export const MaximumItemsToCompareExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumItemsToCompareExceededException =
  typeof MaximumItemsToCompareExceededException.Type;

export const MergeOptionRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type MergeOptionRequiredException =
  typeof MergeOptionRequiredException.Type;

export const TipsDivergenceExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type TipsDivergenceExceededException =
  typeof TipsDivergenceExceededException.Type;

export const CommitIdsLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitIdsLimitExceededException =
  typeof CommitIdsLimitExceededException.Type;

export const CommitIdsListRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitIdsListRequiredException =
  typeof CommitIdsListRequiredException.Type;

export const ApprovalRuleTemplateContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleTemplateContentRequiredException =
  typeof ApprovalRuleTemplateContentRequiredException.Type;

export const ApprovalRuleTemplateNameAlreadyExistsException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleTemplateNameAlreadyExistsException =
  typeof ApprovalRuleTemplateNameAlreadyExistsException.Type;

export const InvalidApprovalRuleTemplateContentException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalRuleTemplateContentException =
  typeof InvalidApprovalRuleTemplateContentException.Type;

export const InvalidApprovalRuleTemplateDescriptionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalRuleTemplateDescriptionException =
  typeof InvalidApprovalRuleTemplateDescriptionException.Type;

export const NumberOfRuleTemplatesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type NumberOfRuleTemplatesExceededException =
  typeof NumberOfRuleTemplatesExceededException.Type;

export const BranchNameExistsException =
  ApprovalRuleTemplateDoesNotExistException;

export type BranchNameExistsException = typeof BranchNameExistsException.Type;

export const BranchNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type BranchNameRequiredException =
  typeof BranchNameRequiredException.Type;

export const CommitIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitIdRequiredException = typeof CommitIdRequiredException.Type;

export const InvalidBranchNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidBranchNameException = typeof InvalidBranchNameException.Type;

export const InvalidCommitIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidCommitIdException = typeof InvalidCommitIdException.Type;

export const BranchDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type BranchDoesNotExistException =
  typeof BranchDoesNotExistException.Type;

export const BranchNameIsTagNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type BranchNameIsTagNameException =
  typeof BranchNameIsTagNameException.Type;

export const CommitMessageLengthExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitMessageLengthExceededException =
  typeof CommitMessageLengthExceededException.Type;

export const DirectoryNameConflictsWithFileNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type DirectoryNameConflictsWithFileNameException =
  typeof DirectoryNameConflictsWithFileNameException.Type;

export const FileContentAndSourceFileSpecifiedException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileContentAndSourceFileSpecifiedException =
  typeof FileContentAndSourceFileSpecifiedException.Type;

export const FileContentSizeLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileContentSizeLimitExceededException =
  typeof FileContentSizeLimitExceededException.Type;

export const FileDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileDoesNotExistException = typeof FileDoesNotExistException.Type;

export const FileEntryRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileEntryRequiredException = typeof FileEntryRequiredException.Type;

export const FileModeRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileModeRequiredException = typeof FileModeRequiredException.Type;

export const FileNameConflictsWithDirectoryNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileNameConflictsWithDirectoryNameException =
  typeof FileNameConflictsWithDirectoryNameException.Type;

export const FilePathConflictsWithSubmodulePathException =
  ApprovalRuleTemplateDoesNotExistException;

export type FilePathConflictsWithSubmodulePathException =
  typeof FilePathConflictsWithSubmodulePathException.Type;

export const FolderContentSizeLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type FolderContentSizeLimitExceededException =
  typeof FolderContentSizeLimitExceededException.Type;

export const InvalidDeletionParameterException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidDeletionParameterException =
  typeof InvalidDeletionParameterException.Type;

export const InvalidEmailException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidEmailException = typeof InvalidEmailException.Type;

export const InvalidFileModeException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidFileModeException = typeof InvalidFileModeException.Type;

export const InvalidParentCommitIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidParentCommitIdException =
  typeof InvalidParentCommitIdException.Type;

export const InvalidPathException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidPathException = typeof InvalidPathException.Type;

export const MaximumFileEntriesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumFileEntriesExceededException =
  typeof MaximumFileEntriesExceededException.Type;

export const NameLengthExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type NameLengthExceededException =
  typeof NameLengthExceededException.Type;

export const NoChangeException = ApprovalRuleTemplateDoesNotExistException;

export type NoChangeException = typeof NoChangeException.Type;

export const ParentCommitDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type ParentCommitDoesNotExistException =
  typeof ParentCommitDoesNotExistException.Type;

export const ParentCommitIdOutdatedException =
  ApprovalRuleTemplateDoesNotExistException;

export type ParentCommitIdOutdatedException =
  typeof ParentCommitIdOutdatedException.Type;

export const ParentCommitIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ParentCommitIdRequiredException =
  typeof ParentCommitIdRequiredException.Type;

export const PathRequiredException = ApprovalRuleTemplateDoesNotExistException;

export type PathRequiredException = typeof PathRequiredException.Type;

export const PutFileEntryConflictException =
  ApprovalRuleTemplateDoesNotExistException;

export type PutFileEntryConflictException =
  typeof PutFileEntryConflictException.Type;

export const RestrictedSourceFileException =
  ApprovalRuleTemplateDoesNotExistException;

export type RestrictedSourceFileException =
  typeof RestrictedSourceFileException.Type;

export const SamePathRequestException =
  ApprovalRuleTemplateDoesNotExistException;

export type SamePathRequestException = typeof SamePathRequestException.Type;

export const SourceFileOrContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type SourceFileOrContentRequiredException =
  typeof SourceFileOrContentRequiredException.Type;

export const ClientRequestTokenRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ClientRequestTokenRequiredException =
  typeof ClientRequestTokenRequiredException.Type;

export const IdempotencyParameterMismatchException =
  ApprovalRuleTemplateDoesNotExistException;

export type IdempotencyParameterMismatchException =
  typeof IdempotencyParameterMismatchException.Type;

export const InvalidClientRequestTokenException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidClientRequestTokenException =
  typeof InvalidClientRequestTokenException.Type;

export const InvalidDescriptionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidDescriptionException =
  typeof InvalidDescriptionException.Type;

export const InvalidReferenceNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidReferenceNameException =
  typeof InvalidReferenceNameException.Type;

export const InvalidTargetException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidTargetException = typeof InvalidTargetException.Type;

export const InvalidTargetsException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidTargetsException = typeof InvalidTargetsException.Type;

export const InvalidTitleException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidTitleException = typeof InvalidTitleException.Type;

export const MaximumOpenPullRequestsExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumOpenPullRequestsExceededException =
  typeof MaximumOpenPullRequestsExceededException.Type;

export const MultipleRepositoriesInPullRequestException =
  ApprovalRuleTemplateDoesNotExistException;

export type MultipleRepositoriesInPullRequestException =
  typeof MultipleRepositoriesInPullRequestException.Type;

export const ReferenceDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReferenceDoesNotExistException =
  typeof ReferenceDoesNotExistException.Type;

export const ReferenceNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReferenceNameRequiredException =
  typeof ReferenceNameRequiredException.Type;

export const ReferenceTypeNotSupportedException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReferenceTypeNotSupportedException =
  typeof ReferenceTypeNotSupportedException.Type;

export const SourceAndDestinationAreSameException =
  ApprovalRuleTemplateDoesNotExistException;

export type SourceAndDestinationAreSameException =
  typeof SourceAndDestinationAreSameException.Type;

export const TargetRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type TargetRequiredException = typeof TargetRequiredException.Type;

export const TargetsRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type TargetsRequiredException = typeof TargetsRequiredException.Type;

export const TitleRequiredException = ApprovalRuleTemplateDoesNotExistException;

export type TitleRequiredException = typeof TitleRequiredException.Type;

export const ApprovalRuleContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleContentRequiredException =
  typeof ApprovalRuleContentRequiredException.Type;

export const ApprovalRuleNameAlreadyExistsException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleNameAlreadyExistsException =
  typeof ApprovalRuleNameAlreadyExistsException.Type;

export const ApprovalRuleNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleNameRequiredException =
  typeof ApprovalRuleNameRequiredException.Type;

export const InvalidApprovalRuleContentException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalRuleContentException =
  typeof InvalidApprovalRuleContentException.Type;

export const InvalidApprovalRuleNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalRuleNameException =
  typeof InvalidApprovalRuleNameException.Type;

export const InvalidPullRequestIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidPullRequestIdException =
  typeof InvalidPullRequestIdException.Type;

export const NumberOfRulesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type NumberOfRulesExceededException =
  typeof NumberOfRulesExceededException.Type;

export const PullRequestAlreadyClosedException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestAlreadyClosedException =
  typeof PullRequestAlreadyClosedException.Type;

export const PullRequestDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestDoesNotExistException =
  typeof PullRequestDoesNotExistException.Type;

export const PullRequestIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestIdRequiredException =
  typeof PullRequestIdRequiredException.Type;

export const EncryptionKeyInvalidIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyInvalidIdException =
  typeof EncryptionKeyInvalidIdException.Type;

export const EncryptionKeyInvalidUsageException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyInvalidUsageException =
  typeof EncryptionKeyInvalidUsageException.Type;

export const InvalidRepositoryDescriptionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryDescriptionException =
  typeof InvalidRepositoryDescriptionException.Type;

export const InvalidSystemTagUsageException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidSystemTagUsageException =
  typeof InvalidSystemTagUsageException.Type;

export const InvalidTagsMapException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidTagsMapException = typeof InvalidTagsMapException.Type;

export const OperationNotAllowedException =
  ApprovalRuleTemplateDoesNotExistException;

export type OperationNotAllowedException =
  typeof OperationNotAllowedException.Type;

export const RepositoryLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryLimitExceededException =
  typeof RepositoryLimitExceededException.Type;

export const RepositoryNameExistsException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryNameExistsException =
  typeof RepositoryNameExistsException.Type;

export const TagPolicyException = ApprovalRuleTemplateDoesNotExistException;

export type TagPolicyException = typeof TagPolicyException.Type;

export const TooManyTagsException = ApprovalRuleTemplateDoesNotExistException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const CreateUnreferencedMergeCommitOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      commitId: Schema_optionalKey(Schema_String),
      treeId: Schema_optionalKey(Schema_String),
    }),
  );

export type CreateUnreferencedMergeCommitOutput =
  typeof CreateUnreferencedMergeCommitOutput.Type;

export const ConcurrentReferenceUpdateException =
  ApprovalRuleTemplateDoesNotExistException;

export type ConcurrentReferenceUpdateException =
  typeof ConcurrentReferenceUpdateException.Type;

export const InvalidConflictResolutionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidConflictResolutionException =
  typeof InvalidConflictResolutionException.Type;

export const InvalidReplacementContentException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidReplacementContentException =
  typeof InvalidReplacementContentException.Type;

export const InvalidReplacementTypeException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidReplacementTypeException =
  typeof InvalidReplacementTypeException.Type;

export const ManualMergeRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ManualMergeRequiredException =
  typeof ManualMergeRequiredException.Type;

export const MaximumConflictResolutionEntriesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumConflictResolutionEntriesExceededException =
  typeof MaximumConflictResolutionEntriesExceededException.Type;

export const MultipleConflictResolutionEntriesException =
  ApprovalRuleTemplateDoesNotExistException;

export type MultipleConflictResolutionEntriesException =
  typeof MultipleConflictResolutionEntriesException.Type;

export const ReplacementContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReplacementContentRequiredException =
  typeof ReplacementContentRequiredException.Type;

export const ReplacementTypeRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReplacementTypeRequiredException =
  typeof ReplacementTypeRequiredException.Type;

export const DeleteApprovalRuleTemplateOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateId: Schema_String,
    }),
  );

export type DeleteApprovalRuleTemplateOutput =
  typeof DeleteApprovalRuleTemplateOutput.Type;

export const ApprovalRuleTemplateInUseException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleTemplateInUseException =
  typeof ApprovalRuleTemplateInUseException.Type;

export const DefaultBranchCannotBeDeletedException =
  ApprovalRuleTemplateDoesNotExistException;

export type DefaultBranchCannotBeDeletedException =
  typeof DefaultBranchCannotBeDeletedException.Type;

export const DeleteCommentContentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_String,
  }),
);

export type DeleteCommentContentInput = typeof DeleteCommentContentInput.Type;

export const CommentDeletedException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentDeletedException = typeof CommentDeletedException.Type;

export const CommentDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentDoesNotExistException =
  typeof CommentDoesNotExistException.Type;

export const CommentIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentIdRequiredException = typeof CommentIdRequiredException.Type;

export const InvalidCommentIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidCommentIdException = typeof InvalidCommentIdException.Type;

export const DeleteFileOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_String,
    blobId: Schema_String,
    treeId: Schema_String,
    filePath: Schema_String,
  }),
);

export type DeleteFileOutput = typeof DeleteFileOutput.Type;

export const DeletePullRequestApprovalRuleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleId: Schema_String,
    }),
  );

export type DeletePullRequestApprovalRuleOutput =
  typeof DeletePullRequestApprovalRuleOutput.Type;

export const CannotDeleteApprovalRuleFromTemplateException =
  ApprovalRuleTemplateDoesNotExistException;

export type CannotDeleteApprovalRuleFromTemplateException =
  typeof CannotDeleteApprovalRuleFromTemplateException.Type;

export const DeleteRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryId: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteRepositoryOutput = typeof DeleteRepositoryOutput.Type;

export const ActorDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type ActorDoesNotExistException = typeof ActorDoesNotExistException.Type;

export const InvalidActorArnException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidActorArnException = typeof InvalidActorArnException.Type;

export const InvalidMaxResultsException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidMaxResultsException = typeof InvalidMaxResultsException.Type;

export const InvalidPullRequestEventTypeException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidPullRequestEventTypeException =
  typeof InvalidPullRequestEventTypeException.Type;

export const EvaluatePullRequestApprovalRulesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      revisionId: Schema_String,
    }),
  );

export type EvaluatePullRequestApprovalRulesInput =
  typeof EvaluatePullRequestApprovalRulesInput.Type;

export const InvalidRevisionIdException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRevisionIdException = typeof InvalidRevisionIdException.Type;

export const RevisionIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RevisionIdRequiredException =
  typeof RevisionIdRequiredException.Type;

export const RevisionNotCurrentException =
  ApprovalRuleTemplateDoesNotExistException;

export type RevisionNotCurrentException =
  typeof RevisionNotCurrentException.Type;

export const GetBlobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_String,
  }),
);

export type GetBlobOutput = typeof GetBlobOutput.Type;

export const BlobIdDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type BlobIdDoesNotExistException =
  typeof BlobIdDoesNotExistException.Type;

export const BlobIdRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type BlobIdRequiredException = typeof BlobIdRequiredException.Type;

export const FileTooLargeException = ApprovalRuleTemplateDoesNotExistException;

export type FileTooLargeException = typeof FileTooLargeException.Type;

export const InvalidBlobIdException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidBlobIdException = typeof InvalidBlobIdException.Type;

export const ValidationException = ApprovalRuleTemplateDoesNotExistException;

export type ValidationException = typeof ValidationException.Type;

export const GetCommentInput = DeleteCommentContentInput;

export type GetCommentInput = typeof GetCommentInput.Type;

export const GetCommentReactionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_String,
    reactionUserArn: Schema_optionalKey(Schema_String),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type GetCommentReactionsInput = typeof GetCommentReactionsInput.Type;

export const InvalidReactionUserArnException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidReactionUserArnException =
  typeof InvalidReactionUserArnException.Type;

export const RepositoryNotAssociatedWithPullRequestException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryNotAssociatedWithPullRequestException =
  typeof RepositoryNotAssociatedWithPullRequestException.Type;

export const CommitIdDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommitIdDoesNotExistException =
  typeof CommitIdDoesNotExistException.Type;

export const PathDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type PathDoesNotExistException = typeof PathDoesNotExistException.Type;

export const FolderDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type FolderDoesNotExistException =
  typeof FolderDoesNotExistException.Type;

export const GetMergeCommitOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceCommitId: Schema_optionalKey(Schema_String),
    destinationCommitId: Schema_optionalKey(Schema_String),
    baseCommitId: Schema_optionalKey(Schema_String),
    mergedCommitId: Schema_optionalKey(Schema_String),
  }),
);

export type GetMergeCommitOutput = typeof GetMergeCommitOutput.Type;

export const InvalidDestinationCommitSpecifierException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidDestinationCommitSpecifierException =
  typeof InvalidDestinationCommitSpecifierException.Type;

export const InvalidSourceCommitSpecifierException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidSourceCommitSpecifierException =
  typeof InvalidSourceCommitSpecifierException.Type;

export const GetPullRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequestId: Schema_String,
  }),
);

export type GetPullRequestInput = typeof GetPullRequestInput.Type;

export const GetPullRequestApprovalStatesInput =
  EvaluatePullRequestApprovalRulesInput;

export type GetPullRequestApprovalStatesInput =
  typeof GetPullRequestApprovalStatesInput.Type;

export const GetPullRequestOverrideStateInput =
  EvaluatePullRequestApprovalRulesInput;

export type GetPullRequestOverrideStateInput =
  typeof GetPullRequestOverrideStateInput.Type;

export const GetPullRequestOverrideStateOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      overridden: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      overrider: Schema_optionalKey(Schema_String),
    }),
  );

export type GetPullRequestOverrideStateOutput =
  typeof GetPullRequestOverrideStateOutput.Type;

export const ListApprovalRuleTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type ListApprovalRuleTemplatesInput =
  typeof ListApprovalRuleTemplatesInput.Type;

export const ListPullRequestsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequestIds: Schema_Array(Schema_String),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListPullRequestsOutput = typeof ListPullRequestsOutput.Type;

export const AuthorDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type AuthorDoesNotExistException =
  typeof AuthorDoesNotExistException.Type;

export const InvalidAuthorArnException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidAuthorArnException = typeof InvalidAuthorArnException.Type;

export const InvalidPullRequestStatusException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidPullRequestStatusException =
  typeof InvalidPullRequestStatusException.Type;

export const InvalidOrderException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidOrderException = typeof InvalidOrderException.Type;

export const InvalidSortByException = ApprovalRuleTemplateDoesNotExistException;

export type InvalidSortByException = typeof InvalidSortByException.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const InvalidResourceArnException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidResourceArnException =
  typeof InvalidResourceArnException.Type;

export const ResourceArnRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ResourceArnRequiredException =
  typeof ResourceArnRequiredException.Type;

export const MergeBranchesByFastForwardOutput =
  CreateUnreferencedMergeCommitOutput;

export type MergeBranchesByFastForwardOutput =
  typeof MergeBranchesByFastForwardOutput.Type;

export const InvalidTargetBranchException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidTargetBranchException =
  typeof InvalidTargetBranchException.Type;

export const MergeBranchesBySquashOutput = CreateUnreferencedMergeCommitOutput;

export type MergeBranchesBySquashOutput =
  typeof MergeBranchesBySquashOutput.Type;

export const MergeBranchesByThreeWayOutput =
  CreateUnreferencedMergeCommitOutput;

export type MergeBranchesByThreeWayOutput =
  typeof MergeBranchesByThreeWayOutput.Type;

export const PullRequestApprovalRulesNotSatisfiedException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestApprovalRulesNotSatisfiedException =
  typeof PullRequestApprovalRulesNotSatisfiedException.Type;

export const TipOfSourceReferenceIsDifferentException =
  ApprovalRuleTemplateDoesNotExistException;

export type TipOfSourceReferenceIsDifferentException =
  typeof TipOfSourceReferenceIsDifferentException.Type;

export const InvalidOverrideStatusException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidOverrideStatusException =
  typeof InvalidOverrideStatusException.Type;

export const OverrideAlreadySetException =
  ApprovalRuleTemplateDoesNotExistException;

export type OverrideAlreadySetException =
  typeof OverrideAlreadySetException.Type;

export const OverrideStatusRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type OverrideStatusRequiredException =
  typeof OverrideStatusRequiredException.Type;

export const BeforeCommitIdAndAfterCommitIdAreSameException =
  ApprovalRuleTemplateDoesNotExistException;

export type BeforeCommitIdAndAfterCommitIdAreSameException =
  typeof BeforeCommitIdAndAfterCommitIdAreSameException.Type;

export const CommentContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentContentRequiredException =
  typeof CommentContentRequiredException.Type;

export const CommentContentSizeLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentContentSizeLimitExceededException =
  typeof CommentContentSizeLimitExceededException.Type;

export const InvalidFileLocationException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidFileLocationException =
  typeof InvalidFileLocationException.Type;

export const InvalidFilePositionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidFilePositionException =
  typeof InvalidFilePositionException.Type;

export const InvalidRelativeFileVersionEnumException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRelativeFileVersionEnumException =
  typeof InvalidRelativeFileVersionEnumException.Type;

export const PostCommentReplyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inReplyTo: Schema_String,
    clientRequestToken: Schema_optionalKey(Schema_String),
    content: Schema_String,
  }),
);

export type PostCommentReplyInput = typeof PostCommentReplyInput.Type;

export const PutCommentReactionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_String,
    reactionValue: Schema_String,
  }),
);

export type PutCommentReactionInput = typeof PutCommentReactionInput.Type;

export const InvalidReactionValueException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidReactionValueException =
  typeof InvalidReactionValueException.Type;

export const ReactionLimitExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReactionLimitExceededException =
  typeof ReactionLimitExceededException.Type;

export const ReactionValueRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ReactionValueRequiredException =
  typeof ReactionValueRequiredException.Type;

export const PutFileOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_String,
    blobId: Schema_String,
    treeId: Schema_String,
  }),
);

export type PutFileOutput = typeof PutFileOutput.Type;

export const FileContentRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type FileContentRequiredException =
  typeof FileContentRequiredException.Type;

export const SameFileContentException =
  ApprovalRuleTemplateDoesNotExistException;

export type SameFileContentException = typeof SameFileContentException.Type;

export const PutRepositoryTriggersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configurationId: Schema_optionalKey(Schema_String),
    }),
);

export type PutRepositoryTriggersOutput =
  typeof PutRepositoryTriggersOutput.Type;

export const InvalidRepositoryTriggerBranchNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerBranchNameException =
  typeof InvalidRepositoryTriggerBranchNameException.Type;

export const InvalidRepositoryTriggerCustomDataException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerCustomDataException =
  typeof InvalidRepositoryTriggerCustomDataException.Type;

export const InvalidRepositoryTriggerDestinationArnException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerDestinationArnException =
  typeof InvalidRepositoryTriggerDestinationArnException.Type;

export const InvalidRepositoryTriggerEventsException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerEventsException =
  typeof InvalidRepositoryTriggerEventsException.Type;

export const InvalidRepositoryTriggerNameException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerNameException =
  typeof InvalidRepositoryTriggerNameException.Type;

export const InvalidRepositoryTriggerRegionException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRepositoryTriggerRegionException =
  typeof InvalidRepositoryTriggerRegionException.Type;

export const MaximumBranchesExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumBranchesExceededException =
  typeof MaximumBranchesExceededException.Type;

export const MaximumRepositoryTriggersExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumRepositoryTriggersExceededException =
  typeof MaximumRepositoryTriggersExceededException.Type;

export const RepositoryTriggerBranchNameListRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryTriggerBranchNameListRequiredException =
  typeof RepositoryTriggerBranchNameListRequiredException.Type;

export const RepositoryTriggerDestinationArnRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryTriggerDestinationArnRequiredException =
  typeof RepositoryTriggerDestinationArnRequiredException.Type;

export const RepositoryTriggerEventsListRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryTriggerEventsListRequiredException =
  typeof RepositoryTriggerEventsListRequiredException.Type;

export const RepositoryTriggerNameRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryTriggerNameRequiredException =
  typeof RepositoryTriggerNameRequiredException.Type;

export const RepositoryTriggersListRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type RepositoryTriggersListRequiredException =
  typeof RepositoryTriggersListRequiredException.Type;

export const TagsMapRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type TagsMapRequiredException = typeof TagsMapRequiredException.Type;

export const InvalidTagKeysListException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidTagKeysListException =
  typeof InvalidTagKeysListException.Type;

export const TagKeysListRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type TagKeysListRequiredException =
  typeof TagKeysListRequiredException.Type;

export const InvalidRuleContentSha256Exception =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidRuleContentSha256Exception =
  typeof InvalidRuleContentSha256Exception.Type;

export const UpdateCommentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_String,
    content: Schema_String,
  }),
);

export type UpdateCommentInput = typeof UpdateCommentInput.Type;

export const CommentNotCreatedByCallerException =
  ApprovalRuleTemplateDoesNotExistException;

export type CommentNotCreatedByCallerException =
  typeof CommentNotCreatedByCallerException.Type;

export const ApprovalRuleDoesNotExistException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalRuleDoesNotExistException =
  typeof ApprovalRuleDoesNotExistException.Type;

export const CannotModifyApprovalRuleFromTemplateException =
  ApprovalRuleTemplateDoesNotExistException;

export type CannotModifyApprovalRuleFromTemplateException =
  typeof CannotModifyApprovalRuleFromTemplateException.Type;

export const ApprovalStateRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type ApprovalStateRequiredException =
  typeof ApprovalStateRequiredException.Type;

export const InvalidApprovalStateException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidApprovalStateException =
  typeof InvalidApprovalStateException.Type;

export const MaximumNumberOfApprovalsExceededException =
  ApprovalRuleTemplateDoesNotExistException;

export type MaximumNumberOfApprovalsExceededException =
  typeof MaximumNumberOfApprovalsExceededException.Type;

export const PullRequestCannotBeApprovedByAuthorException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestCannotBeApprovedByAuthorException =
  typeof PullRequestCannotBeApprovedByAuthorException.Type;

export const InvalidPullRequestStatusUpdateException =
  ApprovalRuleTemplateDoesNotExistException;

export type InvalidPullRequestStatusUpdateException =
  typeof InvalidPullRequestStatusUpdateException.Type;

export const PullRequestStatusRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type PullRequestStatusRequiredException =
  typeof PullRequestStatusRequiredException.Type;

export const EncryptionKeyRequiredException =
  ApprovalRuleTemplateDoesNotExistException;

export type EncryptionKeyRequiredException =
  typeof EncryptionKeyRequiredException.Type;

export const ApprovalRuleTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "ApprovalRuleTemplateName",
    }),
  ),
);

export type ApprovalRuleTemplateName = typeof ApprovalRuleTemplateName.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const MergeOptionTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAST_FORWARD_MERGE"),
    Schema_Literal("SQUASH_MERGE"),
    Schema_Literal("THREE_WAY_MERGE"),
  ]).annotate({ identifier: "MergeOptionTypeEnum" }),
);

export type MergeOptionTypeEnum = typeof MergeOptionTypeEnum.Type;

export const ConflictDetailLevelTypeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("FILE_LEVEL"),
      Schema_Literal("LINE_LEVEL"),
    ]).annotate({ identifier: "ConflictDetailLevelTypeEnum" }),
);

export type ConflictDetailLevelTypeEnum =
  typeof ConflictDetailLevelTypeEnum.Type;

export const ConflictResolutionStrategyTypeEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NONE"),
      Schema_Literal("ACCEPT_SOURCE"),
      Schema_Literal("ACCEPT_DESTINATION"),
      Schema_Literal("AUTOMERGE"),
    ]).annotate({ identifier: "ConflictResolutionStrategyTypeEnum" }),
  );

export type ConflictResolutionStrategyTypeEnum =
  typeof ConflictResolutionStrategyTypeEnum.Type;

export const BatchDescribeMergeConflictsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filePath: Schema_String,
      exceptionName: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchDescribeMergeConflictsError" }),
  );

export type BatchDescribeMergeConflictsError =
  typeof BatchDescribeMergeConflictsError.Type;

export const BatchGetCommitsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BatchGetCommitsError" }),
);

export type BatchGetCommitsError = typeof BatchGetCommitsError.Type;

export const ApprovalRuleTemplateContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(3000).annotate({
        identifier: "ApprovalRuleTemplateContent",
      }),
    ),
);

export type ApprovalRuleTemplateContent =
  typeof ApprovalRuleTemplateContent.Type;

export const ApprovalRuleTemplateDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000).annotate({
        identifier: "ApprovalRuleTemplateDescription",
      }),
    ),
);

export type ApprovalRuleTemplateDescription =
  typeof ApprovalRuleTemplateDescription.Type;

export const BranchName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "BranchName" }),
  ),
);

export type BranchName = typeof BranchName.Type;

export const DeleteFileEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
  }).annotate({ identifier: "DeleteFileEntry" }),
);

export type DeleteFileEntry = typeof DeleteFileEntry.Type;

export const Title = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150).annotate({ identifier: "Title" }),
  ),
);

export type Title = typeof Title.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ApprovalRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "ApprovalRuleName" }),
  ),
);

export type ApprovalRuleName = typeof ApprovalRuleName.Type;

export const ApprovalRuleContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3000).annotate({
      identifier: "ApprovalRuleContent",
    }),
  ),
);

export type ApprovalRuleContent = typeof ApprovalRuleContent.Type;

export const RepositoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({
      identifier: "RepositoryDescription",
    }),
  ),
);

export type RepositoryDescription = typeof RepositoryDescription.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "KmsKeyId" })),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const PullRequestEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PULL_REQUEST_CREATED"),
    Schema_Literal("PULL_REQUEST_STATUS_CHANGED"),
    Schema_Literal("PULL_REQUEST_SOURCE_REFERENCE_UPDATED"),
    Schema_Literal("PULL_REQUEST_MERGE_STATE_CHANGED"),
    Schema_Literal("PULL_REQUEST_APPROVAL_RULE_CREATED"),
    Schema_Literal("PULL_REQUEST_APPROVAL_RULE_UPDATED"),
    Schema_Literal("PULL_REQUEST_APPROVAL_RULE_DELETED"),
    Schema_Literal("PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN"),
    Schema_Literal("PULL_REQUEST_APPROVAL_STATE_CHANGED"),
  ]).annotate({ identifier: "PullRequestEventType" }),
);

export type PullRequestEventType = typeof PullRequestEventType.Type;

export const FileModeTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXECUTABLE"),
    Schema_Literal("NORMAL"),
    Schema_Literal("SYMLINK"),
  ]).annotate({ identifier: "FileModeTypeEnum" }),
);

export type FileModeTypeEnum = typeof FileModeTypeEnum.Type;

export const FileContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(6291456).annotate({ identifier: "FileContent" }),
  ),
);

export type FileContent = typeof FileContent.Type;

export const Folder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    treeId: Schema_optionalKey(Schema_String),
    absolutePath: Schema_optionalKey(Schema_String),
    relativePath: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Folder" }),
);

export type Folder = typeof Folder.Type;

export const SubModule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_optionalKey(Schema_String),
    absolutePath: Schema_optionalKey(Schema_String),
    relativePath: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SubModule" }),
);

export type SubModule = typeof SubModule.Type;

export const PullRequestStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OPEN"), Schema_Literal("CLOSED")]).annotate({
    identifier: "PullRequestStatusEnum",
  }),
);

export type PullRequestStatusEnum = typeof PullRequestStatusEnum.Type;

export const SortByEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("repositoryName"),
    Schema_Literal("lastModifiedDate"),
  ]).annotate({ identifier: "SortByEnum" }),
);

export type SortByEnum = typeof SortByEnum.Type;

export const OrderEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ascending"),
    Schema_Literal("descending"),
  ]).annotate({ identifier: "OrderEnum" }),
);

export type OrderEnum = typeof OrderEnum.Type;

export const OverrideStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OVERRIDE"), Schema_Literal("REVOKE")]).annotate(
    { identifier: "OverrideStatus" },
  ),
);

export type OverrideStatus = typeof OverrideStatus.Type;

export const RepositoryTriggerExecutionFailure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trigger: Schema_optionalKey(Schema_String),
      failureMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RepositoryTriggerExecutionFailure" }),
  );

export type RepositoryTriggerExecutionFailure =
  typeof RepositoryTriggerExecutionFailure.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ApprovalState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("APPROVE"), Schema_Literal("REVOKE")]).annotate({
    identifier: "ApprovalState",
  }),
);

export type ApprovalState = typeof ApprovalState.Type;

export const UserInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    email: Schema_optionalKey(Schema_String),
    date: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UserInfo" }),
);

export type UserInfo = typeof UserInfo.Type;

export const BatchGetRepositoriesErrorCodeEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("EncryptionIntegrityChecksFailedException"),
      Schema_Literal("EncryptionKeyAccessDeniedException"),
      Schema_Literal("EncryptionKeyDisabledException"),
      Schema_Literal("EncryptionKeyNotFoundException"),
      Schema_Literal("EncryptionKeyUnavailableException"),
      Schema_Literal("RepositoryDoesNotExistException"),
    ]).annotate({ identifier: "BatchGetRepositoriesErrorCodeEnum" }),
  );

export type BatchGetRepositoriesErrorCodeEnum =
  typeof BatchGetRepositoriesErrorCodeEnum.Type;

export const SourceFileSpecifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
    isMove: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "SourceFileSpecifier" }),
);

export type SourceFileSpecifier = typeof SourceFileSpecifier.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ReactionCountsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ReactionCountsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReactionCountsMap = typeof ReactionCountsMap.Type;

export const FileSizes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    destination: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    base: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "FileSizes" }),
);

export type FileSizes = typeof FileSizes.Type;

export const IsBinaryFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(Schema_Boolean),
    destination: Schema_optionalKey(Schema_Boolean),
    base: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "IsBinaryFile" }),
);

export type IsBinaryFile = typeof IsBinaryFile.Type;

export const MergeHunkDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startLine: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    endLine: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    hunkContent: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MergeHunkDetail" }),
);

export type MergeHunkDetail = typeof MergeHunkDetail.Type;

export const ReactionValueFormats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    emoji: Schema_optionalKey(Schema_String),
    shortCode: Schema_optionalKey(Schema_String),
    unicode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReactionValueFormats" }),
);

export type ReactionValueFormats = typeof ReactionValueFormats.Type;

export const BlobMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blobId: Schema_optionalKey(Schema_String),
    path: Schema_optionalKey(Schema_String),
    mode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BlobMetadata" }),
);

export type BlobMetadata = typeof BlobMetadata.Type;

export const ChangeTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("A"),
    Schema_Literal("M"),
    Schema_Literal("D"),
  ]).annotate({ identifier: "ChangeTypeEnum" }),
);

export type ChangeTypeEnum = typeof ChangeTypeEnum.Type;

export const RepositoryTriggerEventEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("all"),
    Schema_Literal("updateReference"),
    Schema_Literal("createReference"),
    Schema_Literal("deleteReference"),
  ]).annotate({ identifier: "RepositoryTriggerEventEnum" }),
);

export type RepositoryTriggerEventEnum = typeof RepositoryTriggerEventEnum.Type;

export const RelativeFileVersionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("BEFORE"), Schema_Literal("AFTER")]).annotate({
    identifier: "RelativeFileVersionEnum",
  }),
);

export type RelativeFileVersionEnum = typeof RelativeFileVersionEnum.Type;

export const ReplacementTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KEEP_BASE"),
    Schema_Literal("KEEP_SOURCE"),
    Schema_Literal("KEEP_DESTINATION"),
    Schema_Literal("USE_NEW_CONTENT"),
  ]).annotate({ identifier: "ReplacementTypeEnum" }),
);

export type ReplacementTypeEnum = typeof ReplacementTypeEnum.Type;

export const ObjectTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FILE"),
    Schema_Literal("DIRECTORY"),
    Schema_Literal("GIT_LINK"),
    Schema_Literal("SYMBOLIC_LINK"),
  ]).annotate({ identifier: "ObjectTypeEnum" }),
);

export type ObjectTypeEnum = typeof ObjectTypeEnum.Type;

export const DiffChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONTEXT"),
    Schema_Literal("ADD"),
    Schema_Literal("DELETE"),
  ]).annotate({ identifier: "DiffChangeType" }),
);

export type DiffChangeType = typeof DiffChangeType.Type;

export const DeleteApprovalRuleTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
    }),
);

export type DeleteApprovalRuleTemplateInput =
  typeof DeleteApprovalRuleTemplateInput.Type;

export const GetApprovalRuleTemplateInput = DeleteApprovalRuleTemplateInput;

export type GetApprovalRuleTemplateInput =
  typeof GetApprovalRuleTemplateInput.Type;

export const ListApprovalRuleTemplatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      approvalRuleTemplateNames: Schema_optionalKey(
        Schema_Array(ApprovalRuleTemplateName),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListApprovalRuleTemplatesOutput =
  typeof ListApprovalRuleTemplatesOutput.Type;

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutput =
  ListApprovalRuleTemplatesOutput;

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput =
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutput.Type;

export const ListRepositoriesForApprovalRuleTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type ListRepositoriesForApprovalRuleTemplateInput =
  typeof ListRepositoriesForApprovalRuleTemplateInput.Type;

export const UpdateApprovalRuleTemplateNameInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oldApprovalRuleTemplateName: ApprovalRuleTemplateName,
      newApprovalRuleTemplateName: ApprovalRuleTemplateName,
    }),
  );

export type UpdateApprovalRuleTemplateNameInput =
  typeof UpdateApprovalRuleTemplateNameInput.Type;

export const OriginApprovalRuleTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approvalRuleTemplateId: Schema_optionalKey(Schema_String),
    approvalRuleTemplateName: Schema_optionalKey(ApprovalRuleTemplateName),
  }).annotate({ identifier: "OriginApprovalRuleTemplate" }),
);

export type OriginApprovalRuleTemplate = typeof OriginApprovalRuleTemplate.Type;

export const AssociateApprovalRuleTemplateWithRepositoryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      repositoryName: RepositoryName,
    }),
  );

export type AssociateApprovalRuleTemplateWithRepositoryInput =
  typeof AssociateApprovalRuleTemplateWithRepositoryInput.Type;

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      repositoryNames: Schema_Array(RepositoryName),
    }),
  );

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInput.Type;

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInput =
  BatchAssociateApprovalRuleTemplateWithRepositoriesInput;

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInput.Type;

export const BatchGetCommitsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitIds: Schema_Array(Schema_String),
    repositoryName: RepositoryName,
  }),
);

export type BatchGetCommitsInput = typeof BatchGetCommitsInput.Type;

export const BatchGetRepositoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryNames: Schema_Array(RepositoryName),
  }),
);

export type BatchGetRepositoriesInput = typeof BatchGetRepositoriesInput.Type;

export const DeleteRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
  }),
);

export type DeleteRepositoryInput = typeof DeleteRepositoryInput.Type;

export const DisassociateApprovalRuleTemplateFromRepositoryInput =
  AssociateApprovalRuleTemplateWithRepositoryInput;

export type DisassociateApprovalRuleTemplateFromRepositoryInput =
  typeof DisassociateApprovalRuleTemplateFromRepositoryInput.Type;

export const GetBlobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    blobId: Schema_String,
  }),
);

export type GetBlobInput = typeof GetBlobInput.Type;

export const GetBlobDifferencesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    afterBlobId: Schema_String,
    beforeBlobId: Schema_optionalKey(Schema_String),
    contextLines: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ignoreWhitespace: Schema_optionalKey(Schema_Boolean),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBlobDifferencesInput = typeof GetBlobDifferencesInput.Type;

export const GetCommentsForComparedCommitInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_String,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type GetCommentsForComparedCommitInput =
  typeof GetCommentsForComparedCommitInput.Type;

export const GetCommentsForPullRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      repositoryName: Schema_optionalKey(RepositoryName),
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_optionalKey(Schema_String),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type GetCommentsForPullRequestInput =
  typeof GetCommentsForPullRequestInput.Type;

export const GetCommitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    commitId: Schema_String,
  }),
);

export type GetCommitInput = typeof GetCommitInput.Type;

export const GetDifferencesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    beforeCommitSpecifier: Schema_optionalKey(Schema_String),
    afterCommitSpecifier: Schema_String,
    beforePath: Schema_optionalKey(Schema_String),
    afterPath: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDifferencesInput = typeof GetDifferencesInput.Type;

export const GetFileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    commitSpecifier: Schema_optionalKey(Schema_String),
    filePath: Schema_String,
  }),
);

export type GetFileInput = typeof GetFileInput.Type;

export const GetFolderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    commitSpecifier: Schema_optionalKey(Schema_String),
    folderPath: Schema_String,
  }),
);

export type GetFolderInput = typeof GetFolderInput.Type;

export const GetRepositoryInput = DeleteRepositoryInput;

export type GetRepositoryInput = typeof GetRepositoryInput.Type;

export const GetRepositoryTriggersInput = DeleteRepositoryInput;

export type GetRepositoryTriggersInput = typeof GetRepositoryTriggersInput.Type;

export const ListAssociatedApprovalRuleTemplatesForRepositoryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type ListAssociatedApprovalRuleTemplatesForRepositoryInput =
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInput.Type;

export const ListBranchesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListBranchesInput = typeof ListBranchesInput.Type;

export const ListFileCommitHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: RepositoryName,
      commitSpecifier: Schema_optionalKey(Schema_String),
      filePath: Schema_String,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListFileCommitHistoryRequest =
  typeof ListFileCommitHistoryRequest.Type;

export const ListRepositoriesForApprovalRuleTemplateOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryNames: Schema_optionalKey(Schema_Array(RepositoryName)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListRepositoriesForApprovalRuleTemplateOutput =
  typeof ListRepositoriesForApprovalRuleTemplateOutput.Type;

export const MergePullRequestByFastForwardInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      repositoryName: RepositoryName,
      sourceCommitId: Schema_optionalKey(Schema_String),
    }),
  );

export type MergePullRequestByFastForwardInput =
  typeof MergePullRequestByFastForwardInput.Type;

export const UpdateRepositoryNameInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oldName: RepositoryName,
    newName: RepositoryName,
  }),
);

export type UpdateRepositoryNameInput = typeof UpdateRepositoryNameInput.Type;

export const BatchAssociateApprovalRuleTemplateWithRepositoriesError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      errorCode: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "BatchAssociateApprovalRuleTemplateWithRepositoriesError",
    }),
  );

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesError.Type;

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      errorCode: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "BatchDisassociateApprovalRuleTemplateFromRepositoriesError",
    }),
  );

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesError.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    sourceReference: Schema_String,
    destinationReference: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const RepositoryNameIdPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(RepositoryName),
    repositoryId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RepositoryNameIdPair" }),
);

export type RepositoryNameIdPair = typeof RepositoryNameIdPair.Type;

export const PullRequestCreatedEventMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      sourceCommitId: Schema_optionalKey(Schema_String),
      destinationCommitId: Schema_optionalKey(Schema_String),
      mergeBase: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PullRequestCreatedEventMetadata" }),
);

export type PullRequestCreatedEventMetadata =
  typeof PullRequestCreatedEventMetadata.Type;

export const PullRequestSourceReferenceUpdatedEventMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_optionalKey(Schema_String),
      mergeBase: Schema_optionalKey(Schema_String),
    }).annotate({
      identifier: "PullRequestSourceReferenceUpdatedEventMetadata",
    }),
  );

export type PullRequestSourceReferenceUpdatedEventMetadata =
  typeof PullRequestSourceReferenceUpdatedEventMetadata.Type;

export const GetMergeOptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mergeOptions: Schema_Array(MergeOptionTypeEnum),
    sourceCommitId: Schema_String,
    destinationCommitId: Schema_String,
    baseCommitId: Schema_String,
  }),
);

export type GetMergeOptionsOutput = typeof GetMergeOptionsOutput.Type;

export const MergeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isMerged: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    mergedBy: Schema_optionalKey(Schema_String),
    mergeCommitId: Schema_optionalKey(Schema_String),
    mergeOption: Schema_optionalKey(MergeOptionTypeEnum),
  }).annotate({ identifier: "MergeMetadata" }),
);

export type MergeMetadata = typeof MergeMetadata.Type;

export const BatchDescribeMergeConflictsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      destinationCommitSpecifier: Schema_String,
      sourceCommitSpecifier: Schema_String,
      mergeOption: MergeOptionTypeEnum,
      maxMergeHunks: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      maxConflictFiles: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      filePaths: Schema_optionalKey(Schema_Array(Schema_String)),
      conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
      conflictResolutionStrategy: Schema_optionalKey(
        ConflictResolutionStrategyTypeEnum,
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type BatchDescribeMergeConflictsInput =
  typeof BatchDescribeMergeConflictsInput.Type;

export const DescribeMergeConflictsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: RepositoryName,
      destinationCommitSpecifier: Schema_String,
      sourceCommitSpecifier: Schema_String,
      mergeOption: MergeOptionTypeEnum,
      maxMergeHunks: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      filePath: Schema_String,
      conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
      conflictResolutionStrategy: Schema_optionalKey(
        ConflictResolutionStrategyTypeEnum,
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeMergeConflictsInput =
  typeof DescribeMergeConflictsInput.Type;

export const GetMergeCommitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    sourceCommitSpecifier: Schema_String,
    destinationCommitSpecifier: Schema_String,
    conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
    conflictResolutionStrategy: Schema_optionalKey(
      ConflictResolutionStrategyTypeEnum,
    ),
  }),
);

export type GetMergeCommitInput = typeof GetMergeCommitInput.Type;

export const GetMergeConflictsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    destinationCommitSpecifier: Schema_String,
    sourceCommitSpecifier: Schema_String,
    mergeOption: MergeOptionTypeEnum,
    conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
    maxConflictFiles: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    conflictResolutionStrategy: Schema_optionalKey(
      ConflictResolutionStrategyTypeEnum,
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetMergeConflictsInput = typeof GetMergeConflictsInput.Type;

export const GetMergeOptionsInput = GetMergeCommitInput;

export type GetMergeOptionsInput = typeof GetMergeOptionsInput.Type;

export const UpdateApprovalRuleTemplateContentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      newRuleContent: ApprovalRuleTemplateContent,
      existingRuleContentSha256: Schema_optionalKey(Schema_String),
    }),
  );

export type UpdateApprovalRuleTemplateContentInput =
  typeof UpdateApprovalRuleTemplateContentInput.Type;

export const CreateApprovalRuleTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      approvalRuleTemplateContent: ApprovalRuleTemplateContent,
      approvalRuleTemplateDescription: Schema_optionalKey(
        ApprovalRuleTemplateDescription,
      ),
    }),
);

export type CreateApprovalRuleTemplateInput =
  typeof CreateApprovalRuleTemplateInput.Type;

export const UpdateApprovalRuleTemplateDescriptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplateName: ApprovalRuleTemplateName,
      approvalRuleTemplateDescription: ApprovalRuleTemplateDescription,
    }),
  );

export type UpdateApprovalRuleTemplateDescriptionInput =
  typeof UpdateApprovalRuleTemplateDescriptionInput.Type;

export const ApprovalRuleTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approvalRuleTemplateId: Schema_optionalKey(Schema_String),
    approvalRuleTemplateName: Schema_optionalKey(ApprovalRuleTemplateName),
    approvalRuleTemplateDescription: Schema_optionalKey(
      ApprovalRuleTemplateDescription,
    ),
    approvalRuleTemplateContent: Schema_optionalKey(
      ApprovalRuleTemplateContent,
    ),
    ruleContentSha256: Schema_optionalKey(Schema_String),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    creationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModifiedUser: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ApprovalRuleTemplate" }),
);

export type ApprovalRuleTemplate = typeof ApprovalRuleTemplate.Type;

export const CreateBranchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    branchName: BranchName,
    commitId: Schema_String,
  }),
);

export type CreateBranchInput = typeof CreateBranchInput.Type;

export const DeleteBranchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    branchName: BranchName,
  }),
);

export type DeleteBranchInput = typeof DeleteBranchInput.Type;

export const DeleteFileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    branchName: BranchName,
    filePath: Schema_String,
    parentCommitId: Schema_String,
    keepEmptyFolders: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    commitMessage: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    email: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteFileInput = typeof DeleteFileInput.Type;

export const GetBranchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(RepositoryName),
    branchName: Schema_optionalKey(BranchName),
  }),
);

export type GetBranchInput = typeof GetBranchInput.Type;

export const ListBranchesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branches: Schema_optionalKey(Schema_Array(BranchName)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListBranchesOutput = typeof ListBranchesOutput.Type;

export const MergeBranchesByFastForwardInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: RepositoryName,
      sourceCommitSpecifier: Schema_String,
      destinationCommitSpecifier: Schema_String,
      targetBranch: Schema_optionalKey(BranchName),
    }),
);

export type MergeBranchesByFastForwardInput =
  typeof MergeBranchesByFastForwardInput.Type;

export const UpdateDefaultBranchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    defaultBranchName: BranchName,
  }),
);

export type UpdateDefaultBranchInput = typeof UpdateDefaultBranchInput.Type;

export const BranchInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branchName: Schema_optionalKey(BranchName),
    commitId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BranchInfo" }),
);

export type BranchInfo = typeof BranchInfo.Type;

export const UpdatePullRequestTitleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      title: Title,
    }),
);

export type UpdatePullRequestTitleInput =
  typeof UpdatePullRequestTitleInput.Type;

export const UpdatePullRequestDescriptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      description: Description,
    }),
  );

export type UpdatePullRequestDescriptionInput =
  typeof UpdatePullRequestDescriptionInput.Type;

export const DeletePullRequestApprovalRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      approvalRuleName: ApprovalRuleName,
    }),
  );

export type DeletePullRequestApprovalRuleInput =
  typeof DeletePullRequestApprovalRuleInput.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approved: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    overridden: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    approvalRulesSatisfied: Schema_optionalKey(Schema_Array(ApprovalRuleName)),
    approvalRulesNotSatisfied: Schema_optionalKey(
      Schema_Array(ApprovalRuleName),
    ),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const CreatePullRequestApprovalRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      approvalRuleName: ApprovalRuleName,
      approvalRuleContent: ApprovalRuleContent,
    }),
  );

export type CreatePullRequestApprovalRuleInput =
  typeof CreatePullRequestApprovalRuleInput.Type;

export const UpdatePullRequestApprovalRuleContentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      approvalRuleName: ApprovalRuleName,
      existingRuleContentSha256: Schema_optionalKey(Schema_String),
      newRuleContent: ApprovalRuleContent,
    }),
  );

export type UpdatePullRequestApprovalRuleContentInput =
  typeof UpdatePullRequestApprovalRuleContentInput.Type;

export const ApprovalRuleEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approvalRuleName: Schema_optionalKey(ApprovalRuleName),
    approvalRuleId: Schema_optionalKey(Schema_String),
    approvalRuleContent: Schema_optionalKey(ApprovalRuleContent),
  }).annotate({ identifier: "ApprovalRuleEventMetadata" }),
);

export type ApprovalRuleEventMetadata = typeof ApprovalRuleEventMetadata.Type;

export const UpdateRepositoryDescriptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      repositoryDescription: Schema_optionalKey(RepositoryDescription),
    }),
  );

export type UpdateRepositoryDescriptionInput =
  typeof UpdateRepositoryDescriptionInput.Type;

export const UpdateRepositoryEncryptionKeyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      kmsKeyId: KmsKeyId,
    }),
  );

export type UpdateRepositoryEncryptionKeyInput =
  typeof UpdateRepositoryEncryptionKeyInput.Type;

export const UpdateRepositoryEncryptionKeyOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryId: Schema_optionalKey(Schema_String),
      kmsKeyId: Schema_optionalKey(KmsKeyId),
      originalKmsKeyId: Schema_optionalKey(KmsKeyId),
    }),
  );

export type UpdateRepositoryEncryptionKeyOutput =
  typeof UpdateRepositoryEncryptionKeyOutput.Type;

export const RepositoryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(Schema_String),
    repositoryId: Schema_optionalKey(Schema_String),
    repositoryName: Schema_optionalKey(RepositoryName),
    repositoryDescription: Schema_optionalKey(RepositoryDescription),
    defaultBranch: Schema_optionalKey(BranchName),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    creationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    cloneUrlHttp: Schema_optionalKey(Schema_String),
    cloneUrlSsh: Schema_optionalKey(Schema_String),
    Arn: Schema_optionalKey(Schema_String),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }).annotate({ identifier: "RepositoryMetadata" }),
);

export type RepositoryMetadata = typeof RepositoryMetadata.Type;

export const DescribePullRequestEventsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      pullRequestEventType: Schema_optionalKey(PullRequestEventType),
      actorArn: Schema_optionalKey(Schema_String),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type DescribePullRequestEventsInput =
  typeof DescribePullRequestEventsInput.Type;

export const SetFileModeEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
    fileMode: FileModeTypeEnum,
  }).annotate({ identifier: "SetFileModeEntry" }),
);

export type SetFileModeEntry = typeof SetFileModeEntry.Type;

export const FileMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    absolutePath: Schema_optionalKey(Schema_String),
    blobId: Schema_optionalKey(Schema_String),
    fileMode: Schema_optionalKey(FileModeTypeEnum),
  }).annotate({ identifier: "FileMetadata" }),
);

export type FileMetadata = typeof FileMetadata.Type;

export const File = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blobId: Schema_optionalKey(Schema_String),
    absolutePath: Schema_optionalKey(Schema_String),
    relativePath: Schema_optionalKey(Schema_String),
    fileMode: Schema_optionalKey(FileModeTypeEnum),
  }).annotate({ identifier: "File" }),
);

export type File = typeof File.Type;

export const SymbolicLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blobId: Schema_optionalKey(Schema_String),
    absolutePath: Schema_optionalKey(Schema_String),
    relativePath: Schema_optionalKey(Schema_String),
    fileMode: Schema_optionalKey(FileModeTypeEnum),
  }).annotate({ identifier: "SymbolicLink" }),
);

export type SymbolicLink = typeof SymbolicLink.Type;

export const FileModes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(FileModeTypeEnum),
    destination: Schema_optionalKey(FileModeTypeEnum),
    base: Schema_optionalKey(FileModeTypeEnum),
  }).annotate({ identifier: "FileModes" }),
);

export type FileModes = typeof FileModes.Type;

export const GetFileOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_String,
    blobId: Schema_String,
    filePath: Schema_String,
    fileMode: FileModeTypeEnum,
    fileSize: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
    ),
    fileContent: FileContent,
  }),
);

export type GetFileOutput = typeof GetFileOutput.Type;

export const PutFileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    branchName: BranchName,
    fileContent: FileContent,
    filePath: Schema_String,
    fileMode: Schema_optionalKey(FileModeTypeEnum),
    parentCommitId: Schema_optionalKey(Schema_String),
    commitMessage: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    email: Schema_optionalKey(Schema_String),
  }),
);

export type PutFileInput = typeof PutFileInput.Type;

export const ListPullRequestsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    authorArn: Schema_optionalKey(Schema_String),
    pullRequestStatus: Schema_optionalKey(PullRequestStatusEnum),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ListPullRequestsInput = typeof ListPullRequestsInput.Type;

export const UpdatePullRequestStatusInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      pullRequestStatus: PullRequestStatusEnum,
    }),
);

export type UpdatePullRequestStatusInput =
  typeof UpdatePullRequestStatusInput.Type;

export const PullRequestStatusChangedEventMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestStatus: Schema_optionalKey(PullRequestStatusEnum),
    }).annotate({ identifier: "PullRequestStatusChangedEventMetadata" }),
  );

export type PullRequestStatusChangedEventMetadata =
  typeof PullRequestStatusChangedEventMetadata.Type;

export const ListRepositoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    sortBy: Schema_optionalKey(SortByEnum),
    order: Schema_optionalKey(OrderEnum),
  }),
);

export type ListRepositoriesInput = typeof ListRepositoriesInput.Type;

export const OverridePullRequestApprovalRulesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      revisionId: Schema_String,
      overrideStatus: OverrideStatus,
    }),
  );

export type OverridePullRequestApprovalRulesInput =
  typeof OverridePullRequestApprovalRulesInput.Type;

export const ApprovalRuleOverriddenEventMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revisionId: Schema_optionalKey(Schema_String),
      overrideStatus: Schema_optionalKey(OverrideStatus),
    }).annotate({ identifier: "ApprovalRuleOverriddenEventMetadata" }),
  );

export type ApprovalRuleOverriddenEventMetadata =
  typeof ApprovalRuleOverriddenEventMetadata.Type;

export const TestRepositoryTriggersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      successfulExecutions: Schema_optionalKey(Schema_Array(Schema_String)),
      failedExecutions: Schema_optionalKey(
        Schema_Array(RepositoryTriggerExecutionFailure),
      ),
    }),
);

export type TestRepositoryTriggersOutput =
  typeof TestRepositoryTriggersOutput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdatePullRequestApprovalStateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequestId: Schema_String,
      revisionId: Schema_String,
      approvalState: ApprovalState,
    }),
  );

export type UpdatePullRequestApprovalStateInput =
  typeof UpdatePullRequestApprovalStateInput.Type;

export const Approval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userArn: Schema_optionalKey(Schema_String),
    approvalState: Schema_optionalKey(ApprovalState),
  }).annotate({ identifier: "Approval" }),
);

export type Approval = typeof Approval.Type;

export const ApprovalStateChangedEventMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revisionId: Schema_optionalKey(Schema_String),
      approvalStatus: Schema_optionalKey(ApprovalState),
    }).annotate({ identifier: "ApprovalStateChangedEventMetadata" }),
  );

export type ApprovalStateChangedEventMetadata =
  typeof ApprovalStateChangedEventMetadata.Type;

export const Commit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_optionalKey(Schema_String),
    treeId: Schema_optionalKey(Schema_String),
    parents: Schema_optionalKey(Schema_Array(Schema_String)),
    message: Schema_optionalKey(Schema_String),
    author: Schema_optionalKey(UserInfo),
    committer: Schema_optionalKey(UserInfo),
    additionalData: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Commit" }),
);

export type Commit = typeof Commit.Type;

export const BatchGetRepositoriesError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryId: Schema_optionalKey(Schema_String),
    repositoryName: Schema_optionalKey(RepositoryName),
    errorCode: Schema_optionalKey(BatchGetRepositoriesErrorCodeEnum),
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BatchGetRepositoriesError" }),
);

export type BatchGetRepositoriesError = typeof BatchGetRepositoriesError.Type;

export const PutFileEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
    fileMode: Schema_optionalKey(FileModeTypeEnum),
    fileContent: Schema_optionalKey(FileContent),
    sourceFile: Schema_optionalKey(SourceFileSpecifier),
  }).annotate({ identifier: "PutFileEntry" }),
);

export type PutFileEntry = typeof PutFileEntry.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const Comment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_optionalKey(Schema_String),
    content: Schema_optionalKey(Schema_String),
    inReplyTo: Schema_optionalKey(Schema_String),
    creationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    authorArn: Schema_optionalKey(Schema_String),
    deleted: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    clientRequestToken: Schema_optionalKey(Schema_String),
    callerReactions: Schema_optionalKey(Schema_Array(Schema_String)),
    reactionCounts: Schema_optionalKey(ReactionCountsMap),
  }).annotate({ identifier: "Comment" }),
);

export type Comment = typeof Comment.Type;

export const MergeHunk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isConflict: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    source: Schema_optionalKey(MergeHunkDetail),
    destination: Schema_optionalKey(MergeHunkDetail),
    base: Schema_optionalKey(MergeHunkDetail),
  }).annotate({ identifier: "MergeHunk" }),
);

export type MergeHunk = typeof MergeHunk.Type;

export const ReactionForComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reaction: Schema_optionalKey(ReactionValueFormats),
    reactionUsers: Schema_optionalKey(Schema_Array(Schema_String)),
    reactionsFromDeletedUsersCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ReactionForComment" }),
);

export type ReactionForComment = typeof ReactionForComment.Type;

export const Difference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beforeBlob: Schema_optionalKey(BlobMetadata),
    afterBlob: Schema_optionalKey(BlobMetadata),
    changeType: Schema_optionalKey(ChangeTypeEnum),
  }).annotate({ identifier: "Difference" }),
);

export type Difference = typeof Difference.Type;

export const MergeOperations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(ChangeTypeEnum),
    destination: Schema_optionalKey(ChangeTypeEnum),
  }).annotate({ identifier: "MergeOperations" }),
);

export type MergeOperations = typeof MergeOperations.Type;

export const RepositoryTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    destinationArn: Schema_String,
    customData: Schema_optionalKey(Schema_String),
    branches: Schema_optionalKey(Schema_Array(BranchName)),
    events: Schema_Array(RepositoryTriggerEventEnum),
  }).annotate({ identifier: "RepositoryTrigger" }),
);

export type RepositoryTrigger = typeof RepositoryTrigger.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_optionalKey(Schema_String),
    filePosition: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    relativeFileVersion: Schema_optionalKey(RelativeFileVersionEnum),
  }).annotate({ identifier: "Location" }),
);

export type Location = typeof Location.Type;

export const ReplaceContentEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
    replacementType: ReplacementTypeEnum,
    content: Schema_optionalKey(FileContent),
    fileMode: Schema_optionalKey(FileModeTypeEnum),
  }).annotate({ identifier: "ReplaceContentEntry" }),
);

export type ReplaceContentEntry = typeof ReplaceContentEntry.Type;

export const ObjectTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(ObjectTypeEnum),
    destination: Schema_optionalKey(ObjectTypeEnum),
    base: Schema_optionalKey(ObjectTypeEnum),
  }).annotate({ identifier: "ObjectTypes" }),
);

export type ObjectTypes = typeof ObjectTypes.Type;

export const DiffChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(DiffChangeType),
    beforeLineNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    afterLineNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    content: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DiffChange" }),
);

export type DiffChange = typeof DiffChange.Type;

export const ApprovalRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approvalRuleId: Schema_optionalKey(Schema_String),
    approvalRuleName: Schema_optionalKey(ApprovalRuleName),
    approvalRuleContent: Schema_optionalKey(ApprovalRuleContent),
    ruleContentSha256: Schema_optionalKey(Schema_String),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    creationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModifiedUser: Schema_optionalKey(Schema_String),
    originApprovalRuleTemplate: Schema_optionalKey(OriginApprovalRuleTemplate),
  }).annotate({ identifier: "ApprovalRule" }),
);

export type ApprovalRule = typeof ApprovalRule.Type;

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      associatedRepositoryNames: Schema_Array(RepositoryName),
      errors: Schema_Array(
        BatchAssociateApprovalRuleTemplateWithRepositoriesError,
      ),
    }),
  );

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutput.Type;

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      disassociatedRepositoryNames: Schema_Array(RepositoryName),
      errors: Schema_Array(
        BatchDisassociateApprovalRuleTemplateFromRepositoriesError,
      ),
    }),
  );

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput.Type;

export const CreatePullRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Title,
    description: Schema_optionalKey(Description),
    targets: Schema_Array(Target),
    clientRequestToken: Schema_optionalKey(Schema_String),
  }),
);

export type CreatePullRequestInput = typeof CreatePullRequestInput.Type;

export const ListRepositoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositories: Schema_optionalKey(Schema_Array(RepositoryNameIdPair)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListRepositoriesOutput = typeof ListRepositoriesOutput.Type;

export const PullRequestTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(RepositoryName),
    sourceReference: Schema_optionalKey(Schema_String),
    destinationReference: Schema_optionalKey(Schema_String),
    destinationCommit: Schema_optionalKey(Schema_String),
    sourceCommit: Schema_optionalKey(Schema_String),
    mergeBase: Schema_optionalKey(Schema_String),
    mergeMetadata: Schema_optionalKey(MergeMetadata),
  }).annotate({ identifier: "PullRequestTarget" }),
);

export type PullRequestTarget = typeof PullRequestTarget.Type;

export const PullRequestMergedStateChangedEventMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      destinationReference: Schema_optionalKey(Schema_String),
      mergeMetadata: Schema_optionalKey(MergeMetadata),
    }).annotate({ identifier: "PullRequestMergedStateChangedEventMetadata" }),
  );

export type PullRequestMergedStateChangedEventMetadata =
  typeof PullRequestMergedStateChangedEventMetadata.Type;

export const CreateApprovalRuleTemplateOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRuleTemplate: ApprovalRuleTemplate,
    }),
  );

export type CreateApprovalRuleTemplateOutput =
  typeof CreateApprovalRuleTemplateOutput.Type;

export const GetApprovalRuleTemplateOutput = CreateApprovalRuleTemplateOutput;

export type GetApprovalRuleTemplateOutput =
  typeof GetApprovalRuleTemplateOutput.Type;

export const UpdateApprovalRuleTemplateContentOutput =
  CreateApprovalRuleTemplateOutput;

export type UpdateApprovalRuleTemplateContentOutput =
  typeof UpdateApprovalRuleTemplateContentOutput.Type;

export const UpdateApprovalRuleTemplateDescriptionOutput =
  CreateApprovalRuleTemplateOutput;

export type UpdateApprovalRuleTemplateDescriptionOutput =
  typeof UpdateApprovalRuleTemplateDescriptionOutput.Type;

export const UpdateApprovalRuleTemplateNameOutput =
  CreateApprovalRuleTemplateOutput;

export type UpdateApprovalRuleTemplateNameOutput =
  typeof UpdateApprovalRuleTemplateNameOutput.Type;

export const DeleteBranchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deletedBranch: Schema_optionalKey(BranchInfo),
  }),
);

export type DeleteBranchOutput = typeof DeleteBranchOutput.Type;

export const GetBranchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branch: Schema_optionalKey(BranchInfo),
  }),
);

export type GetBranchOutput = typeof GetBranchOutput.Type;

export const EvaluatePullRequestApprovalRulesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evaluation: Evaluation,
    }),
  );

export type EvaluatePullRequestApprovalRulesOutput =
  typeof EvaluatePullRequestApprovalRulesOutput.Type;

export const CreateRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryMetadata: Schema_optionalKey(RepositoryMetadata),
  }),
);

export type CreateRepositoryOutput = typeof CreateRepositoryOutput.Type;

export const GetRepositoryOutput = CreateRepositoryOutput;

export type GetRepositoryOutput = typeof GetRepositoryOutput.Type;

export const CreateCommitOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_optionalKey(Schema_String),
    treeId: Schema_optionalKey(Schema_String),
    filesAdded: Schema_optionalKey(Schema_Array(FileMetadata)),
    filesUpdated: Schema_optionalKey(Schema_Array(FileMetadata)),
    filesDeleted: Schema_optionalKey(Schema_Array(FileMetadata)),
  }),
);

export type CreateCommitOutput = typeof CreateCommitOutput.Type;

export const GetFolderOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitId: Schema_String,
    folderPath: Schema_String,
    treeId: Schema_optionalKey(Schema_String),
    subFolders: Schema_optionalKey(Schema_Array(Folder)),
    files: Schema_optionalKey(Schema_Array(File)),
    symbolicLinks: Schema_optionalKey(Schema_Array(SymbolicLink)),
    subModules: Schema_optionalKey(Schema_Array(SubModule)),
  }),
);

export type GetFolderOutput = typeof GetFolderOutput.Type;

export const GetPullRequestApprovalStatesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvals: Schema_optionalKey(Schema_Array(Approval)),
    }),
  );

export type GetPullRequestApprovalStatesOutput =
  typeof GetPullRequestApprovalStatesOutput.Type;

export const BatchGetCommitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commits: Schema_optionalKey(Schema_Array(Commit)),
    errors: Schema_optionalKey(Schema_Array(BatchGetCommitsError)),
  }),
);

export type BatchGetCommitsOutput = typeof BatchGetCommitsOutput.Type;

export const GetCommitOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commit: Commit,
  }),
);

export type GetCommitOutput = typeof GetCommitOutput.Type;

export const FileVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commit: Schema_optionalKey(Commit),
    blobId: Schema_optionalKey(Schema_String),
    path: Schema_optionalKey(Schema_String),
    revisionChildren: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "FileVersion" }),
);

export type FileVersion = typeof FileVersion.Type;

export const BatchGetRepositoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositories: Schema_optionalKey(Schema_Array(RepositoryMetadata)),
    repositoriesNotFound: Schema_optionalKey(Schema_Array(RepositoryName)),
    errors: Schema_optionalKey(Schema_Array(BatchGetRepositoriesError)),
  }),
);

export type BatchGetRepositoriesOutput = typeof BatchGetRepositoriesOutput.Type;

export const CreateCommitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    branchName: BranchName,
    parentCommitId: Schema_optionalKey(Schema_String),
    authorName: Schema_optionalKey(Schema_String),
    email: Schema_optionalKey(Schema_String),
    commitMessage: Schema_optionalKey(Schema_String),
    keepEmptyFolders: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    putFiles: Schema_optionalKey(Schema_Array(PutFileEntry)),
    deleteFiles: Schema_optionalKey(Schema_Array(DeleteFileEntry)),
    setFileModes: Schema_optionalKey(Schema_Array(SetFileModeEntry)),
  }),
);

export type CreateCommitInput = typeof CreateCommitInput.Type;

export const CreateRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    repositoryDescription: Schema_optionalKey(RepositoryDescription),
    tags: Schema_optionalKey(TagsMap),
    kmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type CreateRepositoryInput = typeof CreateRepositoryInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(TagsMap),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagsMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteCommentContentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comment: Schema_optionalKey(Comment),
  }),
);

export type DeleteCommentContentOutput = typeof DeleteCommentContentOutput.Type;

export const GetCommentOutput = DeleteCommentContentOutput;

export type GetCommentOutput = typeof GetCommentOutput.Type;

export const PostCommentReplyOutput = DeleteCommentContentOutput;

export type PostCommentReplyOutput = typeof PostCommentReplyOutput.Type;

export const UpdateCommentOutput = DeleteCommentContentOutput;

export type UpdateCommentOutput = typeof UpdateCommentOutput.Type;

export const GetCommentReactionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reactionsForComment: Schema_Array(ReactionForComment),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetCommentReactionsOutput = typeof GetCommentReactionsOutput.Type;

export const GetDifferencesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    differences: Schema_optionalKey(Schema_Array(Difference)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDifferencesOutput = typeof GetDifferencesOutput.Type;

export const GetRepositoryTriggersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configurationId: Schema_optionalKey(Schema_String),
      triggers: Schema_optionalKey(Schema_Array(RepositoryTrigger)),
    }),
);

export type GetRepositoryTriggersOutput =
  typeof GetRepositoryTriggersOutput.Type;

export const PutRepositoryTriggersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    triggers: Schema_Array(RepositoryTrigger),
  }),
);

export type PutRepositoryTriggersInput = typeof PutRepositoryTriggersInput.Type;

export const TestRepositoryTriggersInput = PutRepositoryTriggersInput;

export type TestRepositoryTriggersInput =
  typeof TestRepositoryTriggersInput.Type;

export const PostCommentForComparedCommitInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_String,
      location: Schema_optionalKey(Location),
      content: Schema_String,
      clientRequestToken: Schema_optionalKey(Schema_String),
    }),
  );

export type PostCommentForComparedCommitInput =
  typeof PostCommentForComparedCommitInput.Type;

export const PostCommentForComparedCommitOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_optionalKey(Schema_String),
      beforeBlobId: Schema_optionalKey(Schema_String),
      afterBlobId: Schema_optionalKey(Schema_String),
      location: Schema_optionalKey(Location),
      comment: Schema_optionalKey(Comment),
    }),
  );

export type PostCommentForComparedCommitOutput =
  typeof PostCommentForComparedCommitOutput.Type;

export const PostCommentForPullRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      repositoryName: RepositoryName,
      beforeCommitId: Schema_String,
      afterCommitId: Schema_String,
      location: Schema_optionalKey(Location),
      content: Schema_String,
      clientRequestToken: Schema_optionalKey(Schema_String),
    }),
);

export type PostCommentForPullRequestInput =
  typeof PostCommentForPullRequestInput.Type;

export const PostCommentForPullRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: Schema_optionalKey(RepositoryName),
      pullRequestId: Schema_optionalKey(Schema_String),
      beforeCommitId: Schema_optionalKey(Schema_String),
      afterCommitId: Schema_optionalKey(Schema_String),
      beforeBlobId: Schema_optionalKey(Schema_String),
      afterBlobId: Schema_optionalKey(Schema_String),
      location: Schema_optionalKey(Location),
      comment: Schema_optionalKey(Comment),
    }),
);

export type PostCommentForPullRequestOutput =
  typeof PostCommentForPullRequestOutput.Type;

export const CommentsForComparedCommit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(RepositoryName),
    beforeCommitId: Schema_optionalKey(Schema_String),
    afterCommitId: Schema_optionalKey(Schema_String),
    beforeBlobId: Schema_optionalKey(Schema_String),
    afterBlobId: Schema_optionalKey(Schema_String),
    location: Schema_optionalKey(Location),
    comments: Schema_optionalKey(Schema_Array(Comment)),
  }).annotate({ identifier: "CommentsForComparedCommit" }),
);

export type CommentsForComparedCommit = typeof CommentsForComparedCommit.Type;

export const CommentsForPullRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequestId: Schema_optionalKey(Schema_String),
    repositoryName: Schema_optionalKey(RepositoryName),
    beforeCommitId: Schema_optionalKey(Schema_String),
    afterCommitId: Schema_optionalKey(Schema_String),
    beforeBlobId: Schema_optionalKey(Schema_String),
    afterBlobId: Schema_optionalKey(Schema_String),
    location: Schema_optionalKey(Location),
    comments: Schema_optionalKey(Schema_Array(Comment)),
  }).annotate({ identifier: "CommentsForPullRequest" }),
);

export type CommentsForPullRequest = typeof CommentsForPullRequest.Type;

export const ConflictResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    replaceContents: Schema_optionalKey(Schema_Array(ReplaceContentEntry)),
    deleteFiles: Schema_optionalKey(Schema_Array(DeleteFileEntry)),
    setFileModes: Schema_optionalKey(Schema_Array(SetFileModeEntry)),
  }).annotate({ identifier: "ConflictResolution" }),
);

export type ConflictResolution = typeof ConflictResolution.Type;

export const ConflictMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_optionalKey(Schema_String),
    fileSizes: Schema_optionalKey(FileSizes),
    fileModes: Schema_optionalKey(FileModes),
    objectTypes: Schema_optionalKey(ObjectTypes),
    numberOfConflicts: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    isBinaryFile: Schema_optionalKey(IsBinaryFile),
    contentConflict: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    fileModeConflict: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    objectTypeConflict: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    mergeOperations: Schema_optionalKey(MergeOperations),
  }).annotate({ identifier: "ConflictMetadata" }),
);

export type ConflictMetadata = typeof ConflictMetadata.Type;

export const DiffHunk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beforeStartLine: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    beforeLineCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    afterStartLine: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    afterLineCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    changes: Schema_optionalKey(
      Schema_Array(DiffChange).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(25000),
      ),
    ),
  }).annotate({ identifier: "DiffHunk" }),
);

export type DiffHunk = typeof DiffHunk.Type;

export const CreatePullRequestApprovalRuleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approvalRule: ApprovalRule,
    }),
  );

export type CreatePullRequestApprovalRuleOutput =
  typeof CreatePullRequestApprovalRuleOutput.Type;

export const UpdatePullRequestApprovalRuleContentOutput =
  CreatePullRequestApprovalRuleOutput;

export type UpdatePullRequestApprovalRuleContentOutput =
  typeof UpdatePullRequestApprovalRuleContentOutput.Type;

export const PullRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequestId: Schema_optionalKey(Schema_String),
    title: Schema_optionalKey(Title),
    description: Schema_optionalKey(Description),
    lastActivityDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    creationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pullRequestStatus: Schema_optionalKey(PullRequestStatusEnum),
    authorArn: Schema_optionalKey(Schema_String),
    pullRequestTargets: Schema_optionalKey(Schema_Array(PullRequestTarget)),
    clientRequestToken: Schema_optionalKey(Schema_String),
    revisionId: Schema_optionalKey(Schema_String),
    approvalRules: Schema_optionalKey(Schema_Array(ApprovalRule)),
  }).annotate({ identifier: "PullRequest" }),
);

export type PullRequest = typeof PullRequest.Type;

export const PullRequestEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequestId: Schema_optionalKey(Schema_String),
    eventDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    pullRequestEventType: Schema_optionalKey(PullRequestEventType),
    actorArn: Schema_optionalKey(Schema_String),
    pullRequestCreatedEventMetadata: Schema_optionalKey(
      PullRequestCreatedEventMetadata,
    ),
    pullRequestStatusChangedEventMetadata: Schema_optionalKey(
      PullRequestStatusChangedEventMetadata,
    ),
    pullRequestSourceReferenceUpdatedEventMetadata: Schema_optionalKey(
      PullRequestSourceReferenceUpdatedEventMetadata,
    ),
    pullRequestMergedStateChangedEventMetadata: Schema_optionalKey(
      PullRequestMergedStateChangedEventMetadata,
    ),
    approvalRuleEventMetadata: Schema_optionalKey(ApprovalRuleEventMetadata),
    approvalStateChangedEventMetadata: Schema_optionalKey(
      ApprovalStateChangedEventMetadata,
    ),
    approvalRuleOverriddenEventMetadata: Schema_optionalKey(
      ApprovalRuleOverriddenEventMetadata,
    ),
  }).annotate({ identifier: "PullRequestEvent" }),
);

export type PullRequestEvent = typeof PullRequestEvent.Type;

export const ListFileCommitHistoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      revisionDag: Schema_Array(FileVersion),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListFileCommitHistoryResponse =
  typeof ListFileCommitHistoryResponse.Type;

export const GetCommentsForComparedCommitOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      commentsForComparedCommitData: Schema_optionalKey(
        Schema_Array(CommentsForComparedCommit),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type GetCommentsForComparedCommitOutput =
  typeof GetCommentsForComparedCommitOutput.Type;

export const GetCommentsForPullRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      commentsForPullRequestData: Schema_optionalKey(
        Schema_Array(CommentsForPullRequest),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetCommentsForPullRequestOutput =
  typeof GetCommentsForPullRequestOutput.Type;

export const CreateUnreferencedMergeCommitInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      sourceCommitSpecifier: Schema_String,
      destinationCommitSpecifier: Schema_String,
      mergeOption: MergeOptionTypeEnum,
      conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
      conflictResolutionStrategy: Schema_optionalKey(
        ConflictResolutionStrategyTypeEnum,
      ),
      authorName: Schema_optionalKey(Schema_String),
      email: Schema_optionalKey(Schema_String),
      commitMessage: Schema_optionalKey(Schema_String),
      keepEmptyFolders: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      conflictResolution: Schema_optionalKey(ConflictResolution),
    }),
  );

export type CreateUnreferencedMergeCommitInput =
  typeof CreateUnreferencedMergeCommitInput.Type;

export const MergeBranchesBySquashInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    sourceCommitSpecifier: Schema_String,
    destinationCommitSpecifier: Schema_String,
    targetBranch: Schema_optionalKey(BranchName),
    conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
    conflictResolutionStrategy: Schema_optionalKey(
      ConflictResolutionStrategyTypeEnum,
    ),
    authorName: Schema_optionalKey(Schema_String),
    email: Schema_optionalKey(Schema_String),
    commitMessage: Schema_optionalKey(Schema_String),
    keepEmptyFolders: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    conflictResolution: Schema_optionalKey(ConflictResolution),
  }),
);

export type MergeBranchesBySquashInput = typeof MergeBranchesBySquashInput.Type;

export const MergeBranchesByThreeWayInput = MergeBranchesBySquashInput;

export type MergeBranchesByThreeWayInput =
  typeof MergeBranchesByThreeWayInput.Type;

export const MergePullRequestBySquashInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestId: Schema_String,
      repositoryName: RepositoryName,
      sourceCommitId: Schema_optionalKey(Schema_String),
      conflictDetailLevel: Schema_optionalKey(ConflictDetailLevelTypeEnum),
      conflictResolutionStrategy: Schema_optionalKey(
        ConflictResolutionStrategyTypeEnum,
      ),
      commitMessage: Schema_optionalKey(Schema_String),
      authorName: Schema_optionalKey(Schema_String),
      email: Schema_optionalKey(Schema_String),
      keepEmptyFolders: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      conflictResolution: Schema_optionalKey(ConflictResolution),
    }),
);

export type MergePullRequestBySquashInput =
  typeof MergePullRequestBySquashInput.Type;

export const MergePullRequestByThreeWayInput = MergePullRequestBySquashInput;

export type MergePullRequestByThreeWayInput =
  typeof MergePullRequestByThreeWayInput.Type;

export const DescribeMergeConflictsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      conflictMetadata: ConflictMetadata,
      mergeHunks: Schema_Array(MergeHunk),
      nextToken: Schema_optionalKey(Schema_String),
      destinationCommitId: Schema_String,
      sourceCommitId: Schema_String,
      baseCommitId: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeMergeConflictsOutput =
  typeof DescribeMergeConflictsOutput.Type;

export const GetMergeConflictsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mergeable: Schema_Boolean.annotate({ default: false }),
    destinationCommitId: Schema_String,
    sourceCommitId: Schema_String,
    baseCommitId: Schema_optionalKey(Schema_String),
    conflictMetadataList: Schema_Array(ConflictMetadata),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetMergeConflictsOutput = typeof GetMergeConflictsOutput.Type;

export const Conflict = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conflictMetadata: Schema_optionalKey(ConflictMetadata),
    mergeHunks: Schema_optionalKey(Schema_Array(MergeHunk)),
  }).annotate({ identifier: "Conflict" }),
);

export type Conflict = typeof Conflict.Type;

export const GetBlobDifferencesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hunks: Schema_Array(DiffHunk).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(1000),
    ),
    isBinary: Schema_Boolean,
    beforeBlobSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    afterBlobSize: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBlobDifferencesOutput = typeof GetBlobDifferencesOutput.Type;

export const CreatePullRequestOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pullRequest: PullRequest,
  }),
);

export type CreatePullRequestOutput = typeof CreatePullRequestOutput.Type;

export const GetPullRequestOutput = CreatePullRequestOutput;

export type GetPullRequestOutput = typeof GetPullRequestOutput.Type;

export const MergePullRequestByFastForwardOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pullRequest: Schema_optionalKey(PullRequest),
    }),
  );

export type MergePullRequestByFastForwardOutput =
  typeof MergePullRequestByFastForwardOutput.Type;

export const MergePullRequestBySquashOutput =
  MergePullRequestByFastForwardOutput;

export type MergePullRequestBySquashOutput =
  typeof MergePullRequestBySquashOutput.Type;

export const MergePullRequestByThreeWayOutput =
  MergePullRequestByFastForwardOutput;

export type MergePullRequestByThreeWayOutput =
  typeof MergePullRequestByThreeWayOutput.Type;

export const UpdatePullRequestDescriptionOutput = CreatePullRequestOutput;

export type UpdatePullRequestDescriptionOutput =
  typeof UpdatePullRequestDescriptionOutput.Type;

export const UpdatePullRequestStatusOutput = CreatePullRequestOutput;

export type UpdatePullRequestStatusOutput =
  typeof UpdatePullRequestStatusOutput.Type;

export const UpdatePullRequestTitleOutput = CreatePullRequestOutput;

export type UpdatePullRequestTitleOutput =
  typeof UpdatePullRequestTitleOutput.Type;

export const DescribePullRequestEventsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pullRequestEvents: Schema_Array(PullRequestEvent),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribePullRequestEventsOutput =
  typeof DescribePullRequestEventsOutput.Type;

export const BatchDescribeMergeConflictsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      conflicts: Schema_Array(Conflict),
      nextToken: Schema_optionalKey(Schema_String),
      errors: Schema_optionalKey(
        Schema_Array(BatchDescribeMergeConflictsError),
      ),
      destinationCommitId: Schema_String,
      sourceCommitId: Schema_String,
      baseCommitId: Schema_optionalKey(Schema_String),
    }),
  );

export type BatchDescribeMergeConflictsOutput =
  typeof BatchDescribeMergeConflictsOutput.Type;
