import type { AwsServiceDefinition } from "./awsClientModel.js";
import type { AwsClient } from "./awsClientService.js";
import { paginateOperation } from "./awsPagination.js";
import {
  bindQueryOperation,
  makeQueryCall,
  type QueryOperation,
} from "./awsQueryRequest.js";

/**
 * The makeAwsQueryClient factory exposes the same typed calls as a named
 * client and provides page streams for operations with modeled tokens.
 * Each stream starts with the caller's input and sends another request only
 * when the response supplies a continuation token.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/behavior-traits.rst (paginated)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 */
export const makeAwsQueryClient = (client: AwsClient["Service"]) => {
  const bindQueryCall = makeQueryCall(client);
  const bindQueryOperationPages =
    (service: AwsServiceDefinition) =>
    <I, O>(operation: QueryOperation<I, O>) => {
      const call = bindQueryCall(service)(operation);

      return (input: I) => paginateOperation(operation, input, call);
    };

  return {
    bindOperation: bindQueryOperation(bindQueryCall),
    bindOperationPages: bindQueryOperationPages,
  };
};
