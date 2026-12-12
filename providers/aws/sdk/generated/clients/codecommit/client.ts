import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ActorDoesNotExistException as Schemas_ActorDoesNotExistException,
  ApprovalRuleContentRequiredException as Schemas_ApprovalRuleContentRequiredException,
  ApprovalRuleDoesNotExistException as Schemas_ApprovalRuleDoesNotExistException,
  ApprovalRuleNameAlreadyExistsException as Schemas_ApprovalRuleNameAlreadyExistsException,
  ApprovalRuleNameRequiredException as Schemas_ApprovalRuleNameRequiredException,
  ApprovalRuleTemplateContentRequiredException as Schemas_ApprovalRuleTemplateContentRequiredException,
  ApprovalRuleTemplateDoesNotExistException as Schemas_ApprovalRuleTemplateDoesNotExistException,
  ApprovalRuleTemplateInUseException as Schemas_ApprovalRuleTemplateInUseException,
  ApprovalRuleTemplateNameAlreadyExistsException as Schemas_ApprovalRuleTemplateNameAlreadyExistsException,
  ApprovalRuleTemplateNameRequiredException as Schemas_ApprovalRuleTemplateNameRequiredException,
  ApprovalStateRequiredException as Schemas_ApprovalStateRequiredException,
  AssociateApprovalRuleTemplateWithRepositoryInput as Schemas_AssociateApprovalRuleTemplateWithRepositoryInput,
  AuthorDoesNotExistException as Schemas_AuthorDoesNotExistException,
  BatchAssociateApprovalRuleTemplateWithRepositoriesInput as Schemas_BatchAssociateApprovalRuleTemplateWithRepositoriesInput,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutput as Schemas_BatchAssociateApprovalRuleTemplateWithRepositoriesOutput,
  BatchDescribeMergeConflictsInput as Schemas_BatchDescribeMergeConflictsInput,
  BatchDescribeMergeConflictsOutput as Schemas_BatchDescribeMergeConflictsOutput,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInput as Schemas_BatchDisassociateApprovalRuleTemplateFromRepositoriesInput,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput as Schemas_BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput,
  BatchGetCommitsInput as Schemas_BatchGetCommitsInput,
  BatchGetCommitsOutput as Schemas_BatchGetCommitsOutput,
  BatchGetRepositoriesInput as Schemas_BatchGetRepositoriesInput,
  BatchGetRepositoriesOutput as Schemas_BatchGetRepositoriesOutput,
  BeforeCommitIdAndAfterCommitIdAreSameException as Schemas_BeforeCommitIdAndAfterCommitIdAreSameException,
  BlobIdDoesNotExistException as Schemas_BlobIdDoesNotExistException,
  BlobIdRequiredException as Schemas_BlobIdRequiredException,
  BranchDoesNotExistException as Schemas_BranchDoesNotExistException,
  BranchNameExistsException as Schemas_BranchNameExistsException,
  BranchNameIsTagNameException as Schemas_BranchNameIsTagNameException,
  BranchNameRequiredException as Schemas_BranchNameRequiredException,
  CannotDeleteApprovalRuleFromTemplateException as Schemas_CannotDeleteApprovalRuleFromTemplateException,
  CannotModifyApprovalRuleFromTemplateException as Schemas_CannotModifyApprovalRuleFromTemplateException,
  ClientRequestTokenRequiredException as Schemas_ClientRequestTokenRequiredException,
  CommentContentRequiredException as Schemas_CommentContentRequiredException,
  CommentContentSizeLimitExceededException as Schemas_CommentContentSizeLimitExceededException,
  CommentDeletedException as Schemas_CommentDeletedException,
  CommentDoesNotExistException as Schemas_CommentDoesNotExistException,
  CommentIdRequiredException as Schemas_CommentIdRequiredException,
  CommentNotCreatedByCallerException as Schemas_CommentNotCreatedByCallerException,
  CommitDoesNotExistException as Schemas_CommitDoesNotExistException,
  CommitIdDoesNotExistException as Schemas_CommitIdDoesNotExistException,
  CommitIdRequiredException as Schemas_CommitIdRequiredException,
  CommitIdsLimitExceededException as Schemas_CommitIdsLimitExceededException,
  CommitIdsListRequiredException as Schemas_CommitIdsListRequiredException,
  CommitMessageLengthExceededException as Schemas_CommitMessageLengthExceededException,
  CommitRequiredException as Schemas_CommitRequiredException,
  ConcurrentReferenceUpdateException as Schemas_ConcurrentReferenceUpdateException,
  CreateApprovalRuleTemplateInput as Schemas_CreateApprovalRuleTemplateInput,
  CreateApprovalRuleTemplateOutput as Schemas_CreateApprovalRuleTemplateOutput,
  CreateBranchInput as Schemas_CreateBranchInput,
  CreateCommitInput as Schemas_CreateCommitInput,
  CreateCommitOutput as Schemas_CreateCommitOutput,
  CreatePullRequestApprovalRuleInput as Schemas_CreatePullRequestApprovalRuleInput,
  CreatePullRequestApprovalRuleOutput as Schemas_CreatePullRequestApprovalRuleOutput,
  CreatePullRequestInput as Schemas_CreatePullRequestInput,
  CreatePullRequestOutput as Schemas_CreatePullRequestOutput,
  CreateRepositoryInput as Schemas_CreateRepositoryInput,
  CreateRepositoryOutput as Schemas_CreateRepositoryOutput,
  CreateUnreferencedMergeCommitInput as Schemas_CreateUnreferencedMergeCommitInput,
  CreateUnreferencedMergeCommitOutput as Schemas_CreateUnreferencedMergeCommitOutput,
  DefaultBranchCannotBeDeletedException as Schemas_DefaultBranchCannotBeDeletedException,
  DeleteApprovalRuleTemplateInput as Schemas_DeleteApprovalRuleTemplateInput,
  DeleteApprovalRuleTemplateOutput as Schemas_DeleteApprovalRuleTemplateOutput,
  DeleteBranchInput as Schemas_DeleteBranchInput,
  DeleteBranchOutput as Schemas_DeleteBranchOutput,
  DeleteCommentContentInput as Schemas_DeleteCommentContentInput,
  DeleteCommentContentOutput as Schemas_DeleteCommentContentOutput,
  DeleteFileInput as Schemas_DeleteFileInput,
  DeleteFileOutput as Schemas_DeleteFileOutput,
  DeletePullRequestApprovalRuleInput as Schemas_DeletePullRequestApprovalRuleInput,
  DeletePullRequestApprovalRuleOutput as Schemas_DeletePullRequestApprovalRuleOutput,
  DeleteRepositoryInput as Schemas_DeleteRepositoryInput,
  DeleteRepositoryOutput as Schemas_DeleteRepositoryOutput,
  DescribeMergeConflictsInput as Schemas_DescribeMergeConflictsInput,
  DescribeMergeConflictsOutput as Schemas_DescribeMergeConflictsOutput,
  DescribePullRequestEventsInput as Schemas_DescribePullRequestEventsInput,
  DescribePullRequestEventsOutput as Schemas_DescribePullRequestEventsOutput,
  DirectoryNameConflictsWithFileNameException as Schemas_DirectoryNameConflictsWithFileNameException,
  DisassociateApprovalRuleTemplateFromRepositoryInput as Schemas_DisassociateApprovalRuleTemplateFromRepositoryInput,
  EncryptionIntegrityChecksFailedException as Schemas_EncryptionIntegrityChecksFailedException,
  EncryptionKeyAccessDeniedException as Schemas_EncryptionKeyAccessDeniedException,
  EncryptionKeyDisabledException as Schemas_EncryptionKeyDisabledException,
  EncryptionKeyInvalidIdException as Schemas_EncryptionKeyInvalidIdException,
  EncryptionKeyInvalidUsageException as Schemas_EncryptionKeyInvalidUsageException,
  EncryptionKeyNotFoundException as Schemas_EncryptionKeyNotFoundException,
  EncryptionKeyRequiredException as Schemas_EncryptionKeyRequiredException,
  EncryptionKeyUnavailableException as Schemas_EncryptionKeyUnavailableException,
  EvaluatePullRequestApprovalRulesInput as Schemas_EvaluatePullRequestApprovalRulesInput,
  EvaluatePullRequestApprovalRulesOutput as Schemas_EvaluatePullRequestApprovalRulesOutput,
  FileContentAndSourceFileSpecifiedException as Schemas_FileContentAndSourceFileSpecifiedException,
  FileContentRequiredException as Schemas_FileContentRequiredException,
  FileContentSizeLimitExceededException as Schemas_FileContentSizeLimitExceededException,
  FileDoesNotExistException as Schemas_FileDoesNotExistException,
  FileEntryRequiredException as Schemas_FileEntryRequiredException,
  FileModeRequiredException as Schemas_FileModeRequiredException,
  FileNameConflictsWithDirectoryNameException as Schemas_FileNameConflictsWithDirectoryNameException,
  FilePathConflictsWithSubmodulePathException as Schemas_FilePathConflictsWithSubmodulePathException,
  FileTooLargeException as Schemas_FileTooLargeException,
  FolderContentSizeLimitExceededException as Schemas_FolderContentSizeLimitExceededException,
  FolderDoesNotExistException as Schemas_FolderDoesNotExistException,
  GetApprovalRuleTemplateInput as Schemas_GetApprovalRuleTemplateInput,
  GetApprovalRuleTemplateOutput as Schemas_GetApprovalRuleTemplateOutput,
  GetBlobDifferencesInput as Schemas_GetBlobDifferencesInput,
  GetBlobDifferencesOutput as Schemas_GetBlobDifferencesOutput,
  GetBlobInput as Schemas_GetBlobInput,
  GetBlobOutput as Schemas_GetBlobOutput,
  GetBranchInput as Schemas_GetBranchInput,
  GetBranchOutput as Schemas_GetBranchOutput,
  GetCommentInput as Schemas_GetCommentInput,
  GetCommentOutput as Schemas_GetCommentOutput,
  GetCommentReactionsInput as Schemas_GetCommentReactionsInput,
  GetCommentReactionsOutput as Schemas_GetCommentReactionsOutput,
  GetCommentsForComparedCommitInput as Schemas_GetCommentsForComparedCommitInput,
  GetCommentsForComparedCommitOutput as Schemas_GetCommentsForComparedCommitOutput,
  GetCommentsForPullRequestInput as Schemas_GetCommentsForPullRequestInput,
  GetCommentsForPullRequestOutput as Schemas_GetCommentsForPullRequestOutput,
  GetCommitInput as Schemas_GetCommitInput,
  GetCommitOutput as Schemas_GetCommitOutput,
  GetDifferencesInput as Schemas_GetDifferencesInput,
  GetDifferencesOutput as Schemas_GetDifferencesOutput,
  GetFileInput as Schemas_GetFileInput,
  GetFileOutput as Schemas_GetFileOutput,
  GetFolderInput as Schemas_GetFolderInput,
  GetFolderOutput as Schemas_GetFolderOutput,
  GetMergeCommitInput as Schemas_GetMergeCommitInput,
  GetMergeCommitOutput as Schemas_GetMergeCommitOutput,
  GetMergeConflictsInput as Schemas_GetMergeConflictsInput,
  GetMergeConflictsOutput as Schemas_GetMergeConflictsOutput,
  GetMergeOptionsInput as Schemas_GetMergeOptionsInput,
  GetMergeOptionsOutput as Schemas_GetMergeOptionsOutput,
  GetPullRequestApprovalStatesInput as Schemas_GetPullRequestApprovalStatesInput,
  GetPullRequestApprovalStatesOutput as Schemas_GetPullRequestApprovalStatesOutput,
  GetPullRequestInput as Schemas_GetPullRequestInput,
  GetPullRequestOutput as Schemas_GetPullRequestOutput,
  GetPullRequestOverrideStateInput as Schemas_GetPullRequestOverrideStateInput,
  GetPullRequestOverrideStateOutput as Schemas_GetPullRequestOverrideStateOutput,
  GetRepositoryInput as Schemas_GetRepositoryInput,
  GetRepositoryOutput as Schemas_GetRepositoryOutput,
  GetRepositoryTriggersInput as Schemas_GetRepositoryTriggersInput,
  GetRepositoryTriggersOutput as Schemas_GetRepositoryTriggersOutput,
  IdempotencyParameterMismatchException as Schemas_IdempotencyParameterMismatchException,
  InvalidActorArnException as Schemas_InvalidActorArnException,
  InvalidApprovalRuleContentException as Schemas_InvalidApprovalRuleContentException,
  InvalidApprovalRuleNameException as Schemas_InvalidApprovalRuleNameException,
  InvalidApprovalRuleTemplateContentException as Schemas_InvalidApprovalRuleTemplateContentException,
  InvalidApprovalRuleTemplateDescriptionException as Schemas_InvalidApprovalRuleTemplateDescriptionException,
  InvalidApprovalRuleTemplateNameException as Schemas_InvalidApprovalRuleTemplateNameException,
  InvalidApprovalStateException as Schemas_InvalidApprovalStateException,
  InvalidAuthorArnException as Schemas_InvalidAuthorArnException,
  InvalidBlobIdException as Schemas_InvalidBlobIdException,
  InvalidBranchNameException as Schemas_InvalidBranchNameException,
  InvalidClientRequestTokenException as Schemas_InvalidClientRequestTokenException,
  InvalidCommentIdException as Schemas_InvalidCommentIdException,
  InvalidCommitException as Schemas_InvalidCommitException,
  InvalidCommitIdException as Schemas_InvalidCommitIdException,
  InvalidConflictDetailLevelException as Schemas_InvalidConflictDetailLevelException,
  InvalidConflictResolutionException as Schemas_InvalidConflictResolutionException,
  InvalidConflictResolutionStrategyException as Schemas_InvalidConflictResolutionStrategyException,
  InvalidContinuationTokenException as Schemas_InvalidContinuationTokenException,
  InvalidDeletionParameterException as Schemas_InvalidDeletionParameterException,
  InvalidDescriptionException as Schemas_InvalidDescriptionException,
  InvalidDestinationCommitSpecifierException as Schemas_InvalidDestinationCommitSpecifierException,
  InvalidEmailException as Schemas_InvalidEmailException,
  InvalidFileLocationException as Schemas_InvalidFileLocationException,
  InvalidFileModeException as Schemas_InvalidFileModeException,
  InvalidFilePositionException as Schemas_InvalidFilePositionException,
  InvalidMaxConflictFilesException as Schemas_InvalidMaxConflictFilesException,
  InvalidMaxMergeHunksException as Schemas_InvalidMaxMergeHunksException,
  InvalidMaxResultsException as Schemas_InvalidMaxResultsException,
  InvalidMergeOptionException as Schemas_InvalidMergeOptionException,
  InvalidOrderException as Schemas_InvalidOrderException,
  InvalidOverrideStatusException as Schemas_InvalidOverrideStatusException,
  InvalidParentCommitIdException as Schemas_InvalidParentCommitIdException,
  InvalidPathException as Schemas_InvalidPathException,
  InvalidPullRequestEventTypeException as Schemas_InvalidPullRequestEventTypeException,
  InvalidPullRequestIdException as Schemas_InvalidPullRequestIdException,
  InvalidPullRequestStatusException as Schemas_InvalidPullRequestStatusException,
  InvalidPullRequestStatusUpdateException as Schemas_InvalidPullRequestStatusUpdateException,
  InvalidReactionUserArnException as Schemas_InvalidReactionUserArnException,
  InvalidReactionValueException as Schemas_InvalidReactionValueException,
  InvalidReferenceNameException as Schemas_InvalidReferenceNameException,
  InvalidRelativeFileVersionEnumException as Schemas_InvalidRelativeFileVersionEnumException,
  InvalidReplacementContentException as Schemas_InvalidReplacementContentException,
  InvalidReplacementTypeException as Schemas_InvalidReplacementTypeException,
  InvalidRepositoryDescriptionException as Schemas_InvalidRepositoryDescriptionException,
  InvalidRepositoryNameException as Schemas_InvalidRepositoryNameException,
  InvalidRepositoryTriggerBranchNameException as Schemas_InvalidRepositoryTriggerBranchNameException,
  InvalidRepositoryTriggerCustomDataException as Schemas_InvalidRepositoryTriggerCustomDataException,
  InvalidRepositoryTriggerDestinationArnException as Schemas_InvalidRepositoryTriggerDestinationArnException,
  InvalidRepositoryTriggerEventsException as Schemas_InvalidRepositoryTriggerEventsException,
  InvalidRepositoryTriggerNameException as Schemas_InvalidRepositoryTriggerNameException,
  InvalidRepositoryTriggerRegionException as Schemas_InvalidRepositoryTriggerRegionException,
  InvalidResourceArnException as Schemas_InvalidResourceArnException,
  InvalidRevisionIdException as Schemas_InvalidRevisionIdException,
  InvalidRuleContentSha256Exception as Schemas_InvalidRuleContentSha256Exception,
  InvalidSortByException as Schemas_InvalidSortByException,
  InvalidSourceCommitSpecifierException as Schemas_InvalidSourceCommitSpecifierException,
  InvalidSystemTagUsageException as Schemas_InvalidSystemTagUsageException,
  InvalidTagKeysListException as Schemas_InvalidTagKeysListException,
  InvalidTagsMapException as Schemas_InvalidTagsMapException,
  InvalidTargetBranchException as Schemas_InvalidTargetBranchException,
  InvalidTargetException as Schemas_InvalidTargetException,
  InvalidTargetsException as Schemas_InvalidTargetsException,
  InvalidTitleException as Schemas_InvalidTitleException,
  ListApprovalRuleTemplatesInput as Schemas_ListApprovalRuleTemplatesInput,
  ListApprovalRuleTemplatesOutput as Schemas_ListApprovalRuleTemplatesOutput,
  ListAssociatedApprovalRuleTemplatesForRepositoryInput as Schemas_ListAssociatedApprovalRuleTemplatesForRepositoryInput,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutput as Schemas_ListAssociatedApprovalRuleTemplatesForRepositoryOutput,
  ListBranchesInput as Schemas_ListBranchesInput,
  ListBranchesOutput as Schemas_ListBranchesOutput,
  ListFileCommitHistoryRequest as Schemas_ListFileCommitHistoryRequest,
  ListFileCommitHistoryResponse as Schemas_ListFileCommitHistoryResponse,
  ListPullRequestsInput as Schemas_ListPullRequestsInput,
  ListPullRequestsOutput as Schemas_ListPullRequestsOutput,
  ListRepositoriesForApprovalRuleTemplateInput as Schemas_ListRepositoriesForApprovalRuleTemplateInput,
  ListRepositoriesForApprovalRuleTemplateOutput as Schemas_ListRepositoriesForApprovalRuleTemplateOutput,
  ListRepositoriesInput as Schemas_ListRepositoriesInput,
  ListRepositoriesOutput as Schemas_ListRepositoriesOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ManualMergeRequiredException as Schemas_ManualMergeRequiredException,
  MaximumBranchesExceededException as Schemas_MaximumBranchesExceededException,
  MaximumConflictResolutionEntriesExceededException as Schemas_MaximumConflictResolutionEntriesExceededException,
  MaximumFileContentToLoadExceededException as Schemas_MaximumFileContentToLoadExceededException,
  MaximumFileEntriesExceededException as Schemas_MaximumFileEntriesExceededException,
  MaximumItemsToCompareExceededException as Schemas_MaximumItemsToCompareExceededException,
  MaximumNumberOfApprovalsExceededException as Schemas_MaximumNumberOfApprovalsExceededException,
  MaximumOpenPullRequestsExceededException as Schemas_MaximumOpenPullRequestsExceededException,
  MaximumRepositoryNamesExceededException as Schemas_MaximumRepositoryNamesExceededException,
  MaximumRepositoryTriggersExceededException as Schemas_MaximumRepositoryTriggersExceededException,
  MaximumRuleTemplatesAssociatedWithRepositoryException as Schemas_MaximumRuleTemplatesAssociatedWithRepositoryException,
  MergeBranchesByFastForwardInput as Schemas_MergeBranchesByFastForwardInput,
  MergeBranchesByFastForwardOutput as Schemas_MergeBranchesByFastForwardOutput,
  MergeBranchesBySquashInput as Schemas_MergeBranchesBySquashInput,
  MergeBranchesBySquashOutput as Schemas_MergeBranchesBySquashOutput,
  MergeBranchesByThreeWayInput as Schemas_MergeBranchesByThreeWayInput,
  MergeBranchesByThreeWayOutput as Schemas_MergeBranchesByThreeWayOutput,
  MergeOptionRequiredException as Schemas_MergeOptionRequiredException,
  MergePullRequestByFastForwardInput as Schemas_MergePullRequestByFastForwardInput,
  MergePullRequestByFastForwardOutput as Schemas_MergePullRequestByFastForwardOutput,
  MergePullRequestBySquashInput as Schemas_MergePullRequestBySquashInput,
  MergePullRequestBySquashOutput as Schemas_MergePullRequestBySquashOutput,
  MergePullRequestByThreeWayInput as Schemas_MergePullRequestByThreeWayInput,
  MergePullRequestByThreeWayOutput as Schemas_MergePullRequestByThreeWayOutput,
  MultipleConflictResolutionEntriesException as Schemas_MultipleConflictResolutionEntriesException,
  MultipleRepositoriesInPullRequestException as Schemas_MultipleRepositoriesInPullRequestException,
  NameLengthExceededException as Schemas_NameLengthExceededException,
  NoChangeException as Schemas_NoChangeException,
  NumberOfRulesExceededException as Schemas_NumberOfRulesExceededException,
  NumberOfRuleTemplatesExceededException as Schemas_NumberOfRuleTemplatesExceededException,
  OperationNotAllowedException as Schemas_OperationNotAllowedException,
  OverrideAlreadySetException as Schemas_OverrideAlreadySetException,
  OverridePullRequestApprovalRulesInput as Schemas_OverridePullRequestApprovalRulesInput,
  OverrideStatusRequiredException as Schemas_OverrideStatusRequiredException,
  ParentCommitDoesNotExistException as Schemas_ParentCommitDoesNotExistException,
  ParentCommitIdOutdatedException as Schemas_ParentCommitIdOutdatedException,
  ParentCommitIdRequiredException as Schemas_ParentCommitIdRequiredException,
  PathDoesNotExistException as Schemas_PathDoesNotExistException,
  PathRequiredException as Schemas_PathRequiredException,
  PostCommentForComparedCommitInput as Schemas_PostCommentForComparedCommitInput,
  PostCommentForComparedCommitOutput as Schemas_PostCommentForComparedCommitOutput,
  PostCommentForPullRequestInput as Schemas_PostCommentForPullRequestInput,
  PostCommentForPullRequestOutput as Schemas_PostCommentForPullRequestOutput,
  PostCommentReplyInput as Schemas_PostCommentReplyInput,
  PostCommentReplyOutput as Schemas_PostCommentReplyOutput,
  PullRequestAlreadyClosedException as Schemas_PullRequestAlreadyClosedException,
  PullRequestApprovalRulesNotSatisfiedException as Schemas_PullRequestApprovalRulesNotSatisfiedException,
  PullRequestCannotBeApprovedByAuthorException as Schemas_PullRequestCannotBeApprovedByAuthorException,
  PullRequestDoesNotExistException as Schemas_PullRequestDoesNotExistException,
  PullRequestIdRequiredException as Schemas_PullRequestIdRequiredException,
  PullRequestStatusRequiredException as Schemas_PullRequestStatusRequiredException,
  PutCommentReactionInput as Schemas_PutCommentReactionInput,
  PutFileEntryConflictException as Schemas_PutFileEntryConflictException,
  PutFileInput as Schemas_PutFileInput,
  PutFileOutput as Schemas_PutFileOutput,
  PutRepositoryTriggersInput as Schemas_PutRepositoryTriggersInput,
  PutRepositoryTriggersOutput as Schemas_PutRepositoryTriggersOutput,
  ReactionLimitExceededException as Schemas_ReactionLimitExceededException,
  ReactionValueRequiredException as Schemas_ReactionValueRequiredException,
  ReferenceDoesNotExistException as Schemas_ReferenceDoesNotExistException,
  ReferenceNameRequiredException as Schemas_ReferenceNameRequiredException,
  ReferenceTypeNotSupportedException as Schemas_ReferenceTypeNotSupportedException,
  ReplacementContentRequiredException as Schemas_ReplacementContentRequiredException,
  ReplacementTypeRequiredException as Schemas_ReplacementTypeRequiredException,
  RepositoryDoesNotExistException as Schemas_RepositoryDoesNotExistException,
  RepositoryLimitExceededException as Schemas_RepositoryLimitExceededException,
  RepositoryNameExistsException as Schemas_RepositoryNameExistsException,
  RepositoryNameRequiredException as Schemas_RepositoryNameRequiredException,
  RepositoryNamesRequiredException as Schemas_RepositoryNamesRequiredException,
  RepositoryNotAssociatedWithPullRequestException as Schemas_RepositoryNotAssociatedWithPullRequestException,
  RepositoryTriggerBranchNameListRequiredException as Schemas_RepositoryTriggerBranchNameListRequiredException,
  RepositoryTriggerDestinationArnRequiredException as Schemas_RepositoryTriggerDestinationArnRequiredException,
  RepositoryTriggerEventsListRequiredException as Schemas_RepositoryTriggerEventsListRequiredException,
  RepositoryTriggerNameRequiredException as Schemas_RepositoryTriggerNameRequiredException,
  RepositoryTriggersListRequiredException as Schemas_RepositoryTriggersListRequiredException,
  ResourceArnRequiredException as Schemas_ResourceArnRequiredException,
  RestrictedSourceFileException as Schemas_RestrictedSourceFileException,
  RevisionIdRequiredException as Schemas_RevisionIdRequiredException,
  RevisionNotCurrentException as Schemas_RevisionNotCurrentException,
  SameFileContentException as Schemas_SameFileContentException,
  SamePathRequestException as Schemas_SamePathRequestException,
  SourceAndDestinationAreSameException as Schemas_SourceAndDestinationAreSameException,
  SourceFileOrContentRequiredException as Schemas_SourceFileOrContentRequiredException,
  TagKeysListRequiredException as Schemas_TagKeysListRequiredException,
  TagPolicyException as Schemas_TagPolicyException,
  TagResourceInput as Schemas_TagResourceInput,
  TagsMapRequiredException as Schemas_TagsMapRequiredException,
  TargetRequiredException as Schemas_TargetRequiredException,
  TargetsRequiredException as Schemas_TargetsRequiredException,
  TestRepositoryTriggersInput as Schemas_TestRepositoryTriggersInput,
  TestRepositoryTriggersOutput as Schemas_TestRepositoryTriggersOutput,
  TipOfSourceReferenceIsDifferentException as Schemas_TipOfSourceReferenceIsDifferentException,
  TipsDivergenceExceededException as Schemas_TipsDivergenceExceededException,
  TitleRequiredException as Schemas_TitleRequiredException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateApprovalRuleTemplateContentInput as Schemas_UpdateApprovalRuleTemplateContentInput,
  UpdateApprovalRuleTemplateContentOutput as Schemas_UpdateApprovalRuleTemplateContentOutput,
  UpdateApprovalRuleTemplateDescriptionInput as Schemas_UpdateApprovalRuleTemplateDescriptionInput,
  UpdateApprovalRuleTemplateDescriptionOutput as Schemas_UpdateApprovalRuleTemplateDescriptionOutput,
  UpdateApprovalRuleTemplateNameInput as Schemas_UpdateApprovalRuleTemplateNameInput,
  UpdateApprovalRuleTemplateNameOutput as Schemas_UpdateApprovalRuleTemplateNameOutput,
  UpdateCommentInput as Schemas_UpdateCommentInput,
  UpdateCommentOutput as Schemas_UpdateCommentOutput,
  UpdateDefaultBranchInput as Schemas_UpdateDefaultBranchInput,
  UpdatePullRequestApprovalRuleContentInput as Schemas_UpdatePullRequestApprovalRuleContentInput,
  UpdatePullRequestApprovalRuleContentOutput as Schemas_UpdatePullRequestApprovalRuleContentOutput,
  UpdatePullRequestApprovalStateInput as Schemas_UpdatePullRequestApprovalStateInput,
  UpdatePullRequestDescriptionInput as Schemas_UpdatePullRequestDescriptionInput,
  UpdatePullRequestDescriptionOutput as Schemas_UpdatePullRequestDescriptionOutput,
  UpdatePullRequestStatusInput as Schemas_UpdatePullRequestStatusInput,
  UpdatePullRequestStatusOutput as Schemas_UpdatePullRequestStatusOutput,
  UpdatePullRequestTitleInput as Schemas_UpdatePullRequestTitleInput,
  UpdatePullRequestTitleOutput as Schemas_UpdatePullRequestTitleOutput,
  UpdateRepositoryDescriptionInput as Schemas_UpdateRepositoryDescriptionInput,
  UpdateRepositoryEncryptionKeyInput as Schemas_UpdateRepositoryEncryptionKeyInput,
  UpdateRepositoryEncryptionKeyOutput as Schemas_UpdateRepositoryEncryptionKeyOutput,
  UpdateRepositoryNameInput as Schemas_UpdateRepositoryNameInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codeCommitService: AwsServiceDefinition = {
  service: "com.amazonaws.codecommit#CodeCommit_20150413",
  version: "2015-04-13",
  protocol: "awsJson1_1",
  signingName: "codecommit",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecommit.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecommit.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecommit.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecommit.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecommit.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecommit.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecommit-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecommit-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecommit-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecommit-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecommit-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecommit-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecommit.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecommit.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecommit.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecommit.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecommit.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecommit.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecommit-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecommit-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecommit-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecommit-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecommit-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecommit-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const codeCommitErrorApprovalRuleTemplateDoesNotExistException = {
  name: "ApprovalRuleTemplateDoesNotExistException",
  retryable: null,
  schema: Schemas_ApprovalRuleTemplateDoesNotExistException,
};

const codeCommitErrorApprovalRuleTemplateNameRequiredException = {
  name: "ApprovalRuleTemplateNameRequiredException",
  retryable: null,
  schema: Schemas_ApprovalRuleTemplateNameRequiredException,
};

const codeCommitErrorEncryptionKeyAccessDeniedException = {
  name: "EncryptionKeyAccessDeniedException",
  retryable: null,
  schema: Schemas_EncryptionKeyAccessDeniedException,
};

const codeCommitErrorEncryptionKeyDisabledException = {
  name: "EncryptionKeyDisabledException",
  retryable: null,
  schema: Schemas_EncryptionKeyDisabledException,
};

const codeCommitErrorEncryptionKeyNotFoundException = {
  name: "EncryptionKeyNotFoundException",
  retryable: null,
  schema: Schemas_EncryptionKeyNotFoundException,
};

const codeCommitErrorEncryptionKeyUnavailableException = {
  name: "EncryptionKeyUnavailableException",
  retryable: null,
  schema: Schemas_EncryptionKeyUnavailableException,
};

const codeCommitErrorInvalidApprovalRuleTemplateNameException = {
  name: "InvalidApprovalRuleTemplateNameException",
  retryable: null,
  schema: Schemas_InvalidApprovalRuleTemplateNameException,
};

const codeCommitErrorInvalidRepositoryNameException = {
  name: "InvalidRepositoryNameException",
  retryable: null,
  schema: Schemas_InvalidRepositoryNameException,
};

const codeCommitErrorMaximumRuleTemplatesAssociatedWithRepositoryException = {
  name: "MaximumRuleTemplatesAssociatedWithRepositoryException",
  retryable: null,
  schema: Schemas_MaximumRuleTemplatesAssociatedWithRepositoryException,
};

const codeCommitErrorRepositoryDoesNotExistException = {
  name: "RepositoryDoesNotExistException",
  retryable: null,
  schema: Schemas_RepositoryDoesNotExistException,
};

const codeCommitErrorRepositoryNameRequiredException = {
  name: "RepositoryNameRequiredException",
  retryable: null,
  schema: Schemas_RepositoryNameRequiredException,
};

const codeCommitErrorEncryptionIntegrityChecksFailedException = {
  name: "EncryptionIntegrityChecksFailedException",
  retryable: null,
  schema: Schemas_EncryptionIntegrityChecksFailedException,
};

const codeCommitErrorMaximumRepositoryNamesExceededException = {
  name: "MaximumRepositoryNamesExceededException",
  retryable: null,
  schema: Schemas_MaximumRepositoryNamesExceededException,
};

const codeCommitErrorRepositoryNamesRequiredException = {
  name: "RepositoryNamesRequiredException",
  retryable: null,
  schema: Schemas_RepositoryNamesRequiredException,
};

const codeCommitErrorCommitDoesNotExistException = {
  name: "CommitDoesNotExistException",
  retryable: null,
  schema: Schemas_CommitDoesNotExistException,
};

const codeCommitErrorCommitRequiredException = {
  name: "CommitRequiredException",
  retryable: null,
  schema: Schemas_CommitRequiredException,
};

const codeCommitErrorInvalidCommitException = {
  name: "InvalidCommitException",
  retryable: null,
  schema: Schemas_InvalidCommitException,
};

const codeCommitErrorInvalidConflictDetailLevelException = {
  name: "InvalidConflictDetailLevelException",
  retryable: null,
  schema: Schemas_InvalidConflictDetailLevelException,
};

const codeCommitErrorInvalidConflictResolutionStrategyException = {
  name: "InvalidConflictResolutionStrategyException",
  retryable: null,
  schema: Schemas_InvalidConflictResolutionStrategyException,
};

const codeCommitErrorInvalidContinuationTokenException = {
  name: "InvalidContinuationTokenException",
  retryable: null,
  schema: Schemas_InvalidContinuationTokenException,
};

const codeCommitErrorInvalidMaxConflictFilesException = {
  name: "InvalidMaxConflictFilesException",
  retryable: null,
  schema: Schemas_InvalidMaxConflictFilesException,
};

const codeCommitErrorInvalidMaxMergeHunksException = {
  name: "InvalidMaxMergeHunksException",
  retryable: null,
  schema: Schemas_InvalidMaxMergeHunksException,
};

const codeCommitErrorInvalidMergeOptionException = {
  name: "InvalidMergeOptionException",
  retryable: null,
  schema: Schemas_InvalidMergeOptionException,
};

const codeCommitErrorMaximumFileContentToLoadExceededException = {
  name: "MaximumFileContentToLoadExceededException",
  retryable: null,
  schema: Schemas_MaximumFileContentToLoadExceededException,
};

const codeCommitErrorMaximumItemsToCompareExceededException = {
  name: "MaximumItemsToCompareExceededException",
  retryable: null,
  schema: Schemas_MaximumItemsToCompareExceededException,
};

const codeCommitErrorMergeOptionRequiredException = {
  name: "MergeOptionRequiredException",
  retryable: null,
  schema: Schemas_MergeOptionRequiredException,
};

const codeCommitErrorTipsDivergenceExceededException = {
  name: "TipsDivergenceExceededException",
  retryable: null,
  schema: Schemas_TipsDivergenceExceededException,
};

const codeCommitErrorCommitIdsLimitExceededException = {
  name: "CommitIdsLimitExceededException",
  retryable: null,
  schema: Schemas_CommitIdsLimitExceededException,
};

const codeCommitErrorCommitIdsListRequiredException = {
  name: "CommitIdsListRequiredException",
  retryable: null,
  schema: Schemas_CommitIdsListRequiredException,
};

const codeCommitErrorApprovalRuleTemplateContentRequiredException = {
  name: "ApprovalRuleTemplateContentRequiredException",
  retryable: null,
  schema: Schemas_ApprovalRuleTemplateContentRequiredException,
};

const codeCommitErrorApprovalRuleTemplateNameAlreadyExistsException = {
  name: "ApprovalRuleTemplateNameAlreadyExistsException",
  retryable: null,
  schema: Schemas_ApprovalRuleTemplateNameAlreadyExistsException,
};

const codeCommitErrorInvalidApprovalRuleTemplateContentException = {
  name: "InvalidApprovalRuleTemplateContentException",
  retryable: null,
  schema: Schemas_InvalidApprovalRuleTemplateContentException,
};

const codeCommitErrorInvalidApprovalRuleTemplateDescriptionException = {
  name: "InvalidApprovalRuleTemplateDescriptionException",
  retryable: null,
  schema: Schemas_InvalidApprovalRuleTemplateDescriptionException,
};

const codeCommitErrorNumberOfRuleTemplatesExceededException = {
  name: "NumberOfRuleTemplatesExceededException",
  retryable: null,
  schema: Schemas_NumberOfRuleTemplatesExceededException,
};

const codeCommitErrorBranchNameExistsException = {
  name: "BranchNameExistsException",
  retryable: null,
  schema: Schemas_BranchNameExistsException,
};

const codeCommitErrorBranchNameRequiredException = {
  name: "BranchNameRequiredException",
  retryable: null,
  schema: Schemas_BranchNameRequiredException,
};

const codeCommitErrorCommitIdRequiredException = {
  name: "CommitIdRequiredException",
  retryable: null,
  schema: Schemas_CommitIdRequiredException,
};

const codeCommitErrorInvalidBranchNameException = {
  name: "InvalidBranchNameException",
  retryable: null,
  schema: Schemas_InvalidBranchNameException,
};

const codeCommitErrorInvalidCommitIdException = {
  name: "InvalidCommitIdException",
  retryable: null,
  schema: Schemas_InvalidCommitIdException,
};

const codeCommitErrorBranchDoesNotExistException = {
  name: "BranchDoesNotExistException",
  retryable: null,
  schema: Schemas_BranchDoesNotExistException,
};

const codeCommitErrorBranchNameIsTagNameException = {
  name: "BranchNameIsTagNameException",
  retryable: null,
  schema: Schemas_BranchNameIsTagNameException,
};

const codeCommitErrorCommitMessageLengthExceededException = {
  name: "CommitMessageLengthExceededException",
  retryable: null,
  schema: Schemas_CommitMessageLengthExceededException,
};

const codeCommitErrorDirectoryNameConflictsWithFileNameException = {
  name: "DirectoryNameConflictsWithFileNameException",
  retryable: null,
  schema: Schemas_DirectoryNameConflictsWithFileNameException,
};

const codeCommitErrorFileContentAndSourceFileSpecifiedException = {
  name: "FileContentAndSourceFileSpecifiedException",
  retryable: null,
  schema: Schemas_FileContentAndSourceFileSpecifiedException,
};

const codeCommitErrorFileContentSizeLimitExceededException = {
  name: "FileContentSizeLimitExceededException",
  retryable: null,
  schema: Schemas_FileContentSizeLimitExceededException,
};

const codeCommitErrorFileDoesNotExistException = {
  name: "FileDoesNotExistException",
  retryable: null,
  schema: Schemas_FileDoesNotExistException,
};

const codeCommitErrorFileEntryRequiredException = {
  name: "FileEntryRequiredException",
  retryable: null,
  schema: Schemas_FileEntryRequiredException,
};

const codeCommitErrorFileModeRequiredException = {
  name: "FileModeRequiredException",
  retryable: null,
  schema: Schemas_FileModeRequiredException,
};

const codeCommitErrorFileNameConflictsWithDirectoryNameException = {
  name: "FileNameConflictsWithDirectoryNameException",
  retryable: null,
  schema: Schemas_FileNameConflictsWithDirectoryNameException,
};

const codeCommitErrorFilePathConflictsWithSubmodulePathException = {
  name: "FilePathConflictsWithSubmodulePathException",
  retryable: null,
  schema: Schemas_FilePathConflictsWithSubmodulePathException,
};

const codeCommitErrorFolderContentSizeLimitExceededException = {
  name: "FolderContentSizeLimitExceededException",
  retryable: null,
  schema: Schemas_FolderContentSizeLimitExceededException,
};

const codeCommitErrorInvalidDeletionParameterException = {
  name: "InvalidDeletionParameterException",
  retryable: null,
  schema: Schemas_InvalidDeletionParameterException,
};

const codeCommitErrorInvalidEmailException = {
  name: "InvalidEmailException",
  retryable: null,
  schema: Schemas_InvalidEmailException,
};

const codeCommitErrorInvalidFileModeException = {
  name: "InvalidFileModeException",
  retryable: null,
  schema: Schemas_InvalidFileModeException,
};

const codeCommitErrorInvalidParentCommitIdException = {
  name: "InvalidParentCommitIdException",
  retryable: null,
  schema: Schemas_InvalidParentCommitIdException,
};

const codeCommitErrorInvalidPathException = {
  name: "InvalidPathException",
  retryable: null,
  schema: Schemas_InvalidPathException,
};

const codeCommitErrorMaximumFileEntriesExceededException = {
  name: "MaximumFileEntriesExceededException",
  retryable: null,
  schema: Schemas_MaximumFileEntriesExceededException,
};

const codeCommitErrorNameLengthExceededException = {
  name: "NameLengthExceededException",
  retryable: null,
  schema: Schemas_NameLengthExceededException,
};

const codeCommitErrorNoChangeException = {
  name: "NoChangeException",
  retryable: null,
  schema: Schemas_NoChangeException,
};

const codeCommitErrorParentCommitDoesNotExistException = {
  name: "ParentCommitDoesNotExistException",
  retryable: null,
  schema: Schemas_ParentCommitDoesNotExistException,
};

const codeCommitErrorParentCommitIdOutdatedException = {
  name: "ParentCommitIdOutdatedException",
  retryable: null,
  schema: Schemas_ParentCommitIdOutdatedException,
};

const codeCommitErrorParentCommitIdRequiredException = {
  name: "ParentCommitIdRequiredException",
  retryable: null,
  schema: Schemas_ParentCommitIdRequiredException,
};

const codeCommitErrorPathRequiredException = {
  name: "PathRequiredException",
  retryable: null,
  schema: Schemas_PathRequiredException,
};

const codeCommitErrorPutFileEntryConflictException = {
  name: "PutFileEntryConflictException",
  retryable: null,
  schema: Schemas_PutFileEntryConflictException,
};

const codeCommitErrorRestrictedSourceFileException = {
  name: "RestrictedSourceFileException",
  retryable: null,
  schema: Schemas_RestrictedSourceFileException,
};

const codeCommitErrorSamePathRequestException = {
  name: "SamePathRequestException",
  retryable: null,
  schema: Schemas_SamePathRequestException,
};

const codeCommitErrorSourceFileOrContentRequiredException = {
  name: "SourceFileOrContentRequiredException",
  retryable: null,
  schema: Schemas_SourceFileOrContentRequiredException,
};

const codeCommitErrorClientRequestTokenRequiredException = {
  name: "ClientRequestTokenRequiredException",
  retryable: null,
  schema: Schemas_ClientRequestTokenRequiredException,
};

const codeCommitErrorIdempotencyParameterMismatchException = {
  name: "IdempotencyParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotencyParameterMismatchException,
};

const codeCommitErrorInvalidClientRequestTokenException = {
  name: "InvalidClientRequestTokenException",
  retryable: null,
  schema: Schemas_InvalidClientRequestTokenException,
};

const codeCommitErrorInvalidDescriptionException = {
  name: "InvalidDescriptionException",
  retryable: null,
  schema: Schemas_InvalidDescriptionException,
};

const codeCommitErrorInvalidReferenceNameException = {
  name: "InvalidReferenceNameException",
  retryable: null,
  schema: Schemas_InvalidReferenceNameException,
};

const codeCommitErrorInvalidTargetException = {
  name: "InvalidTargetException",
  retryable: null,
  schema: Schemas_InvalidTargetException,
};

const codeCommitErrorInvalidTargetsException = {
  name: "InvalidTargetsException",
  retryable: null,
  schema: Schemas_InvalidTargetsException,
};

const codeCommitErrorInvalidTitleException = {
  name: "InvalidTitleException",
  retryable: null,
  schema: Schemas_InvalidTitleException,
};

const codeCommitErrorMaximumOpenPullRequestsExceededException = {
  name: "MaximumOpenPullRequestsExceededException",
  retryable: null,
  schema: Schemas_MaximumOpenPullRequestsExceededException,
};

const codeCommitErrorMultipleRepositoriesInPullRequestException = {
  name: "MultipleRepositoriesInPullRequestException",
  retryable: null,
  schema: Schemas_MultipleRepositoriesInPullRequestException,
};

const codeCommitErrorReferenceDoesNotExistException = {
  name: "ReferenceDoesNotExistException",
  retryable: null,
  schema: Schemas_ReferenceDoesNotExistException,
};

const codeCommitErrorReferenceNameRequiredException = {
  name: "ReferenceNameRequiredException",
  retryable: null,
  schema: Schemas_ReferenceNameRequiredException,
};

const codeCommitErrorReferenceTypeNotSupportedException = {
  name: "ReferenceTypeNotSupportedException",
  retryable: null,
  schema: Schemas_ReferenceTypeNotSupportedException,
};

const codeCommitErrorSourceAndDestinationAreSameException = {
  name: "SourceAndDestinationAreSameException",
  retryable: null,
  schema: Schemas_SourceAndDestinationAreSameException,
};

const codeCommitErrorTargetRequiredException = {
  name: "TargetRequiredException",
  retryable: null,
  schema: Schemas_TargetRequiredException,
};

const codeCommitErrorTargetsRequiredException = {
  name: "TargetsRequiredException",
  retryable: null,
  schema: Schemas_TargetsRequiredException,
};

const codeCommitErrorTitleRequiredException = {
  name: "TitleRequiredException",
  retryable: null,
  schema: Schemas_TitleRequiredException,
};

const codeCommitErrorApprovalRuleContentRequiredException = {
  name: "ApprovalRuleContentRequiredException",
  retryable: null,
  schema: Schemas_ApprovalRuleContentRequiredException,
};

const codeCommitErrorApprovalRuleNameAlreadyExistsException = {
  name: "ApprovalRuleNameAlreadyExistsException",
  retryable: null,
  schema: Schemas_ApprovalRuleNameAlreadyExistsException,
};

const codeCommitErrorApprovalRuleNameRequiredException = {
  name: "ApprovalRuleNameRequiredException",
  retryable: null,
  schema: Schemas_ApprovalRuleNameRequiredException,
};

const codeCommitErrorInvalidApprovalRuleContentException = {
  name: "InvalidApprovalRuleContentException",
  retryable: null,
  schema: Schemas_InvalidApprovalRuleContentException,
};

const codeCommitErrorInvalidApprovalRuleNameException = {
  name: "InvalidApprovalRuleNameException",
  retryable: null,
  schema: Schemas_InvalidApprovalRuleNameException,
};

const codeCommitErrorInvalidPullRequestIdException = {
  name: "InvalidPullRequestIdException",
  retryable: null,
  schema: Schemas_InvalidPullRequestIdException,
};

const codeCommitErrorNumberOfRulesExceededException = {
  name: "NumberOfRulesExceededException",
  retryable: null,
  schema: Schemas_NumberOfRulesExceededException,
};

const codeCommitErrorPullRequestAlreadyClosedException = {
  name: "PullRequestAlreadyClosedException",
  retryable: null,
  schema: Schemas_PullRequestAlreadyClosedException,
};

const codeCommitErrorPullRequestDoesNotExistException = {
  name: "PullRequestDoesNotExistException",
  retryable: null,
  schema: Schemas_PullRequestDoesNotExistException,
};

const codeCommitErrorPullRequestIdRequiredException = {
  name: "PullRequestIdRequiredException",
  retryable: null,
  schema: Schemas_PullRequestIdRequiredException,
};

const codeCommitErrorEncryptionKeyInvalidIdException = {
  name: "EncryptionKeyInvalidIdException",
  retryable: null,
  schema: Schemas_EncryptionKeyInvalidIdException,
};

const codeCommitErrorEncryptionKeyInvalidUsageException = {
  name: "EncryptionKeyInvalidUsageException",
  retryable: null,
  schema: Schemas_EncryptionKeyInvalidUsageException,
};

const codeCommitErrorInvalidRepositoryDescriptionException = {
  name: "InvalidRepositoryDescriptionException",
  retryable: null,
  schema: Schemas_InvalidRepositoryDescriptionException,
};

const codeCommitErrorInvalidSystemTagUsageException = {
  name: "InvalidSystemTagUsageException",
  retryable: null,
  schema: Schemas_InvalidSystemTagUsageException,
};

const codeCommitErrorInvalidTagsMapException = {
  name: "InvalidTagsMapException",
  retryable: null,
  schema: Schemas_InvalidTagsMapException,
};

const codeCommitErrorOperationNotAllowedException = {
  name: "OperationNotAllowedException",
  retryable: null,
  schema: Schemas_OperationNotAllowedException,
};

const codeCommitErrorRepositoryLimitExceededException = {
  name: "RepositoryLimitExceededException",
  retryable: null,
  schema: Schemas_RepositoryLimitExceededException,
};

const codeCommitErrorRepositoryNameExistsException = {
  name: "RepositoryNameExistsException",
  retryable: null,
  schema: Schemas_RepositoryNameExistsException,
};

const codeCommitErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: Schemas_TagPolicyException,
};

const codeCommitErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const codeCommitErrorConcurrentReferenceUpdateException = {
  name: "ConcurrentReferenceUpdateException",
  retryable: null,
  schema: Schemas_ConcurrentReferenceUpdateException,
};

const codeCommitErrorInvalidConflictResolutionException = {
  name: "InvalidConflictResolutionException",
  retryable: null,
  schema: Schemas_InvalidConflictResolutionException,
};

const codeCommitErrorInvalidReplacementContentException = {
  name: "InvalidReplacementContentException",
  retryable: null,
  schema: Schemas_InvalidReplacementContentException,
};

const codeCommitErrorInvalidReplacementTypeException = {
  name: "InvalidReplacementTypeException",
  retryable: null,
  schema: Schemas_InvalidReplacementTypeException,
};

const codeCommitErrorManualMergeRequiredException = {
  name: "ManualMergeRequiredException",
  retryable: null,
  schema: Schemas_ManualMergeRequiredException,
};

const codeCommitErrorMaximumConflictResolutionEntriesExceededException = {
  name: "MaximumConflictResolutionEntriesExceededException",
  retryable: null,
  schema: Schemas_MaximumConflictResolutionEntriesExceededException,
};

const codeCommitErrorMultipleConflictResolutionEntriesException = {
  name: "MultipleConflictResolutionEntriesException",
  retryable: null,
  schema: Schemas_MultipleConflictResolutionEntriesException,
};

