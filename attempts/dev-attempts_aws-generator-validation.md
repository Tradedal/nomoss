# AWS generator validation

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

The [AWS generator check](../tools/checkAwsClientGenerator.ts) rejects codec expressions written as source text. It previously accepted a separate EC2 input projection that enumerated struct fields and recursively handled unions beside an existing projection. Extend the check to catch new structural walks it can identify. Reviewers remain responsible for deciding whether a traversal is necessary.

## Direction

Use the existing `check:aws-client-generator` command so the new rule runs before formatting and type checking in the project check. Report the source location and the existing hook a contributor should inspect. Use the TypeScript syntax tree to distinguish Effect schema properties from ordinary operation arrays and other objects that happen to use the same names.

Record exceptions against the specific declaration and operation that need them. A new directory, renamed helper, or new protocol does not enlarge an approved exception. The [generator workflow](../docs/development/effect-native-development.md#change-a-provider-generator) governs approval and requires a trace from the provider rule to the generated result.

## Completed work

- [x] The [generator workflow](../docs/development/effect-native-development.md#change-a-provider-generator) requires approval before adding a handwritten traversal or a second copy of a binding. The [review checklist](../docs/development/review-remediation-spec.md#aws-generation-and-execution) requires reviewers to inspect those changes independently of the generated result.
- [x] The [Smithy metadata hook](../tools/awsCloudControl/AwsRestXmlOpenApiProtocol.java) resolves EC2 form key overrides while it reads each member. The [shared schema projection](../tools/awsCloudControl/clientModelReader.ts) applies those names through Effect's `encodeKeys`. Generated `DescribeSubnets` still sends `Filter.1.Value.1` and reads the subnet entries from `subnetSet`.

## Tasks

- [ ] Add a rule to the [existing generator check](../tools/checkAwsClientGenerator.ts) for new code that enumerates Effect schema property signatures or descends into Effect union variants outside the reviewed projection declarations. Use the EC2 projection as the failing example. The command must exit unsuccessfully and identify the added source location if that walk is restored. Moving the same walk into a new helper must still fail.
- [ ] Verify that the new rule accepts the remaining shared projection, Effect's public reference resolution, and ordinary selection of input and output roots from an operation catalog. Keep the existing codec source rule active. Review other forms of duplicated discovery against the [review checklist](../docs/development/review-remediation-spec.md#aws-generation-and-execution) when the automated rule cannot determine their purpose.

## References

- [Effect schema representation and reference resolution](../refs/effect/packages/effect/src/SchemaRepresentation.ts)
- [EC2 Query key resolution and response serialization](../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst)
- [Smithy semantic model guide](../refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst)
