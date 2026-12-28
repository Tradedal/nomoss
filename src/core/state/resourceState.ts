import { Schema } from "effect";
import { type ResourceNode, ResourceNodeSchema } from "../resource/model.js";

/**
 * The ResourceFailureSchema schema keeps an unfinished operation diagnosable
 * when logs from the original process are unavailable. A later run can report
 * the saved failure before attempting recovery.
 */
export const ResourceFailureSchema = Schema.Struct({
  errorTag: Schema.optional(Schema.NonEmptyString),
  message: Schema.String,
  occurredAt: Schema.NonEmptyString,
});

/**
 * When a create reply is lost, a retry needs the original token and its age
 * to determine whether replay is still possible. It compares the fingerprint
 * before resending so a change of request or provider scope leaves the
 * original attempt intact. The record contains neither credentials nor the
 * resolved request.
 */
export const ResourceCreateAttemptSchema = Schema.Struct({
  token: Schema.NonEmptyString,
  fingerprint: Schema.NonEmptyString,
  startedAt: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  receipt: Schema.optionalKey(Schema.JsonObject),
});

export type ResourceCreateAttempt = typeof ResourceCreateAttemptSchema.Type;

/**
 * An interrupted create can be eligible for removal before its outputs are
 * ready for dependents: removal needs the saved provider ID, and dependents
 * need confirmation. An interrupted update can already have added entries
 * at the provider. If removal fails, the saved update request lets the next
 * run find those entries. The stack keeps a completed removal on record
 * until it commits the operation so a retry can skip it.
 */
export const ResourceStateSchema = Schema.Union([
  Schema.TaggedStruct("Creating", {
    node: ResourceNodeSchema,
    submitted: Schema.optionalKey(Schema.Literal(true)),
    unsubmitted: Schema.optionalKey(Schema.Literal(true)),
    attempt: Schema.optionalKey(ResourceCreateAttemptSchema),
    startedAt: Schema.NonEmptyString,
    lastFailure: Schema.optional(ResourceFailureSchema),
  }),
  Schema.TaggedStruct("Created", {
    node: ResourceNodeSchema,
    completedAt: Schema.NonEmptyString,
  }),
  Schema.TaggedStruct("Updating", {
    node: ResourceNodeSchema,
    previous: ResourceNodeSchema,
    startedAt: Schema.NonEmptyString,
    lastFailure: Schema.optional(ResourceFailureSchema),
  }),
  Schema.TaggedStruct("Updated", {
    node: ResourceNodeSchema,
    completedAt: Schema.NonEmptyString,
  }),
  Schema.TaggedStruct("Deleting", {
    node: ResourceNodeSchema,
    pendingUpdate: Schema.optional(ResourceNodeSchema),
    checkpoint: Schema.optional(Schema.JsonObject),
    startedAt: Schema.NonEmptyString,
    lastFailure: Schema.optional(ResourceFailureSchema),
  }),
  Schema.TaggedStruct("Deleted", {
    node: ResourceNodeSchema,
    completedAt: Schema.NonEmptyString,
  }),
]);

export const EnvironmentStateSchema = Schema.Struct({
  schemaVersion: Schema.Literal(1),
  stack: Schema.NonEmptyString,
  resources: Schema.Array(ResourceStateSchema),
});

export type EnvironmentState = typeof EnvironmentStateSchema.Type;
export type ResourceState = typeof ResourceStateSchema.Type;
export type ResourceFailure = typeof ResourceFailureSchema.Type;

/**
 * The ResourceStateSnapshot interface separates retry records from the values
 * available to applications in the same state read. Planning compares desired
 * resources with those applied values so saved creation intent cannot be
 * mistaken for completed infrastructure.
 */
export interface ResourceStateSnapshot {
  readonly states: ReadonlyArray<ResourceState>;
  readonly resources: ReadonlyArray<ResourceNode>;
}

export const EnvironmentStateFileSchema = Schema.fromJsonString(
  EnvironmentStateSchema,
);