const codeCommitErrorReplacementContentRequiredException = {
  name: "ReplacementContentRequiredException",
  retryable: null,
  schema: Schemas_ReplacementContentRequiredException,
};

const codeCommitErrorReplacementTypeRequiredException = {
  name: "ReplacementTypeRequiredException",
  retryable: null,
  schema: Schemas_ReplacementTypeRequiredException,
};

const codeCommitErrorApprovalRuleTemplateInUseException = {
  name: "ApprovalRuleTemplateInUseException",
  retryable: null,
  schema: Schemas_ApprovalRuleTemplateInUseException,
};

const codeCommitErrorDefaultBranchCannotBeDeletedException = {
  name: "DefaultBranchCannotBeDeletedException",
  retryable: null,
  schema: Schemas_DefaultBranchCannotBeDeletedException,
};

const codeCommitErrorCommentDeletedException = {
  name: "CommentDeletedException",
  retryable: null,
  schema: Schemas_CommentDeletedException,
};

const codeCommitErrorCommentDoesNotExistException = {
  name: "CommentDoesNotExistException",
  retryable: null,
  schema: Schemas_CommentDoesNotExistException,
};

const codeCommitErrorCommentIdRequiredException = {
  name: "CommentIdRequiredException",
  retryable: null,
  schema: Schemas_CommentIdRequiredException,
};

