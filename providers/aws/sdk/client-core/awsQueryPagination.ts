import type { AwsServiceDefinition } from "./awsClientModel.js";
import type { AwsClient } from "./awsClientService.js";
import { paginateOperation } from "./awsPagination.js";
import {
  makeAwsQueryOperationClient,
  makeQueryCall,
  type QueryOperation,
} from "./awsQueryRequest.js";

export const makeAwsQueryClient = (client: AwsClient["Service"]) => {
  const bindQueryCall = makeQueryCall(client);
  const bindQueryOperationPages =
    (service: AwsServiceDefinition) =>
    <I, O>(operation: QueryOperation<I, O>) =>
    (input: I) =>
      paginateOperation(operation, input, bindQueryCall(service)(operation));

  return {
    ...makeAwsQueryOperationClient(client),
    bindOperationPages: bindQueryOperationPages,
  };
};
