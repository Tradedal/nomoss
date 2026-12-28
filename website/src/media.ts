import sdkDiagram from "../../media/aws-sdk-request-flow.png?no-inline";
import socialImage from "../../media/nomoss-github-social.png?no-inline";
import demo from "../../media/nomoss-http-demo.gif?no-inline";
import logo from "../../media/nomoss-logo.svg?no-inline";
import flow from "../../media/nomoss-stack-flow.png?no-inline";

export { logo, socialImage };

export const images: Readonly<Record<string, string>> = {
  "nomoss-stack-flow.png": flow,
  "aws-sdk-request-flow.png": sdkDiagram,
  "nomoss-http-demo.gif": demo,
};
