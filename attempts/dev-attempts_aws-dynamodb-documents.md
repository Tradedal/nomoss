# DynamoDB document conversion

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

The generated [DynamoDB client](../providers/aws/sdk/generated/clients/dynamodb/client.ts) accepts items as maps of tagged attributes. An application that writes `{ name: "oak", count: 3 }` must first produce `{ name: { S: "oak" }, count: { N: "3" } }`. Readers have to reverse that conversion for query results and for the old and new images in DynamoDB Streams.

Applications can use the Nomoss AWS SDK and Effect alone for these conversions. The AWS utility package requires the AWS DynamoDB client as a peer dependency even when Nomoss sends every request.

## Direction

Use the generated [DynamoDB AttributeValue](../providers/aws/sdk/generated/clients/dynamodb/schemas.ts#L2697) and [DynamoDB Streams AttributeValue](../providers/aws/sdk/generated/clients/dynamodb-streams/schemas.ts#L378) contracts. Give callers one public document codec that works in both directions. Keep application field validation in the caller's Effect schema.

## Completed work

- [x] The [document codec](../providers/aws/sdk/awsDynamoDbDocument.ts) converts nested maps, lists, binary data and sets for DynamoDB writes, reads and stream images. It distinguishes missing properties from nulls and rejects unsupported values at the affected field. The [eight offline cases](../tests/unit/aws/dynamodb/document.test.ts) passed with the Organizations tests on `release/aws-dxfeed-preview` for `dev` in `.nomoss/worktrees/aws-dynamodb-documents`.
- [x] The codec preserves `9007199254740993` and high precision fractional values as Effect BigDecimal values. A caller who requires JavaScript numbers receives a conversion error when a stored value would lose precision.
- [x] The [SDK example](../providers/aws/sdk/README.md#dynamodb-documents) compiled in strict mode and returned the same nested document from a read and a stream image. The clean installation used the local SDK and SDK Core packages with Effect. Neither AWS DynamoDB dependency was installed.

## Tasks

- [ ] Let callers use an encoded document as `NewImage` or `OldImage` in a Lambda stream event. TypeScript reports TS2322 for `const image: StreamRecord["NewImage"] = Schema.encodeSync(dynamoDbDocument())({ tags: new Set(["oak"]) })` with `StreamRecord` from `aws-lambda` (`@types/aws-lambda@8.10.162`). The [generated attribute type](../providers/aws/sdk/generated/clients/dynamodb/schemas.ts#L2708) declares a readonly string array for `SS`, while Lambda requires a mutable array. Verify that the public API supports both Lambda image fields and still accepts readonly DynamoDB results for reads. Include nested lists and sets in the example.
- [ ] After [preview approval](../docs/operations/releasing.md#release-verification), confirm that the published `@nomoss/aws-sdk@dev` package exports `@nomoss/aws-sdk/dynamodb/utils` and runs the same example.
