import { Layer } from "effect";
import { cedarPolicyLayer, resourcePolicyLayer } from "../../src/core/cedar.js";

export const deploymentPolicy = (target: string) =>
  resourcePolicyLayer(target).pipe(
    Layer.provide(
      cedarPolicyLayer({
        schema: "policies/resource.cedarschema",
        policies: {
          allowDelete: "policies/allow-delete.cedar",
          preventDestroy: "policies/prevent-destroy.cedar",
        },
      }),
    ),
  );