const codeCommitErrorInvalidCommentIdException = {
  name: "InvalidCommentIdException",
  retryable: null,
  schema: Schemas_InvalidCommentIdException,
};

const codeCommitErrorCannotDeleteApprovalRuleFromTemplateException = {
  name: "CannotDeleteApprovalRuleFromTemplateException",
  retryable: null,
  schema: Schemas_CannotDeleteApprovalRuleFromTemplateException,
};

const codeCommitErrorActorDoesNotExistException = {
  name: "ActorDoesNotExistException",
  retryable: null,
  schema: Schemas_ActorDoesNotExistException,
};

const codeCommitErrorInvalidActorArnException = {
  name: "InvalidActorArnException",
  retryable: null,
  schema: Schemas_InvalidActorArnException,
};

const codeCommitErrorInvalidMaxResultsException = {
  name: "InvalidMaxResultsException",
  retryable: null,
  schema: Schemas_InvalidMaxResultsException,
};

const codeCommitErrorInvalidPullRequestEventTypeException = {
  name: "InvalidPullRequestEventTypeException",
  retryable: null,
  schema: Schemas_InvalidPullRequestEventTypeException,
};

const codeCommitErrorInvalidRevisionIdException = {
  name: "InvalidRevisionIdException",
  retryable: null,
  schema: Schemas_InvalidRevisionIdException,
};

const codeCommitErrorRevisionIdRequiredException = {
  name: "RevisionIdRequiredException",
  retryable: null,
  schema: Schemas_RevisionIdRequiredException,
};

const codeCommitErrorRevisionNotCurrentException = {
  name: "RevisionNotCurrentException",
  retryable: null,
  schema: Schemas_RevisionNotCurrentException,
};

const codeCommitErrorBlobIdDoesNotExistException = {
  name: "BlobIdDoesNotExistException",
  retryable: null,
  schema: Schemas_BlobIdDoesNotExistException,
};

const codeCommitErrorBlobIdRequiredException = {
  name: "BlobIdRequiredException",
  retryable: null,
  schema: Schemas_BlobIdRequiredException,
};

const codeCommitErrorFileTooLargeException = {
  name: "FileTooLargeException",
  retryable: null,
  schema: Schemas_FileTooLargeException,
};

const codeCommitErrorInvalidBlobIdException = {
  name: "InvalidBlobIdException",
  retryable: null,
  schema: Schemas_InvalidBlobIdException,
};

const codeCommitErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const codeCommitErrorInvalidReactionUserArnException = {
  name: "InvalidReactionUserArnException",
  retryable: null,
  schema: Schemas_InvalidReactionUserArnException,
};

const codeCommitErrorRepositoryNotAssociatedWithPullRequestException = {
  name: "RepositoryNotAssociatedWithPullRequestException",
  retryable: null,
  schema: Schemas_RepositoryNotAssociatedWithPullRequestException,
};

const codeCommitErrorCommitIdDoesNotExistException = {
  name: "CommitIdDoesNotExistException",
  retryable: null,
  schema: Schemas_CommitIdDoesNotExistException,
};

const codeCommitErrorPathDoesNotExistException = {
  name: "PathDoesNotExistException",
  retryable: null,
  schema: Schemas_PathDoesNotExistException,
};

const codeCommitErrorFolderDoesNotExistException = {
  name: "FolderDoesNotExistException",
  retryable: null,
  schema: Schemas_FolderDoesNotExistException,
};

const codeCommitErrorInvalidDestinationCommitSpecifierException = {
  name: "InvalidDestinationCommitSpecifierException",
  retryable: null,
  schema: Schemas_InvalidDestinationCommitSpecifierException,
};

const codeCommitErrorInvalidSourceCommitSpecifierException = {
  name: "InvalidSourceCommitSpecifierException",
  retryable: null,
  schema: Schemas_InvalidSourceCommitSpecifierException,
};

const codeCommitErrorAuthorDoesNotExistException = {
  name: "AuthorDoesNotExistException",
  retryable: null,
  schema: Schemas_AuthorDoesNotExistException,
};

const codeCommitErrorInvalidAuthorArnException = {
  name: "InvalidAuthorArnException",
  retryable: null,
  schema: Schemas_InvalidAuthorArnException,
};

const codeCommitErrorInvalidPullRequestStatusException = {
  name: "InvalidPullRequestStatusException",
  retryable: null,
  schema: Schemas_InvalidPullRequestStatusException,
};

const codeCommitErrorInvalidOrderException = {
  name: "InvalidOrderException",
  retryable: null,
  schema: Schemas_InvalidOrderException,
};

const codeCommitErrorInvalidSortByException = {
  name: "InvalidSortByException",
  retryable: null,
  schema: Schemas_InvalidSortByException,
};

const codeCommitErrorInvalidResourceArnException = {
  name: "InvalidResourceArnException",
  retryable: null,
  schema: Schemas_InvalidResourceArnException,
};

const codeCommitErrorResourceArnRequiredException = {
  name: "ResourceArnRequiredException",
  retryable: null,
  schema: Schemas_ResourceArnRequiredException,
};

const codeCommitErrorInvalidTargetBranchException = {
  name: "InvalidTargetBranchException",
  retryable: null,
  schema: Schemas_InvalidTargetBranchException,
};

const codeCommitErrorPullRequestApprovalRulesNotSatisfiedException = {
  name: "PullRequestApprovalRulesNotSatisfiedException",
  retryable: null,
  schema: Schemas_PullRequestApprovalRulesNotSatisfiedException,
};

const codeCommitErrorTipOfSourceReferenceIsDifferentException = {
  name: "TipOfSourceReferenceIsDifferentException",
  retryable: null,
  schema: Schemas_TipOfSourceReferenceIsDifferentException,
};

const codeCommitErrorInvalidOverrideStatusException = {
  name: "InvalidOverrideStatusException",
  retryable: null,
  schema: Schemas_InvalidOverrideStatusException,
};

const codeCommitErrorOverrideAlreadySetException = {
  name: "OverrideAlreadySetException",
  retryable: null,
  schema: Schemas_OverrideAlreadySetException,
};

const codeCommitErrorOverrideStatusRequiredException = {
  name: "OverrideStatusRequiredException",
  retryable: null,
  schema: Schemas_OverrideStatusRequiredException,
};

const codeCommitErrorBeforeCommitIdAndAfterCommitIdAreSameException = {
  name: "BeforeCommitIdAndAfterCommitIdAreSameException",
  retryable: null,
  schema: Schemas_BeforeCommitIdAndAfterCommitIdAreSameException,
};

const codeCommitErrorCommentContentRequiredException = {
  name: "CommentContentRequiredException",
  retryable: null,
  schema: Schemas_CommentContentRequiredException,
};

const codeCommitErrorCommentContentSizeLimitExceededException = {
  name: "CommentContentSizeLimitExceededException",
  retryable: null,
  schema: Schemas_CommentContentSizeLimitExceededException,
};

const codeCommitErrorInvalidFileLocationException = {
  name: "InvalidFileLocationException",
  retryable: null,
  schema: Schemas_InvalidFileLocationException,
};

const codeCommitErrorInvalidFilePositionException = {
  name: "InvalidFilePositionException",
  retryable: null,
  schema: Schemas_InvalidFilePositionException,
};

const codeCommitErrorInvalidRelativeFileVersionEnumException = {
  name: "InvalidRelativeFileVersionEnumException",
  retryable: null,
  schema: Schemas_InvalidRelativeFileVersionEnumException,
};

const codeCommitErrorInvalidReactionValueException = {
  name: "InvalidReactionValueException",
  retryable: null,
  schema: Schemas_InvalidReactionValueException,
};

const codeCommitErrorReactionLimitExceededException = {
  name: "ReactionLimitExceededException",
  retryable: null,
  schema: Schemas_ReactionLimitExceededException,
};

const codeCommitErrorReactionValueRequiredException = {
  name: "ReactionValueRequiredException",
  retryable: null,
  schema: Schemas_ReactionValueRequiredException,
};

const codeCommitErrorFileContentRequiredException = {
  name: "FileContentRequiredException",
  retryable: null,
  schema: Schemas_FileContentRequiredException,
};

const codeCommitErrorSameFileContentException = {
  name: "SameFileContentException",
  retryable: null,
  schema: Schemas_SameFileContentException,
};

const codeCommitErrorInvalidRepositoryTriggerBranchNameException = {
  name: "InvalidRepositoryTriggerBranchNameException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerBranchNameException,
};

const codeCommitErrorInvalidRepositoryTriggerCustomDataException = {
  name: "InvalidRepositoryTriggerCustomDataException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerCustomDataException,
};

const codeCommitErrorInvalidRepositoryTriggerDestinationArnException = {
  name: "InvalidRepositoryTriggerDestinationArnException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerDestinationArnException,
};

const codeCommitErrorInvalidRepositoryTriggerEventsException = {
  name: "InvalidRepositoryTriggerEventsException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerEventsException,
};

const codeCommitErrorInvalidRepositoryTriggerNameException = {
  name: "InvalidRepositoryTriggerNameException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerNameException,
};

const codeCommitErrorInvalidRepositoryTriggerRegionException = {
  name: "InvalidRepositoryTriggerRegionException",
  retryable: null,
  schema: Schemas_InvalidRepositoryTriggerRegionException,
};

const codeCommitErrorMaximumBranchesExceededException = {
  name: "MaximumBranchesExceededException",
  retryable: null,
  schema: Schemas_MaximumBranchesExceededException,
};

const codeCommitErrorMaximumRepositoryTriggersExceededException = {
  name: "MaximumRepositoryTriggersExceededException",
  retryable: null,
  schema: Schemas_MaximumRepositoryTriggersExceededException,
};

const codeCommitErrorRepositoryTriggerBranchNameListRequiredException = {
  name: "RepositoryTriggerBranchNameListRequiredException",
  retryable: null,
  schema: Schemas_RepositoryTriggerBranchNameListRequiredException,
};

const codeCommitErrorRepositoryTriggerDestinationArnRequiredException = {
  name: "RepositoryTriggerDestinationArnRequiredException",
  retryable: null,
  schema: Schemas_RepositoryTriggerDestinationArnRequiredException,
};

const codeCommitErrorRepositoryTriggerEventsListRequiredException = {
  name: "RepositoryTriggerEventsListRequiredException",
  retryable: null,
  schema: Schemas_RepositoryTriggerEventsListRequiredException,
};

const codeCommitErrorRepositoryTriggerNameRequiredException = {
  name: "RepositoryTriggerNameRequiredException",
  retryable: null,
  schema: Schemas_RepositoryTriggerNameRequiredException,
};

const codeCommitErrorRepositoryTriggersListRequiredException = {
  name: "RepositoryTriggersListRequiredException",
  retryable: null,
  schema: Schemas_RepositoryTriggersListRequiredException,
};

const codeCommitErrorTagsMapRequiredException = {
  name: "TagsMapRequiredException",
  retryable: null,
  schema: Schemas_TagsMapRequiredException,
};

const codeCommitErrorInvalidTagKeysListException = {
  name: "InvalidTagKeysListException",
  retryable: null,
  schema: Schemas_InvalidTagKeysListException,
};

const codeCommitErrorTagKeysListRequiredException = {
  name: "TagKeysListRequiredException",
  retryable: null,
  schema: Schemas_TagKeysListRequiredException,
};

const codeCommitErrorInvalidRuleContentSha256Exception = {
  name: "InvalidRuleContentSha256Exception",
  retryable: null,
  schema: Schemas_InvalidRuleContentSha256Exception,
};

const codeCommitErrorCommentNotCreatedByCallerException = {
  name: "CommentNotCreatedByCallerException",
  retryable: null,
  schema: Schemas_CommentNotCreatedByCallerException,
};

