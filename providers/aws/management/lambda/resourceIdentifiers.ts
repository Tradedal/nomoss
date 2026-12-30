/**
 * The Web API accepts ARNs in its name fields. Use the saved ARN for
 * the parent as well as the child so two functions can use the same name
 * for a revision or route. The MicroVM API accepts the saved VM ID.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (DeleteWebFunctionRevisionRequest and DeleteWebFunctionEndpointRequest)
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (TerminateMicrovmRequest)
 */
export const lambdaIdentifierKeys = {
  MicrovmId: "microvmIdentifier",
  ImageArn: "imageIdentifier",
  FunctionArn: "functionName",
  RevisionArn: "revisionId",
  EndpointArn: "endpointName",
} as const;