const codeCommitErrorApprovalRuleDoesNotExistException = {
  name: "ApprovalRuleDoesNotExistException",
  retryable: null,
  schema: Schemas_ApprovalRuleDoesNotExistException,
};

const codeCommitErrorCannotModifyApprovalRuleFromTemplateException = {
  name: "CannotModifyApprovalRuleFromTemplateException",
  retryable: null,
  schema: Schemas_CannotModifyApprovalRuleFromTemplateException,
};

const codeCommitErrorApprovalStateRequiredException = {
  name: "ApprovalStateRequiredException",
  retryable: null,
  schema: Schemas_ApprovalStateRequiredException,
};

const codeCommitErrorInvalidApprovalStateException = {
  name: "InvalidApprovalStateException",
  retryable: null,
  schema: Schemas_InvalidApprovalStateException,
};

const codeCommitErrorMaximumNumberOfApprovalsExceededException = {
  name: "MaximumNumberOfApprovalsExceededException",
  retryable: null,
  schema: Schemas_MaximumNumberOfApprovalsExceededException,
};

const codeCommitErrorPullRequestCannotBeApprovedByAuthorException = {
  name: "PullRequestCannotBeApprovedByAuthorException",
  retryable: null,
  schema: Schemas_PullRequestCannotBeApprovedByAuthorException,
};

const codeCommitErrorInvalidPullRequestStatusUpdateException = {
  name: "InvalidPullRequestStatusUpdateException",
  retryable: null,
  schema: Schemas_InvalidPullRequestStatusUpdateException,
};

const codeCommitErrorPullRequestStatusRequiredException = {
  name: "PullRequestStatusRequiredException",
  retryable: null,
  schema: Schemas_PullRequestStatusRequiredException,
};

const codeCommitErrorEncryptionKeyRequiredException = {
  name: "EncryptionKeyRequiredException",
  retryable: null,
  schema: Schemas_EncryptionKeyRequiredException,
};

const associateApprovalRuleTemplateWithRepositoryOperation = () =>
  ({
    name: "AssociateApprovalRuleTemplateWithRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateApprovalRuleTemplateWithRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateApprovalRuleTemplateWithRepositoryInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumRuleTemplatesAssociatedWithRepositoryException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const batchAssociateApprovalRuleTemplateWithRepositoriesOperation = () =>
  ({
    name: "BatchAssociateApprovalRuleTemplateWithRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_BatchAssociateApprovalRuleTemplateWithRepositoriesInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_BatchAssociateApprovalRuleTemplateWithRepositoriesInput,
    output: Schemas_BatchAssociateApprovalRuleTemplateWithRepositoriesOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorMaximumRepositoryNamesExceededException,
      codeCommitErrorRepositoryNamesRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const batchDescribeMergeConflictsOperation = () =>
  ({
    name: "BatchDescribeMergeConflicts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.BatchDescribeMergeConflicts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDescribeMergeConflictsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDescribeMergeConflictsInput,
    output: Schemas_BatchDescribeMergeConflictsOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxConflictFilesException,
      codeCommitErrorInvalidMaxMergeHunksException,
      codeCommitErrorInvalidMergeOptionException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMergeOptionRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const batchDisassociateApprovalRuleTemplateFromRepositoriesOperation = () =>
  ({
    name: "BatchDisassociateApprovalRuleTemplateFromRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_BatchDisassociateApprovalRuleTemplateFromRepositoriesInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_BatchDisassociateApprovalRuleTemplateFromRepositoriesInput,
    output: Schemas_BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorMaximumRepositoryNamesExceededException,
      codeCommitErrorRepositoryNamesRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const batchGetCommitsOperation = () =>
  ({
    name: "BatchGetCommits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.BatchGetCommits",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetCommitsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetCommitsInput,
    output: Schemas_BatchGetCommitsOutput,
    errors: [
      codeCommitErrorCommitIdsLimitExceededException,
      codeCommitErrorCommitIdsListRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const batchGetRepositoriesOperation = () =>
  ({
    name: "BatchGetRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.BatchGetRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetRepositoriesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetRepositoriesInput,
    output: Schemas_BatchGetRepositoriesOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumRepositoryNamesExceededException,
      codeCommitErrorRepositoryNamesRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createApprovalRuleTemplateOperation = () =>
  ({
    name: "CreateApprovalRuleTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreateApprovalRuleTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApprovalRuleTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApprovalRuleTemplateInput,
    output: Schemas_CreateApprovalRuleTemplateOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateContentRequiredException,
      codeCommitErrorApprovalRuleTemplateNameAlreadyExistsException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateContentException,
      codeCommitErrorInvalidApprovalRuleTemplateDescriptionException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorNumberOfRuleTemplatesExceededException,
    ],
  }) as const;

const createBranchOperation = () =>
  ({
    name: "CreateBranch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreateBranch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBranchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBranchInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorBranchNameExistsException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createCommitOperation = () =>
  ({
    name: "CreateCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreateCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCommitInput,
    output: Schemas_CreateCommitOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorDirectoryNameConflictsWithFileNameException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentAndSourceFileSpecifiedException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFileDoesNotExistException,
      codeCommitErrorFileEntryRequiredException,
      codeCommitErrorFileModeRequiredException,
      codeCommitErrorFileNameConflictsWithDirectoryNameException,
      codeCommitErrorFilePathConflictsWithSubmodulePathException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidDeletionParameterException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidParentCommitIdException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumFileEntriesExceededException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorNoChangeException,
      codeCommitErrorParentCommitDoesNotExistException,
      codeCommitErrorParentCommitIdOutdatedException,
      codeCommitErrorParentCommitIdRequiredException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorPutFileEntryConflictException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRestrictedSourceFileException,
      codeCommitErrorSamePathRequestException,
      codeCommitErrorSourceFileOrContentRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createPullRequestOperation = () =>
  ({
    name: "CreatePullRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreatePullRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: Schemas_CreatePullRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePullRequestInput,
    output: Schemas_CreatePullRequestOutput,
    errors: [
      codeCommitErrorClientRequestTokenRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorIdempotencyParameterMismatchException,
      codeCommitErrorInvalidClientRequestTokenException,
      codeCommitErrorInvalidDescriptionException,
      codeCommitErrorInvalidReferenceNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidTargetException,
      codeCommitErrorInvalidTargetsException,
      codeCommitErrorInvalidTitleException,
      codeCommitErrorMaximumOpenPullRequestsExceededException,
      codeCommitErrorMultipleRepositoriesInPullRequestException,
      codeCommitErrorReferenceDoesNotExistException,
      codeCommitErrorReferenceNameRequiredException,
      codeCommitErrorReferenceTypeNotSupportedException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorSourceAndDestinationAreSameException,
      codeCommitErrorTargetRequiredException,
      codeCommitErrorTargetsRequiredException,
      codeCommitErrorTitleRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createPullRequestApprovalRuleOperation = () =>
  ({
    name: "CreatePullRequestApprovalRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreatePullRequestApprovalRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePullRequestApprovalRuleInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePullRequestApprovalRuleInput,
    output: Schemas_CreatePullRequestApprovalRuleOutput,
    errors: [
      codeCommitErrorApprovalRuleContentRequiredException,
      codeCommitErrorApprovalRuleNameAlreadyExistsException,
      codeCommitErrorApprovalRuleNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleContentException,
      codeCommitErrorInvalidApprovalRuleNameException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorNumberOfRulesExceededException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createRepositoryOperation = () =>
  ({
    name: "CreateRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreateRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRepositoryInput,
    output: Schemas_CreateRepositoryOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyInvalidIdException,
      codeCommitErrorEncryptionKeyInvalidUsageException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryDescriptionException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidSystemTagUsageException,
      codeCommitErrorInvalidTagsMapException,
      codeCommitErrorOperationNotAllowedException,
      codeCommitErrorRepositoryLimitExceededException,
      codeCommitErrorRepositoryNameExistsException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTagPolicyException,
      codeCommitErrorTooManyTagsException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const createUnreferencedMergeCommitOperation = () =>
  ({
    name: "CreateUnreferencedMergeCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.CreateUnreferencedMergeCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUnreferencedMergeCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUnreferencedMergeCommitInput,
    output: Schemas_CreateUnreferencedMergeCommitOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFileModeRequiredException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidMergeOptionException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidReplacementContentException,
      codeCommitErrorInvalidReplacementTypeException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorMaximumConflictResolutionEntriesExceededException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMergeOptionRequiredException,
      codeCommitErrorMultipleConflictResolutionEntriesException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorReplacementContentRequiredException,
      codeCommitErrorReplacementTypeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const deleteApprovalRuleTemplateOperation = () =>
  ({
    name: "DeleteApprovalRuleTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeleteApprovalRuleTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApprovalRuleTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApprovalRuleTemplateInput,
    output: Schemas_DeleteApprovalRuleTemplateOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateInUseException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
    ],
  }) as const;

const deleteBranchOperation = () =>
  ({
    name: "DeleteBranch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeleteBranch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBranchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBranchInput,
    output: Schemas_DeleteBranchOutput,
    errors: [
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorDefaultBranchCannotBeDeletedException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const deleteCommentContentOperation = () =>
  ({
    name: "DeleteCommentContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeleteCommentContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCommentContentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCommentContentInput,
    output: Schemas_DeleteCommentContentOutput,
    errors: [
      codeCommitErrorCommentDeletedException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorInvalidCommentIdException,
    ],
  }) as const;

const deleteFileOperation = () =>
  ({
    name: "DeleteFile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeleteFile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFileInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFileInput,
    output: Schemas_DeleteFileOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileDoesNotExistException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidParentCommitIdException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorParentCommitDoesNotExistException,
      codeCommitErrorParentCommitIdOutdatedException,
      codeCommitErrorParentCommitIdRequiredException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const deletePullRequestApprovalRuleOperation = () =>
  ({
    name: "DeletePullRequestApprovalRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeletePullRequestApprovalRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePullRequestApprovalRuleInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePullRequestApprovalRuleInput,
    output: Schemas_DeletePullRequestApprovalRuleOutput,
    errors: [
      codeCommitErrorApprovalRuleNameRequiredException,
      codeCommitErrorCannotDeleteApprovalRuleFromTemplateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleNameException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const deleteRepositoryOperation = () =>
  ({
    name: "DeleteRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DeleteRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryInput,
    output: Schemas_DeleteRepositoryOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const describeMergeConflictsOperation = () =>
  ({
    name: "DescribeMergeConflicts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DescribeMergeConflicts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeMergeConflictsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMergeConflictsInput,
    output: Schemas_DescribeMergeConflictsOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileDoesNotExistException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxMergeHunksException,
      codeCommitErrorInvalidMergeOptionException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMergeOptionRequiredException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const describePullRequestEventsOperation = () =>
  ({
    name: "DescribePullRequestEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.DescribePullRequestEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribePullRequestEventsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePullRequestEventsInput,
    output: Schemas_DescribePullRequestEventsOutput,
    errors: [
      codeCommitErrorActorDoesNotExistException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidActorArnException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidPullRequestEventTypeException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const disassociateApprovalRuleTemplateFromRepositoryOperation = () =>
  ({
    name: "DisassociateApprovalRuleTemplateFromRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateApprovalRuleTemplateFromRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateApprovalRuleTemplateFromRepositoryInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const evaluatePullRequestApprovalRulesOperation = () =>
  ({
    name: "EvaluatePullRequestApprovalRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.EvaluatePullRequestApprovalRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EvaluatePullRequestApprovalRulesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EvaluatePullRequestApprovalRulesInput,
    output: Schemas_EvaluatePullRequestApprovalRulesOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRevisionIdException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRevisionIdRequiredException,
      codeCommitErrorRevisionNotCurrentException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getApprovalRuleTemplateOperation = () =>
  ({
    name: "GetApprovalRuleTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetApprovalRuleTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetApprovalRuleTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetApprovalRuleTemplateInput,
    output: Schemas_GetApprovalRuleTemplateOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
    ],
  }) as const;

const getBlobOperation = () =>
  ({
    name: "GetBlob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetBlob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBlobInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBlobInput,
    output: Schemas_GetBlobOutput,
    errors: [
      codeCommitErrorBlobIdDoesNotExistException,
      codeCommitErrorBlobIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileTooLargeException,
      codeCommitErrorInvalidBlobIdException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getBlobDifferencesOperation = () =>
  ({
    name: "GetBlobDifferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetBlobDifferences",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetBlobDifferencesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBlobDifferencesInput,
    output: Schemas_GetBlobDifferencesOutput,
    errors: [
      codeCommitErrorBlobIdDoesNotExistException,
      codeCommitErrorBlobIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileTooLargeException,
      codeCommitErrorInvalidBlobIdException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorValidationException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getBranchOperation = () =>
  ({
    name: "GetBranch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetBranch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBranchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBranchInput,
    output: Schemas_GetBranchOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getCommentOperation = () =>
  ({
    name: "GetComment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetComment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCommentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCommentInput,
    output: Schemas_GetCommentOutput,
    errors: [
      codeCommitErrorCommentDeletedException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommentIdException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getCommentReactionsOperation = () =>
  ({
    name: "GetCommentReactions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetCommentReactions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetCommentReactionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCommentReactionsInput,
    output: Schemas_GetCommentReactionsOutput,
    errors: [
      codeCommitErrorCommentDeletedException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorInvalidCommentIdException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidReactionUserArnException,
    ],
  }) as const;

const getCommentsForComparedCommitOperation = () =>
  ({
    name: "GetCommentsForComparedCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetCommentsForComparedCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetCommentsForComparedCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCommentsForComparedCommitInput,
    output: Schemas_GetCommentsForComparedCommitOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getCommentsForPullRequestOperation = () =>
  ({
    name: "GetCommentsForPullRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetCommentsForPullRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetCommentsForPullRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCommentsForPullRequestInput,
    output: Schemas_GetCommentsForPullRequestOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryNotAssociatedWithPullRequestException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getCommitOperation = () =>
  ({
    name: "GetCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCommitInput,
    output: Schemas_GetCommitOutput,
    errors: [
      codeCommitErrorCommitIdDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getDifferencesOperation = () =>
  ({
    name: "GetDifferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetDifferences",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetDifferencesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDifferencesInput,
    output: Schemas_GetDifferencesOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPathDoesNotExistException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getFileOperation = () =>
  ({
    name: "GetFile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetFile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetFileInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFileInput,
    output: Schemas_GetFileOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileDoesNotExistException,
      codeCommitErrorFileTooLargeException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getFolderOperation = () =>
  ({
    name: "GetFolder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetFolder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetFolderInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFolderInput,
    output: Schemas_GetFolderOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFolderDoesNotExistException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getMergeCommitOperation = () =>
  ({
    name: "GetMergeCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetMergeCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMergeCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMergeCommitInput,
    output: Schemas_GetMergeCommitOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getMergeConflictsOperation = () =>
  ({
    name: "GetMergeConflicts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetMergeConflicts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetMergeConflictsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMergeConflictsInput,
    output: Schemas_GetMergeConflictsOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidDestinationCommitSpecifierException,
      codeCommitErrorInvalidMaxConflictFilesException,
      codeCommitErrorInvalidMergeOptionException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidSourceCommitSpecifierException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMergeOptionRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getMergeOptionsOperation = () =>
  ({
    name: "GetMergeOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetMergeOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMergeOptionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMergeOptionsInput,
    output: Schemas_GetMergeOptionsOutput,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getPullRequestOperation = () =>
  ({
    name: "GetPullRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetPullRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPullRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPullRequestInput,
    output: Schemas_GetPullRequestOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getPullRequestApprovalStatesOperation = () =>
  ({
    name: "GetPullRequestApprovalStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetPullRequestApprovalStates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPullRequestApprovalStatesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPullRequestApprovalStatesInput,
    output: Schemas_GetPullRequestApprovalStatesOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRevisionIdException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRevisionIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getPullRequestOverrideStateOperation = () =>
  ({
    name: "GetPullRequestOverrideState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetPullRequestOverrideState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPullRequestOverrideStateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPullRequestOverrideStateInput,
    output: Schemas_GetPullRequestOverrideStateOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRevisionIdException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRevisionIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getRepositoryOperation = () =>
  ({
    name: "GetRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRepositoryInput,
    output: Schemas_GetRepositoryOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const getRepositoryTriggersOperation = () =>
  ({
    name: "GetRepositoryTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.GetRepositoryTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRepositoryTriggersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRepositoryTriggersInput,
    output: Schemas_GetRepositoryTriggersOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listApprovalRuleTemplatesOperation = () =>
  ({
    name: "ListApprovalRuleTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListApprovalRuleTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListApprovalRuleTemplatesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApprovalRuleTemplatesInput,
    output: Schemas_ListApprovalRuleTemplatesOutput,
    errors: [
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
    ],
  }) as const;

const listAssociatedApprovalRuleTemplatesForRepositoryOperation = () =>
  ({
    name: "ListAssociatedApprovalRuleTemplatesForRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload:
        Schemas_ListAssociatedApprovalRuleTemplatesForRepositoryInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_ListAssociatedApprovalRuleTemplatesForRepositoryInput,
    output: Schemas_ListAssociatedApprovalRuleTemplatesForRepositoryOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listBranchesOperation = () =>
  ({
    name: "ListBranches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListBranches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBranchesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBranchesInput,
    output: Schemas_ListBranchesOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listFileCommitHistoryOperation = () =>
  ({
    name: "ListFileCommitHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListFileCommitHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFileCommitHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFileCommitHistoryRequest,
    output: Schemas_ListFileCommitHistoryResponse,
    errors: [
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listPullRequestsOperation = () =>
  ({
    name: "ListPullRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListPullRequests",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPullRequestsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPullRequestsInput,
    output: Schemas_ListPullRequestsOutput,
    errors: [
      codeCommitErrorAuthorDoesNotExistException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidAuthorArnException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorInvalidPullRequestStatusException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listRepositoriesOperation = () =>
  ({
    name: "ListRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRepositoriesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRepositoriesInput,
    output: Schemas_ListRepositoriesOutput,
    errors: [
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidOrderException,
      codeCommitErrorInvalidSortByException,
    ],
  }) as const;

const listRepositoriesForApprovalRuleTemplateOperation = () =>
  ({
    name: "ListRepositoriesForApprovalRuleTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRepositoriesForApprovalRuleTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRepositoriesForApprovalRuleTemplateInput,
    output: Schemas_ListRepositoriesForApprovalRuleTemplateOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorInvalidContinuationTokenException,
      codeCommitErrorInvalidMaxResultsException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidResourceArnException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorResourceArnRequiredException,
    ],
  }) as const;

const mergeBranchesByFastForwardOperation = () =>
  ({
    name: "MergeBranchesByFastForward",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergeBranchesByFastForward",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergeBranchesByFastForwardInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergeBranchesByFastForwardInput,
    output: Schemas_MergeBranchesByFastForwardOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidTargetBranchException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const mergeBranchesBySquashOperation = () =>
  ({
    name: "MergeBranchesBySquash",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergeBranchesBySquash",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergeBranchesBySquashInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergeBranchesBySquashInput,
    output: Schemas_MergeBranchesBySquashOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFileModeRequiredException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidReplacementContentException,
      codeCommitErrorInvalidReplacementTypeException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidTargetBranchException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorMaximumConflictResolutionEntriesExceededException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMultipleConflictResolutionEntriesException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorReplacementContentRequiredException,
      codeCommitErrorReplacementTypeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const mergeBranchesByThreeWayOperation = () =>
  ({
    name: "MergeBranchesByThreeWay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergeBranchesByThreeWay",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergeBranchesByThreeWayInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergeBranchesByThreeWayInput,
    output: Schemas_MergeBranchesByThreeWayOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorCommitRequiredException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFileModeRequiredException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidCommitException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidReplacementContentException,
      codeCommitErrorInvalidReplacementTypeException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidTargetBranchException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorMaximumConflictResolutionEntriesExceededException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMultipleConflictResolutionEntriesException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorReplacementContentRequiredException,
      codeCommitErrorReplacementTypeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const mergePullRequestByFastForwardOperation = () =>
  ({
    name: "MergePullRequestByFastForward",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergePullRequestByFastForward",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergePullRequestByFastForwardInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergePullRequestByFastForwardInput,
    output: Schemas_MergePullRequestByFastForwardOutput,
    errors: [
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestApprovalRulesNotSatisfiedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorReferenceDoesNotExistException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryNotAssociatedWithPullRequestException,
      codeCommitErrorTipOfSourceReferenceIsDifferentException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const mergePullRequestBySquashOperation = () =>
  ({
    name: "MergePullRequestBySquash",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergePullRequestBySquash",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergePullRequestBySquashInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergePullRequestBySquashInput,
    output: Schemas_MergePullRequestBySquashOutput,
    errors: [
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidReplacementContentException,
      codeCommitErrorInvalidReplacementTypeException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorMaximumConflictResolutionEntriesExceededException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMultipleConflictResolutionEntriesException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestApprovalRulesNotSatisfiedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorReplacementContentRequiredException,
      codeCommitErrorReplacementTypeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryNotAssociatedWithPullRequestException,
      codeCommitErrorTipOfSourceReferenceIsDifferentException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const mergePullRequestByThreeWayOperation = () =>
  ({
    name: "MergePullRequestByThreeWay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.MergePullRequestByThreeWay",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MergePullRequestByThreeWayInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MergePullRequestByThreeWayInput,
    output: Schemas_MergePullRequestByThreeWayOutput,
    errors: [
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorConcurrentReferenceUpdateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidConflictDetailLevelException,
      codeCommitErrorInvalidConflictResolutionException,
      codeCommitErrorInvalidConflictResolutionStrategyException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidReplacementContentException,
      codeCommitErrorInvalidReplacementTypeException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorManualMergeRequiredException,
      codeCommitErrorMaximumConflictResolutionEntriesExceededException,
      codeCommitErrorMaximumFileContentToLoadExceededException,
      codeCommitErrorMaximumItemsToCompareExceededException,
      codeCommitErrorMultipleConflictResolutionEntriesException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestApprovalRulesNotSatisfiedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorReplacementContentRequiredException,
      codeCommitErrorReplacementTypeRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryNotAssociatedWithPullRequestException,
      codeCommitErrorTipOfSourceReferenceIsDifferentException,
      codeCommitErrorTipsDivergenceExceededException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const overridePullRequestApprovalRulesOperation = () =>
  ({
    name: "OverridePullRequestApprovalRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.OverridePullRequestApprovalRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_OverridePullRequestApprovalRulesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_OverridePullRequestApprovalRulesInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidOverrideStatusException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRevisionIdException,
      codeCommitErrorOverrideAlreadySetException,
      codeCommitErrorOverrideStatusRequiredException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRevisionIdRequiredException,
      codeCommitErrorRevisionNotCurrentException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const postCommentForComparedCommitOperation = () =>
  ({
    name: "PostCommentForComparedCommit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PostCommentForComparedCommit",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: Schemas_PostCommentForComparedCommitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PostCommentForComparedCommitInput,
    output: Schemas_PostCommentForComparedCommitOutput,
    errors: [
      codeCommitErrorBeforeCommitIdAndAfterCommitIdAreSameException,
      codeCommitErrorClientRequestTokenRequiredException,
      codeCommitErrorCommentContentRequiredException,
      codeCommitErrorCommentContentSizeLimitExceededException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorIdempotencyParameterMismatchException,
      codeCommitErrorInvalidClientRequestTokenException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidFileLocationException,
      codeCommitErrorInvalidFilePositionException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRelativeFileVersionEnumException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPathDoesNotExistException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const postCommentForPullRequestOperation = () =>
  ({
    name: "PostCommentForPullRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PostCommentForPullRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: Schemas_PostCommentForPullRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PostCommentForPullRequestInput,
    output: Schemas_PostCommentForPullRequestOutput,
    errors: [
      codeCommitErrorBeforeCommitIdAndAfterCommitIdAreSameException,
      codeCommitErrorClientRequestTokenRequiredException,
      codeCommitErrorCommentContentRequiredException,
      codeCommitErrorCommentContentSizeLimitExceededException,
      codeCommitErrorCommitDoesNotExistException,
      codeCommitErrorCommitIdRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorIdempotencyParameterMismatchException,
      codeCommitErrorInvalidClientRequestTokenException,
      codeCommitErrorInvalidCommitIdException,
      codeCommitErrorInvalidFileLocationException,
      codeCommitErrorInvalidFilePositionException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRelativeFileVersionEnumException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorPathDoesNotExistException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryNotAssociatedWithPullRequestException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const postCommentReplyOperation = () =>
  ({
    name: "PostCommentReply",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PostCommentReply",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: Schemas_PostCommentReplyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PostCommentReplyInput,
    output: Schemas_PostCommentReplyOutput,
    errors: [
      codeCommitErrorClientRequestTokenRequiredException,
      codeCommitErrorCommentContentRequiredException,
      codeCommitErrorCommentContentSizeLimitExceededException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorIdempotencyParameterMismatchException,
      codeCommitErrorInvalidClientRequestTokenException,
      codeCommitErrorInvalidCommentIdException,
    ],
  }) as const;

const putCommentReactionOperation = () =>
  ({
    name: "PutCommentReaction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PutCommentReaction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutCommentReactionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutCommentReactionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorCommentDeletedException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorInvalidCommentIdException,
      codeCommitErrorInvalidReactionValueException,
      codeCommitErrorReactionLimitExceededException,
      codeCommitErrorReactionValueRequiredException,
    ],
  }) as const;

const putFileOperation = () =>
  ({
    name: "PutFile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PutFile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutFileInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutFileInput,
    output: Schemas_PutFileOutput,
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameIsTagNameException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorCommitMessageLengthExceededException,
      codeCommitErrorDirectoryNameConflictsWithFileNameException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorFileContentRequiredException,
      codeCommitErrorFileContentSizeLimitExceededException,
      codeCommitErrorFileNameConflictsWithDirectoryNameException,
      codeCommitErrorFilePathConflictsWithSubmodulePathException,
      codeCommitErrorFolderContentSizeLimitExceededException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidDeletionParameterException,
      codeCommitErrorInvalidEmailException,
      codeCommitErrorInvalidFileModeException,
      codeCommitErrorInvalidParentCommitIdException,
      codeCommitErrorInvalidPathException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorNameLengthExceededException,
      codeCommitErrorParentCommitDoesNotExistException,
      codeCommitErrorParentCommitIdOutdatedException,
      codeCommitErrorParentCommitIdRequiredException,
      codeCommitErrorPathRequiredException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorSameFileContentException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const putRepositoryTriggersOperation = () =>
  ({
    name: "PutRepositoryTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.PutRepositoryTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRepositoryTriggersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRepositoryTriggersInput,
    output: Schemas_PutRepositoryTriggersOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidRepositoryTriggerBranchNameException,
      codeCommitErrorInvalidRepositoryTriggerCustomDataException,
      codeCommitErrorInvalidRepositoryTriggerDestinationArnException,
      codeCommitErrorInvalidRepositoryTriggerEventsException,
      codeCommitErrorInvalidRepositoryTriggerNameException,
      codeCommitErrorInvalidRepositoryTriggerRegionException,
      codeCommitErrorMaximumBranchesExceededException,
      codeCommitErrorMaximumRepositoryTriggersExceededException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryTriggerBranchNameListRequiredException,
      codeCommitErrorRepositoryTriggerDestinationArnRequiredException,
      codeCommitErrorRepositoryTriggerEventsListRequiredException,
      codeCommitErrorRepositoryTriggerNameRequiredException,
      codeCommitErrorRepositoryTriggersListRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidResourceArnException,
      codeCommitErrorInvalidSystemTagUsageException,
      codeCommitErrorInvalidTagsMapException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorResourceArnRequiredException,
      codeCommitErrorTagPolicyException,
      codeCommitErrorTagsMapRequiredException,
      codeCommitErrorTooManyTagsException,
    ],
  }) as const;

const testRepositoryTriggersOperation = () =>
  ({
    name: "TestRepositoryTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.TestRepositoryTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestRepositoryTriggersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestRepositoryTriggersInput,
    output: Schemas_TestRepositoryTriggersOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidRepositoryTriggerBranchNameException,
      codeCommitErrorInvalidRepositoryTriggerCustomDataException,
      codeCommitErrorInvalidRepositoryTriggerDestinationArnException,
      codeCommitErrorInvalidRepositoryTriggerEventsException,
      codeCommitErrorInvalidRepositoryTriggerNameException,
      codeCommitErrorInvalidRepositoryTriggerRegionException,
      codeCommitErrorMaximumBranchesExceededException,
      codeCommitErrorMaximumRepositoryTriggersExceededException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorRepositoryTriggerBranchNameListRequiredException,
      codeCommitErrorRepositoryTriggerDestinationArnRequiredException,
      codeCommitErrorRepositoryTriggerEventsListRequiredException,
      codeCommitErrorRepositoryTriggerNameRequiredException,
      codeCommitErrorRepositoryTriggersListRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorInvalidResourceArnException,
      codeCommitErrorInvalidSystemTagUsageException,
      codeCommitErrorInvalidTagKeysListException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorResourceArnRequiredException,
      codeCommitErrorTagKeysListRequiredException,
      codeCommitErrorTagPolicyException,
      codeCommitErrorTooManyTagsException,
    ],
  }) as const;

const updateApprovalRuleTemplateContentOperation = () =>
  ({
    name: "UpdateApprovalRuleTemplateContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateApprovalRuleTemplateContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApprovalRuleTemplateContentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApprovalRuleTemplateContentInput,
    output: Schemas_UpdateApprovalRuleTemplateContentOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateContentRequiredException,
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateContentException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
      codeCommitErrorInvalidRuleContentSha256Exception,
    ],
  }) as const;

const updateApprovalRuleTemplateDescriptionOperation = () =>
  ({
    name: "UpdateApprovalRuleTemplateDescription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.UpdateApprovalRuleTemplateDescription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApprovalRuleTemplateDescriptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApprovalRuleTemplateDescriptionInput,
    output: Schemas_UpdateApprovalRuleTemplateDescriptionOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateDescriptionException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
    ],
  }) as const;

const updateApprovalRuleTemplateNameOperation = () =>
  ({
    name: "UpdateApprovalRuleTemplateName",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateApprovalRuleTemplateName",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApprovalRuleTemplateNameInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApprovalRuleTemplateNameInput,
    output: Schemas_UpdateApprovalRuleTemplateNameOutput,
    errors: [
      codeCommitErrorApprovalRuleTemplateDoesNotExistException,
      codeCommitErrorApprovalRuleTemplateNameAlreadyExistsException,
      codeCommitErrorApprovalRuleTemplateNameRequiredException,
      codeCommitErrorInvalidApprovalRuleTemplateNameException,
    ],
  }) as const;

const updateCommentOperation = () =>
  ({
    name: "UpdateComment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateComment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCommentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCommentInput,
    output: Schemas_UpdateCommentOutput,
    errors: [
      codeCommitErrorCommentContentRequiredException,
      codeCommitErrorCommentContentSizeLimitExceededException,
      codeCommitErrorCommentDeletedException,
      codeCommitErrorCommentDoesNotExistException,
      codeCommitErrorCommentIdRequiredException,
      codeCommitErrorCommentNotCreatedByCallerException,
      codeCommitErrorInvalidCommentIdException,
    ],
  }) as const;

const updateDefaultBranchOperation = () =>
  ({
    name: "UpdateDefaultBranch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateDefaultBranch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDefaultBranchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDefaultBranchInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorBranchDoesNotExistException,
      codeCommitErrorBranchNameRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidBranchNameException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updatePullRequestApprovalRuleContentOperation = () =>
  ({
    name: "UpdatePullRequestApprovalRuleContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeCommit_20150413.UpdatePullRequestApprovalRuleContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePullRequestApprovalRuleContentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePullRequestApprovalRuleContentInput,
    output: Schemas_UpdatePullRequestApprovalRuleContentOutput,
    errors: [
      codeCommitErrorApprovalRuleContentRequiredException,
      codeCommitErrorApprovalRuleDoesNotExistException,
      codeCommitErrorApprovalRuleNameRequiredException,
      codeCommitErrorCannotModifyApprovalRuleFromTemplateException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalRuleContentException,
      codeCommitErrorInvalidApprovalRuleNameException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRuleContentSha256Exception,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updatePullRequestApprovalStateOperation = () =>
  ({
    name: "UpdatePullRequestApprovalState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdatePullRequestApprovalState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePullRequestApprovalStateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePullRequestApprovalStateInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorApprovalStateRequiredException,
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidApprovalStateException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidRevisionIdException,
      codeCommitErrorMaximumNumberOfApprovalsExceededException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestCannotBeApprovedByAuthorException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorRevisionIdRequiredException,
      codeCommitErrorRevisionNotCurrentException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updatePullRequestDescriptionOperation = () =>
  ({
    name: "UpdatePullRequestDescription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdatePullRequestDescription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePullRequestDescriptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePullRequestDescriptionInput,
    output: Schemas_UpdatePullRequestDescriptionOutput,
    errors: [
      codeCommitErrorInvalidDescriptionException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
    ],
  }) as const;

const updatePullRequestStatusOperation = () =>
  ({
    name: "UpdatePullRequestStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdatePullRequestStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePullRequestStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePullRequestStatusInput,
    output: Schemas_UpdatePullRequestStatusOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidPullRequestStatusException,
      codeCommitErrorInvalidPullRequestStatusUpdateException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorPullRequestStatusRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updatePullRequestTitleOperation = () =>
  ({
    name: "UpdatePullRequestTitle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdatePullRequestTitle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePullRequestTitleInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePullRequestTitleInput,
    output: Schemas_UpdatePullRequestTitleOutput,
    errors: [
      codeCommitErrorInvalidPullRequestIdException,
      codeCommitErrorInvalidTitleException,
      codeCommitErrorPullRequestAlreadyClosedException,
      codeCommitErrorPullRequestDoesNotExistException,
      codeCommitErrorPullRequestIdRequiredException,
      codeCommitErrorTitleRequiredException,
    ],
  }) as const;

const updateRepositoryDescriptionOperation = () =>
  ({
    name: "UpdateRepositoryDescription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateRepositoryDescription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRepositoryDescriptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRepositoryDescriptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryDescriptionException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updateRepositoryEncryptionKeyOperation = () =>
  ({
    name: "UpdateRepositoryEncryptionKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateRepositoryEncryptionKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRepositoryEncryptionKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRepositoryEncryptionKeyInput,
    output: Schemas_UpdateRepositoryEncryptionKeyOutput,
    errors: [
      codeCommitErrorEncryptionKeyAccessDeniedException,
      codeCommitErrorEncryptionKeyDisabledException,
      codeCommitErrorEncryptionKeyInvalidIdException,
      codeCommitErrorEncryptionKeyInvalidUsageException,
      codeCommitErrorEncryptionKeyNotFoundException,
      codeCommitErrorEncryptionKeyRequiredException,
      codeCommitErrorEncryptionKeyUnavailableException,
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameRequiredException,
      codeCommitErrorEncryptionIntegrityChecksFailedException,
    ],
  }) as const;

const updateRepositoryNameOperation = () =>
  ({
    name: "UpdateRepositoryName",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeCommit_20150413.UpdateRepositoryName",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRepositoryNameInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRepositoryNameInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeCommitErrorInvalidRepositoryNameException,
      codeCommitErrorRepositoryDoesNotExistException,
      codeCommitErrorRepositoryNameExistsException,
      codeCommitErrorRepositoryNameRequiredException,
    ],
  }) as const;

/** Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository. Success means AWS accepted the request. */
export const makeAssociateApprovalRuleTemplateWithRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      associateApprovalRuleTemplateWithRepositoryOperation(),
    ),
  );

/** Creates an association between an approval rule template and one or more specified repositories. */
export const makeBatchAssociateApprovalRuleTemplateWithRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      batchAssociateApprovalRuleTemplateWithRepositoriesOperation(),
    ),
  );

/** Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. */
export const makeBatchDescribeMergeConflicts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      batchDescribeMergeConflictsOperation(),
    ),
  );

/** Removes the association between an approval rule template and one or more specified repositories. */
export const makeBatchDisassociateApprovalRuleTemplateFromRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      batchDisassociateApprovalRuleTemplateFromRepositoriesOperation(),
    ),
  );

/** Returns information about the contents of one or more commits in a repository. */
export const makeBatchGetCommits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(batchGetCommitsOperation()),
  );

/** Returns information about one or more repositories. */
export const makeBatchGetRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(batchGetRepositoriesOperation()),
  );

/** Creates a template for approval rules that can then be associated with one or more repositories in your Amazon Web Services account. When you associate a template with a repository, CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see AssociateApprovalRuleTemplateWithRepository. */
export const makeCreateApprovalRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(createApprovalRuleTemplateOperation()),
  );

/** Creates a branch in a repository and points the branch to a commit. Success means AWS accepted the request. */
export const makeCreateBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(createBranchOperation()),
  );

/** Creates a commit for a repository on the tip of a specified branch. */
export const makeCreateCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(createCommitOperation()),
  );

/** Creates a pull request in the specified repository. */
export const makeCreatePullRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(createPullRequestOperation()),
  );

/** Creates an approval rule for a pull request. */
export const makeCreatePullRequestApprovalRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      createPullRequestApprovalRuleOperation(),
    ),
  );

/** Creates a new, empty repository. */
export const makeCreateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(createRepositoryOperation()),
  );

/** Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit. */
export const makeCreateUnreferencedMergeCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      createUnreferencedMergeCommitOperation(),
    ),
  );

/** Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template. */
export const makeDeleteApprovalRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(deleteApprovalRuleTemplateOperation()),
  );

/** Deletes a branch from a repository, unless that branch is the default branch for the repository. */
export const makeDeleteBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(deleteBranchOperation()),
  );

/** Deletes the content of a comment made on a change, file, or commit in a repository. */
export const makeDeleteCommentContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(deleteCommentContentOperation()),
  );

/** Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion. */
export const makeDeleteFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(deleteFileOperation()),
  );

/** Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request. */
export const makeDeletePullRequestApprovalRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      deletePullRequestApprovalRuleOperation(),
    ),
  );

/** Deletes a repository. If a specified repository was already deleted, a null repository ID is returned. */
export const makeDeleteRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(deleteRepositoryOperation()),
  );

/** Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown. This call returns one page. Use describeMergeConflictsPages to read subsequent pages. */
export const makeDescribeMergeConflicts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(describeMergeConflictsOperation()),
  );

/** Returns information about one or more pull request events. This call returns one page. Use describePullRequestEventsPages to read subsequent pages. */
export const makeDescribePullRequestEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(describePullRequestEventsOperation()),
  );

/** Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association. Success means AWS accepted the request. */
export const makeDisassociateApprovalRuleTemplateFromRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      disassociateApprovalRuleTemplateFromRepositoryOperation(),
    ),
  );

/** Evaluates whether a pull request has met all the conditions specified in its associated approval rules. */
export const makeEvaluatePullRequestApprovalRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      evaluatePullRequestApprovalRulesOperation(),
    ),
  );

/** Returns information about a specified approval rule template. */
export const makeGetApprovalRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getApprovalRuleTemplateOperation()),
  );

/** Returns the base-64 encoded content of an individual blob in a repository. */
export const makeGetBlob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getBlobOperation()),
  );

/** Returns a structured, line-level diff between two blob versions in a repository. The diff is returned as an ordered list of hunks, where each hunk represents a contiguous run of changed lines together with any surrounding unchanged context lines. This call returns one page. Use getBlobDifferencesPages to read subsequent pages. */
export const makeGetBlobDifferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getBlobDifferencesOperation()),
  );

/** Returns information about a repository branch, including its name and the last commit ID. */
export const makeGetBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getBranchOperation()),
  );

/** Returns the content of a comment made on a change, file, or commit in a repository. */
export const makeGetComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getCommentOperation()),
  );

/** Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count. This call returns one page. Use getCommentReactionsPages to read subsequent pages. */
export const makeGetCommentReactions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getCommentReactionsOperation()),
  );

/** Returns information about comments made on the comparison between two commits. This call returns one page. Use getCommentsForComparedCommitPages to read subsequent pages. */
export const makeGetCommentsForComparedCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      getCommentsForComparedCommitOperation(),
    ),
  );

/** Returns comments made on a pull request. This call returns one page. Use getCommentsForPullRequestPages to read subsequent pages. */
export const makeGetCommentsForPullRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getCommentsForPullRequestOperation()),
  );

/** Returns information about a commit, including commit message and committer information. */
export const makeGetCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getCommitOperation()),
  );

/** Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path. This call returns one page. Use getDifferencesPages to read subsequent pages. */
export const makeGetDifferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getDifferencesOperation()),
  );

/** Returns the base-64 encoded contents of a specified file and its metadata. */
export const makeGetFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getFileOperation()),
  );

/** Returns the contents of a specified folder in a repository. */
export const makeGetFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getFolderOperation()),
  );

/** Returns information about a specified merge commit. */
export const makeGetMergeCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getMergeCommitOperation()),
  );

/** Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository. This call returns one page. Use getMergeConflictsPages to read subsequent pages. */
export const makeGetMergeConflicts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getMergeConflictsOperation()),
  );

/** Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts. */
export const makeGetMergeOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getMergeOptionsOperation()),
  );

/** Gets information about a pull request in a specified repository. */
export const makeGetPullRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getPullRequestOperation()),
  );

/** Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them. */
export const makeGetPullRequestApprovalStates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      getPullRequestApprovalStatesOperation(),
    ),
  );

/** Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request. */
export const makeGetPullRequestOverrideState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      getPullRequestOverrideStateOperation(),
    ),
  );

/** Returns information about a repository. */
export const makeGetRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getRepositoryOperation()),
  );

/** Gets information about triggers configured for a repository. */
export const makeGetRepositoryTriggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(getRepositoryTriggersOperation()),
  );

/** Lists all approval rule templates in the specified Amazon Web Services Region in your Amazon Web Services account. If an Amazon Web Services Region is not specified, the Amazon Web Services Region where you are signed in is used. This call returns one page. Use listApprovalRuleTemplatesPages to read subsequent pages. */
export const makeListApprovalRuleTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listApprovalRuleTemplatesOperation()),
  );

/** Lists all approval rule templates that are associated with a specified repository. This call returns one page. Use listAssociatedApprovalRuleTemplatesForRepositoryPages to read subsequent pages. */
export const makeListAssociatedApprovalRuleTemplatesForRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      listAssociatedApprovalRuleTemplatesForRepositoryOperation(),
    ),
  );

/** Gets information about one or more branches in a repository. This call returns one page. Use listBranchesPages to read subsequent pages. */
export const makeListBranches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listBranchesOperation()),
  );

/** Retrieves a list of commits and changes to a specified file. This call returns one page. Use listFileCommitHistoryPages to read subsequent pages. */
export const makeListFileCommitHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listFileCommitHistoryOperation()),
  );

/** Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN. This call returns one page. Use listPullRequestsPages to read subsequent pages. */
export const makeListPullRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listPullRequestsOperation()),
  );

/** Gets information about one or more repositories. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
export const makeListRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listRepositoriesOperation()),
  );

/** Lists all repositories associated with the specified approval rule template. This call returns one page. Use listRepositoriesForApprovalRuleTemplatePages to read subsequent pages. */
export const makeListRepositoriesForApprovalRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      listRepositoriesForApprovalRuleTemplateOperation(),
    ),
  );

/** Gets information about Amazon Web Servicestags for a specified Amazon Resource Name (ARN) in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(listTagsForResourceOperation()),
  );

/** Merges two branches using the fast-forward merge strategy. */
export const makeMergeBranchesByFastForward = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(mergeBranchesByFastForwardOperation()),
  );

/** Merges two branches using the squash merge strategy. */
export const makeMergeBranchesBySquash = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(mergeBranchesBySquashOperation()),
  );

/** Merges two specified branches using the three-way merge strategy. */
export const makeMergeBranchesByThreeWay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(mergeBranchesByThreeWayOperation()),
  );

/** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request. */
export const makeMergePullRequestByFastForward = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      mergePullRequestByFastForwardOperation(),
    ),
  );

/** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request. */
export const makeMergePullRequestBySquash = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(mergePullRequestBySquashOperation()),
  );

/** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request. */
export const makeMergePullRequestByThreeWay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(mergePullRequestByThreeWayOperation()),
  );

/** Sets aside (overrides) all approval rule requirements for a specified pull request. Success means AWS accepted the request. */
export const makeOverridePullRequestApprovalRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      overridePullRequestApprovalRulesOperation(),
    ),
  );

/** Posts a comment on the comparison between two commits. */
export const makePostCommentForComparedCommit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      postCommentForComparedCommitOperation(),
    ),
  );

/** Posts a comment on a pull request. */
export const makePostCommentForPullRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(postCommentForPullRequestOperation()),
  );

/** Posts a comment in reply to an existing comment on a comparison between commits or a pull request. */
export const makePostCommentReply = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(postCommentReplyOperation()),
  );

/** Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user. Success means AWS accepted the request. */
export const makePutCommentReaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(putCommentReactionOperation()),
  );

/** Adds or updates a file in a branch in an CodeCommit repository, and generates a commit for the addition in the specified branch. */
export const makePutFile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(putFileOperation()),
  );

/** Replaces all triggers for a repository. Used to create or delete triggers. */
export const makePutRepositoryTriggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(putRepositoryTriggersOperation()),
  );

/** Adds or updates tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(tagResourceOperation()),
  );

/** Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated. */
export const makeTestRepositoryTriggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(testRepositoryTriggersOperation()),
  );

/** Removes tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(untagResourceOperation()),
  );

/** Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined. */
export const makeUpdateApprovalRuleTemplateContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updateApprovalRuleTemplateContentOperation(),
    ),
  );

/** Updates the description for a specified approval rule template. */
export const makeUpdateApprovalRuleTemplateDescription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updateApprovalRuleTemplateDescriptionOperation(),
    ),
  );

/** Updates the name of a specified approval rule template. */
export const makeUpdateApprovalRuleTemplateName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updateApprovalRuleTemplateNameOperation(),
    ),
  );

/** Replaces the contents of a comment. */
export const makeUpdateComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(updateCommentOperation()),
  );

/** Sets or changes the default branch name for the specified repository. Success means AWS accepted the request. */
export const makeUpdateDefaultBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(updateDefaultBranchOperation()),
  );

/** Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. */
export const makeUpdatePullRequestApprovalRuleContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updatePullRequestApprovalRuleContentOperation(),
    ),
  );

/** Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made. Success means AWS accepted the request. */
export const makeUpdatePullRequestApprovalState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updatePullRequestApprovalStateOperation(),
    ),
  );

/** Replaces the contents of the description of a pull request. */
export const makeUpdatePullRequestDescription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updatePullRequestDescriptionOperation(),
    ),
  );

/** Updates the status of a pull request. */
export const makeUpdatePullRequestStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(updatePullRequestStatusOperation()),
  );

/** Replaces the title of a pull request. */
export const makeUpdatePullRequestTitle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(updatePullRequestTitleOperation()),
  );

/** Sets or changes the comment or description for a repository. Success means AWS accepted the request. */
export const makeUpdateRepositoryDescription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updateRepositoryDescriptionOperation(),
    ),
  );

/** Updates the Key Management Service encryption key used to encrypt and decrypt a CodeCommit repository. */
export const makeUpdateRepositoryEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(
      updateRepositoryEncryptionKeyOperation(),
    ),
  );

/** Renames a repository. The repository name must be unique across the calling Amazon Web Services account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see Quotas in the CodeCommit User Guide. Success means AWS accepted the request. */
export const makeUpdateRepositoryName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCommitService)(updateRepositoryNameOperation()),
  );

/** The makeCodeCommitClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeCommitClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeCommitService);
    const bindOperationPages = aws.bindOperationPages(codeCommitService);
    const describeMergeConflictsOperationDefinition =
      describeMergeConflictsOperation();
    const describePullRequestEventsOperationDefinition =
      describePullRequestEventsOperation();
    const getBlobDifferencesOperationDefinition = getBlobDifferencesOperation();
    const getCommentReactionsOperationDefinition =
      getCommentReactionsOperation();
    const getCommentsForComparedCommitOperationDefinition =
      getCommentsForComparedCommitOperation();
    const getCommentsForPullRequestOperationDefinition =
      getCommentsForPullRequestOperation();
    const getDifferencesOperationDefinition = getDifferencesOperation();
    const getMergeConflictsOperationDefinition = getMergeConflictsOperation();
    const listApprovalRuleTemplatesOperationDefinition =
      listApprovalRuleTemplatesOperation();
    const listAssociatedApprovalRuleTemplatesForRepositoryOperationDefinition =
      listAssociatedApprovalRuleTemplatesForRepositoryOperation();
    const listBranchesOperationDefinition = listBranchesOperation();
    const listFileCommitHistoryOperationDefinition =
      listFileCommitHistoryOperation();
    const listPullRequestsOperationDefinition = listPullRequestsOperation();
    const listRepositoriesOperationDefinition = listRepositoriesOperation();
    const listRepositoriesForApprovalRuleTemplateOperationDefinition =
      listRepositoriesForApprovalRuleTemplateOperation();
    return {
      /** Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository. Success means AWS accepted the request. */
      associateApprovalRuleTemplateWithRepository: bindOperation(
        associateApprovalRuleTemplateWithRepositoryOperation(),
      ),
      /** Creates an association between an approval rule template and one or more specified repositories. */
      batchAssociateApprovalRuleTemplateWithRepositories: bindOperation(
        batchAssociateApprovalRuleTemplateWithRepositoriesOperation(),
      ),
      /** Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. */
      batchDescribeMergeConflicts: bindOperation(
        batchDescribeMergeConflictsOperation(),
      ),
      /** Removes the association between an approval rule template and one or more specified repositories. */
      batchDisassociateApprovalRuleTemplateFromRepositories: bindOperation(
        batchDisassociateApprovalRuleTemplateFromRepositoriesOperation(),
      ),
      /** Returns information about the contents of one or more commits in a repository. */
      batchGetCommits: bindOperation(batchGetCommitsOperation()),
      /** Returns information about one or more repositories. */
      batchGetRepositories: bindOperation(batchGetRepositoriesOperation()),
      /** Creates a template for approval rules that can then be associated with one or more repositories in your Amazon Web Services account. When you associate a template with a repository, CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see AssociateApprovalRuleTemplateWithRepository. */
      createApprovalRuleTemplate: bindOperation(
        createApprovalRuleTemplateOperation(),
      ),
      /** Creates a branch in a repository and points the branch to a commit. Success means AWS accepted the request. */
      createBranch: bindOperation(createBranchOperation()),
      /** Creates a commit for a repository on the tip of a specified branch. */
      createCommit: bindOperation(createCommitOperation()),
      /** Creates a pull request in the specified repository. */
      createPullRequest: bindOperation(createPullRequestOperation()),
      /** Creates an approval rule for a pull request. */
      createPullRequestApprovalRule: bindOperation(
        createPullRequestApprovalRuleOperation(),
      ),
      /** Creates a new, empty repository. */
      createRepository: bindOperation(createRepositoryOperation()),
      /** Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit. */
      createUnreferencedMergeCommit: bindOperation(
        createUnreferencedMergeCommitOperation(),
      ),
      /** Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template. */
      deleteApprovalRuleTemplate: bindOperation(
        deleteApprovalRuleTemplateOperation(),
      ),
      /** Deletes a branch from a repository, unless that branch is the default branch for the repository. */
      deleteBranch: bindOperation(deleteBranchOperation()),
      /** Deletes the content of a comment made on a change, file, or commit in a repository. */
      deleteCommentContent: bindOperation(deleteCommentContentOperation()),
      /** Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion. */
      deleteFile: bindOperation(deleteFileOperation()),
      /** Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request. */
      deletePullRequestApprovalRule: bindOperation(
        deletePullRequestApprovalRuleOperation(),
      ),
      /** Deletes a repository. If a specified repository was already deleted, a null repository ID is returned. */
      deleteRepository: bindOperation(deleteRepositoryOperation()),
      /** Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown. This call returns one page. Use describeMergeConflictsPages to read subsequent pages. */
      describeMergeConflicts: bindOperation(
        describeMergeConflictsOperationDefinition,
      ),
      /** Returns information about one or more pull request events. This call returns one page. Use describePullRequestEventsPages to read subsequent pages. */
      describePullRequestEvents: bindOperation(
        describePullRequestEventsOperationDefinition,
      ),
      /** Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association. Success means AWS accepted the request. */
      disassociateApprovalRuleTemplateFromRepository: bindOperation(
        disassociateApprovalRuleTemplateFromRepositoryOperation(),
      ),
      /** Evaluates whether a pull request has met all the conditions specified in its associated approval rules. */
      evaluatePullRequestApprovalRules: bindOperation(
        evaluatePullRequestApprovalRulesOperation(),
      ),
      /** Returns information about a specified approval rule template. */
      getApprovalRuleTemplate: bindOperation(
        getApprovalRuleTemplateOperation(),
      ),
      /** Returns the base-64 encoded content of an individual blob in a repository. */
      getBlob: bindOperation(getBlobOperation()),
      /** Returns a structured, line-level diff between two blob versions in a repository. The diff is returned as an ordered list of hunks, where each hunk represents a contiguous run of changed lines together with any surrounding unchanged context lines. This call returns one page. Use getBlobDifferencesPages to read subsequent pages. */
      getBlobDifferences: bindOperation(getBlobDifferencesOperationDefinition),
      /** Returns information about a repository branch, including its name and the last commit ID. */
      getBranch: bindOperation(getBranchOperation()),
      /** Returns the content of a comment made on a change, file, or commit in a repository. */
      getComment: bindOperation(getCommentOperation()),
      /** Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count. This call returns one page. Use getCommentReactionsPages to read subsequent pages. */
      getCommentReactions: bindOperation(
        getCommentReactionsOperationDefinition,
      ),
      /** Returns information about comments made on the comparison between two commits. This call returns one page. Use getCommentsForComparedCommitPages to read subsequent pages. */
      getCommentsForComparedCommit: bindOperation(
        getCommentsForComparedCommitOperationDefinition,
      ),
      /** Returns comments made on a pull request. This call returns one page. Use getCommentsForPullRequestPages to read subsequent pages. */
      getCommentsForPullRequest: bindOperation(
        getCommentsForPullRequestOperationDefinition,
      ),
      /** Returns information about a commit, including commit message and committer information. */
      getCommit: bindOperation(getCommitOperation()),
      /** Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path. This call returns one page. Use getDifferencesPages to read subsequent pages. */
      getDifferences: bindOperation(getDifferencesOperationDefinition),
      /** Returns the base-64 encoded contents of a specified file and its metadata. */
      getFile: bindOperation(getFileOperation()),
      /** Returns the contents of a specified folder in a repository. */
      getFolder: bindOperation(getFolderOperation()),
      /** Returns information about a specified merge commit. */
      getMergeCommit: bindOperation(getMergeCommitOperation()),
      /** Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository. This call returns one page. Use getMergeConflictsPages to read subsequent pages. */
      getMergeConflicts: bindOperation(getMergeConflictsOperationDefinition),
      /** Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts. */
      getMergeOptions: bindOperation(getMergeOptionsOperation()),
      /** Gets information about a pull request in a specified repository. */
      getPullRequest: bindOperation(getPullRequestOperation()),
      /** Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them. */
      getPullRequestApprovalStates: bindOperation(
        getPullRequestApprovalStatesOperation(),
      ),
      /** Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request. */
      getPullRequestOverrideState: bindOperation(
        getPullRequestOverrideStateOperation(),
      ),
      /** Returns information about a repository. */
      getRepository: bindOperation(getRepositoryOperation()),
      /** Gets information about triggers configured for a repository. */
      getRepositoryTriggers: bindOperation(getRepositoryTriggersOperation()),
      /** Lists all approval rule templates in the specified Amazon Web Services Region in your Amazon Web Services account. If an Amazon Web Services Region is not specified, the Amazon Web Services Region where you are signed in is used. This call returns one page. Use listApprovalRuleTemplatesPages to read subsequent pages. */
      listApprovalRuleTemplates: bindOperation(
        listApprovalRuleTemplatesOperationDefinition,
      ),
      /** Lists all approval rule templates that are associated with a specified repository. This call returns one page. Use listAssociatedApprovalRuleTemplatesForRepositoryPages to read subsequent pages. */
      listAssociatedApprovalRuleTemplatesForRepository: bindOperation(
        listAssociatedApprovalRuleTemplatesForRepositoryOperationDefinition,
      ),
      /** Gets information about one or more branches in a repository. This call returns one page. Use listBranchesPages to read subsequent pages. */
      listBranches: bindOperation(listBranchesOperationDefinition),
      /** Retrieves a list of commits and changes to a specified file. This call returns one page. Use listFileCommitHistoryPages to read subsequent pages. */
      listFileCommitHistory: bindOperation(
        listFileCommitHistoryOperationDefinition,
      ),
      /** Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN. This call returns one page. Use listPullRequestsPages to read subsequent pages. */
      listPullRequests: bindOperation(listPullRequestsOperationDefinition),
      /** Gets information about one or more repositories. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
      listRepositories: bindOperation(listRepositoriesOperationDefinition),
      /** Lists all repositories associated with the specified approval rule template. This call returns one page. Use listRepositoriesForApprovalRuleTemplatePages to read subsequent pages. */
      listRepositoriesForApprovalRuleTemplate: bindOperation(
        listRepositoriesForApprovalRuleTemplateOperationDefinition,
      ),
      /** Gets information about Amazon Web Servicestags for a specified Amazon Resource Name (ARN) in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Merges two branches using the fast-forward merge strategy. */
      mergeBranchesByFastForward: bindOperation(
        mergeBranchesByFastForwardOperation(),
      ),
      /** Merges two branches using the squash merge strategy. */
      mergeBranchesBySquash: bindOperation(mergeBranchesBySquashOperation()),
      /** Merges two specified branches using the three-way merge strategy. */
      mergeBranchesByThreeWay: bindOperation(
        mergeBranchesByThreeWayOperation(),
      ),
      /** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request. */
      mergePullRequestByFastForward: bindOperation(
        mergePullRequestByFastForwardOperation(),
      ),
      /** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request. */
      mergePullRequestBySquash: bindOperation(
        mergePullRequestBySquashOperation(),
      ),
      /** Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request. */
      mergePullRequestByThreeWay: bindOperation(
        mergePullRequestByThreeWayOperation(),
      ),
      /** Sets aside (overrides) all approval rule requirements for a specified pull request. Success means AWS accepted the request. */
      overridePullRequestApprovalRules: bindOperation(
        overridePullRequestApprovalRulesOperation(),
      ),
      /** Posts a comment on the comparison between two commits. */
      postCommentForComparedCommit: bindOperation(
        postCommentForComparedCommitOperation(),
      ),
      /** Posts a comment on a pull request. */
      postCommentForPullRequest: bindOperation(
        postCommentForPullRequestOperation(),
      ),
      /** Posts a comment in reply to an existing comment on a comparison between commits or a pull request. */
      postCommentReply: bindOperation(postCommentReplyOperation()),
      /** Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user. Success means AWS accepted the request. */
      putCommentReaction: bindOperation(putCommentReactionOperation()),
      /** Adds or updates a file in a branch in an CodeCommit repository, and generates a commit for the addition in the specified branch. */
      putFile: bindOperation(putFileOperation()),
      /** Replaces all triggers for a repository. Used to create or delete triggers. */
      putRepositoryTriggers: bindOperation(putRepositoryTriggersOperation()),
      /** Adds or updates tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated. */
      testRepositoryTriggers: bindOperation(testRepositoryTriggersOperation()),
      /** Removes tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined. */
      updateApprovalRuleTemplateContent: bindOperation(
        updateApprovalRuleTemplateContentOperation(),
      ),
      /** Updates the description for a specified approval rule template. */
      updateApprovalRuleTemplateDescription: bindOperation(
        updateApprovalRuleTemplateDescriptionOperation(),
      ),
      /** Updates the name of a specified approval rule template. */
      updateApprovalRuleTemplateName: bindOperation(
        updateApprovalRuleTemplateNameOperation(),
      ),
      /** Replaces the contents of a comment. */
      updateComment: bindOperation(updateCommentOperation()),
      /** Sets or changes the default branch name for the specified repository. Success means AWS accepted the request. */
      updateDefaultBranch: bindOperation(updateDefaultBranchOperation()),
      /** Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. */
      updatePullRequestApprovalRuleContent: bindOperation(
        updatePullRequestApprovalRuleContentOperation(),
      ),
      /** Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made. Success means AWS accepted the request. */
      updatePullRequestApprovalState: bindOperation(
        updatePullRequestApprovalStateOperation(),
      ),
      /** Replaces the contents of the description of a pull request. */
      updatePullRequestDescription: bindOperation(
        updatePullRequestDescriptionOperation(),
      ),
      /** Updates the status of a pull request. */
      updatePullRequestStatus: bindOperation(
        updatePullRequestStatusOperation(),
      ),
      /** Replaces the title of a pull request. */
      updatePullRequestTitle: bindOperation(updatePullRequestTitleOperation()),
      /** Sets or changes the comment or description for a repository. Success means AWS accepted the request. */
      updateRepositoryDescription: bindOperation(
        updateRepositoryDescriptionOperation(),
      ),
      /** Updates the Key Management Service encryption key used to encrypt and decrypt a CodeCommit repository. */
      updateRepositoryEncryptionKey: bindOperation(
        updateRepositoryEncryptionKeyOperation(),
      ),
      /** Renames a repository. The repository name must be unique across the calling Amazon Web Services account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see Quotas in the CodeCommit User Guide. Success means AWS accepted the request. */
      updateRepositoryName: bindOperation(updateRepositoryNameOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMergeConflictsPages: bindOperationPages(
        describeMergeConflictsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePullRequestEventsPages: bindOperationPages(
        describePullRequestEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBlobDifferencesPages: bindOperationPages(
        getBlobDifferencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCommentReactionsPages: bindOperationPages(
        getCommentReactionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCommentsForComparedCommitPages: bindOperationPages(
        getCommentsForComparedCommitOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCommentsForPullRequestPages: bindOperationPages(
        getCommentsForPullRequestOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDifferencesPages: bindOperationPages(
        getDifferencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getMergeConflictsPages: bindOperationPages(
        getMergeConflictsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApprovalRuleTemplatesPages: bindOperationPages(
        listApprovalRuleTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedApprovalRuleTemplatesForRepositoryPages: bindOperationPages(
        listAssociatedApprovalRuleTemplatesForRepositoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBranchesPages: bindOperationPages(listBranchesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFileCommitHistoryPages: bindOperationPages(
        listFileCommitHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPullRequestsPages: bindOperationPages(
        listPullRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoriesPages: bindOperationPages(
        listRepositoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoriesForApprovalRuleTemplatePages: bindOperationPages(
        listRepositoriesForApprovalRuleTemplateOperationDefinition,
      ),
    };
  },
);
