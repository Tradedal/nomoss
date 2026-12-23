// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import { isPattern } from "effect/Schema";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

export const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]*$", "u")),
);

export const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:(experiment|experiment-trial-component|artifact|action|context)\\/",
      "u",
    ),
  ),
);

export const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):sagemaker:[a-z0-9-]+:[0-9]{12}:leaderboard\\/[a-zA-Z0-9/_-]+$",
      "u",
    ),
  ),
);

export const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
  ),
);

export const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

export const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-]{0,63}$", "u")),
);

export const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:cluster\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u")),
);

export const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$", "u")),
);

export const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:global-inference-gateway\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{12}$", "u")),
);

export const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$", "u")),
);

export const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sagemaker:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

export const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,119}$", "u")),
);

export const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment-trial-component\\/",
      "u",
    ),
  ),
);

export const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment-trial\\/",
      "u",
    ),
  ),
);

export const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:cluster\\/[a-z0-9]{12})|([a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}))$",
      "u",
    ),
  ),
);

export const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[a-f0-9]{8}(?:[a-f0-9]{9})?$", "u")),
);

export const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eni-[0-9a-f]{8}(?:[0-9a-f]{9})?$", "u")),
);

export const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:cluster\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^eni-attach-[0-9a-f]{8}(?:[0-9a-f]{9})?$", "u"),
  ),
);

export const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vol-[a-f0-9]{8}(?:[a-f0-9]{9})?$", "u")),
);

export const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^\\/dev\\/(xvd[a-z]|sd[b-z]|sd[f-p][1-6])$", "u"),
  ),
);

export const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9]$", "u"),
  ),
);

export const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-package\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

export const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9\\-]){0,62})(?<!-)$",
      "u",
    ),
  ),
);

export const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:ai-benchmark-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:ai-recommendation-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:ai-workload-config\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

export const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:action\\/",
      "u",
    ),
  ),
);

export const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:algorithm\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

export const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^d-(-*[a-z0-9]){1,61}$", "u")),
);

export const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app\\/",
      "u",
    ),
  ),
);

export const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app-image-config\\/",
      "u",
    ),
  ),
);

export const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:artifact\\/",
      "u",
    ),
  ),
);

export const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,31}$", "u")),
);

export const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:automl-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

export const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]([a-z0-9]|-[a-z0-9])*$", "u")),
);

export const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+$", "u")),
);

export const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:extension\\/(sagemaker|eks|pcs)-[a-z0-9-]+\\/[a-z0-9-]+\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

export const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:cluster-scheduler-config\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:code-repository\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

export const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:compilation-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:compute-quota\\/[a-z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,119}$", "u"),
  ),
);

export const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:context\\/",
      "u",
    ),
  ),
);

export const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_.,;:! ]*$", "u")),
);

export const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

export const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:domain\\/",
      "u",
    ),
  ),
);

export const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z\\-]*:\\d{12}:edge-deployment\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.]+$", "u")),
);

export const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:endpoint\\/",
      "u",
    ),
  ),
);

export const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:endpoint-config\\/",
      "u",
    ),
  ),
);

export const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment\\/",
      "u",
    ),
  ),
);

export const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([_-]*[a-zA-Z0-9]){0,63}$", "u"),
  ),
);

export const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}$", "u"),
  ),
);

export const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:feature-group\\/",
      "u",
    ),
  ),
);

export const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9]){0,62}$", "u")),
);

export const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:flow-definition\\/",
      "u",
    ),
  ),
);

export const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::[0-9]{12}:role\\/[\\w+=,.@\\-/]{1,1017}$",
      "u",
    ),
  ),
);

export const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^A-Z]*$", "u")),
);

export const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-\\.]{1,63}:sagemaker:\\w+(?:-\\w+)+:(\\d{12}|aws):hub\\/)?[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{1,4}.\\d{1,4}.\\d{1,4}$", "u")),
);

export const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:sagemaker:\\w+(?:-\\w+)+:aws:hub-content\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/Model\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}$",
      "u",
    ),
  ),
);

export const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

export const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:human-task-ui\\/",
      "u",
    ),
  ),
);

export const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:hyper-parameter-tuning-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S(.*\\S)?$", "u")),
);

export const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([-.]?[a-zA-Z0-9]){0,62}$", "u"),
  ),
);

export const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

export const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!^[.-])^([a-zA-Z0-9-_.]+)$", "u")),
);

export const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$", "u")),
);

export const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image-version\\/[a-z0-9]([-.]?[a-z0-9])*\\/[0-9]+|None)$",
      "u",
    ),
  ),
);

export const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([\\-a-zA-Z0-9]*[a-zA-Z0-9])?$", "u"),
  ),
);

export const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:inference-experiment\\/",
      "u",
    ),
  ),
);

export const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}$", "u")),
);

export const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:inference-recommendations-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sagemaker:[a-z0-9-]+:[0-9]{12}:inference-router\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_84 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+\\.\\d+\\.\\d+$", "u")),
);

export const schemaPattern_85 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z\\-]*):sagemaker:[a-z0-9\\-]+:[0-9]{12}:job\\/[a-zA-Z0-9]+\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_86 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,126}$", "u")),
);

export const schemaPattern_87 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u")),
);

export const schemaPattern_88 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:labeling-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_89 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,255}$", "u")),
);

export const schemaPattern_90 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):([0-5]\\d)$",
      "u",
    ),
  ),
);

export const schemaPattern_91 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-app\\/",
      "u",
    ),
  ),
);

export const schemaPattern_92 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]*.[0-9]*.[0-9]*$", "u")),
);

export const schemaPattern_93 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

export const schemaPattern_94 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-tracking-server\\/",
      "u",
    ),
  ),
);

export const schemaPattern_95 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model\\/",
      "u",
    ),
  ),
);

export const schemaPattern_96 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_97 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-card\\/.*)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,62})$",
      "u",
    ),
  ),
);

export const schemaPattern_98 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/export-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_99 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,127}$", "u")),
);

export const schemaPattern_100 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-monitor-config\\/\\S+$",
      "u",
    ),
  ),
);

export const schemaPattern_101 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)$",
      "u",
    ),
  ),
);

export const schemaPattern_102 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$", "u"),
  ),
);

export const schemaPattern_103 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{N}\\p{P}]{0,1024}$", "u"),
  ),
);

export const schemaPattern_104 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-package-group\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

export const schemaPattern_105 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/([^/]+)\\/?(.*)$|^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

export const schemaPattern_106 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(notebook-al1-v1|notebook-al2-v1|notebook-al2-v2|notebook-al2-v3|notebook-al2023-v1|notebook-al2023-v2)$",
      "u",
    ),
  ),
);

export const schemaPattern_107 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

export const schemaPattern_108 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-plan\\/",
      "u",
    ),
  ),
);

export const schemaPattern_109 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:optimization-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_110 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

export const schemaPattern_111 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:partner-app\\/app-[A-Z0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_112 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("(?:[ \\r\\n\\t].*)*$", "u")),
);

export const schemaPattern_113 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]{1,128}$", "u")),
);

export const schemaPattern_114 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:([0-9]{12}|aws):pipeline\\/",
      "u",
    ),
  ),
);

export const schemaPattern_115 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

export const schemaPattern_116 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:processing-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_117 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:project\\/[\\S]{1,2048}$",
      "u",
    ),
  ),
);

export const schemaPattern_118 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:space\\/",
      "u",
    ),
  ),
);

export const schemaPattern_119 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

export const schemaPattern_120 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*|None)$",
      "u",
    ),
  ),
);

export const schemaPattern_121 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-job\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_122 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")),
);

export const schemaPattern_123 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z\\-]*):sagemaker:[a-z0-9\\-]+:[0-9]{12}:training-session\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_124 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]{0,1023}$", "u")),
);

export const schemaPattern_125 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:transform-job\\/",
      "u",
    ),
  ),
);

export const schemaPattern_126 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^UserName$", "u")),
);

export const schemaPattern_127 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:user-profile\\/",
      "u",
    ),
  ),
);

export const schemaPattern_128 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-]){0,62}$", "u")),
);

export const schemaPattern_129 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:workforce\\/",
      "u",
    ),
  ),
);

export const schemaPattern_130 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

export const schemaPattern_131 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:workteam\\/",
      "u",
    ),
  ),
);

export const schemaPattern_132 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-monitor-config\\/\\S+|[a-zA-Z][a-zA-Z0-9-_]{0,127})$",
      "u",
    ),
  ),
);

export const schemaPattern_133 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)(\\/[0-9]{1,9})?$",
      "u",
    ),
  ),
);

export const schemaPattern_134 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:(experiment|experiment-trial|experiment-trial-component|artifact|action|context)\\/)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,119})$",
      "u",
    ),
  ),
);

export const schemaPattern_135 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:lineage-group\\/",
      "u",
    ),
  ),
);

export const schemaPattern_136 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:sm-capacity-reservation\\/smcr-[0-9a-z]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_137 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_138 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_139 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:context\\/)?([a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,119})$",
      "u",
    ),
  ),
);

export const schemaPattern_140 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z\\-]*:[a-z\\-]*:\\d{12}:[a-z\\-]*\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_141 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

export const schemaPattern_142 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:device-fleet\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_143 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:rolealias\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_144 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::[0-9]+:application\\/[a-zA-Z0-9-_.]+\\/apl-[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

export const schemaPattern_145 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z\\-]*:\\d{12}:edge-packaging-job\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const schemaPattern_146 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:feature-group\\/)?([a-zA-Z0-9]([_-]*[a-zA-Z0-9]){0,63})$",
      "u",
    ),
  ),
);

export const schemaPattern_147 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:([0-9]{12}|aws):pipeline\\/.*)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,255})$",
      "u",
    ),
  ),
);

export const schemaPattern_148 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,81}$", "u")),
);

export const schemaPattern_149 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:pipeline\\/.*\\/execution\\/.*$",
      "u",
    ),
  ),
);

export const schemaPattern_150 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

export const schemaPattern_151 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:reserved-capacity\\/",
      "u",
    ),
  ),
);

export const schemaPattern_152 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]+-[0-9a-z\\-]+$", "u")),
);

export const schemaPattern_153 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{3}\\d-az\\d$", "u")),
);

export const schemaPattern_154 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^smcr-[0-9a-z]{12}$", "u")),
);

export const schemaPattern_155 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-plan\\/)?[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}$",
      "u",
    ),
  ),
);

export const schemaPattern_156 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*(?:[ \\r\\n\\t].*)*", "u")),
);

export const schemaPattern_157 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:lineage-group\\/)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,119})$",
      "u",
    ),
  ),
);

export const schemaPattern_158 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

export const schemaPattern_159 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-.]+$", "u")),
);

export const schemaPattern_160 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ml.[a-z0-9\\-.]+$", "u")),
);

export const schemaPattern_161 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:.*\\/",
      "u",
    ),
  ),
);

export const schemaPattern_162 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ami-[0-9a-fA-F]{8,17}|default)$", "u")),
);

export const schemaPattern_163 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$", "u")),
);

export const schemaPattern_164 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(^DisplayName$)|(^Description$)$", "u")),
);

export const schemaPattern_165 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+\\.\\d+$", "u")),
);

export const schemaPattern_166 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,63}$", "u")),
);

export const schemaPattern_167 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-/:.]{0,255}$", "u"),
  ),
);

export const schemaPattern_168 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,255}$", "u")),
);

export const schemaPattern_169 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/([^/]+)\\/?(.*)$", "u")),
);

export const schemaPattern_170 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d[a-z]$", "u")),
);

export const schemaPattern_171 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

export const schemaPattern_172 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[Ss][Hh][Aa]256:[0-9a-fA-F]{64}$", "u")),
);

export const schemaPattern_173 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-\\w]+\\/.+$", "u")),
);

export const schemaPattern_174 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^\\d+$)|(^\\d+.\\d+$)|(^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$)$",
      "u",
    ),
  ),
);

export const schemaPattern_175 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-plan\\/.*|None)$",
      "u",
    ),
  ),
);

export const schemaPattern_176 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

export const schemaPattern_177 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/([^/]+)\\/?.{3,1016}$", "u")),
);

export const schemaPattern_178 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^ ~^:?*\\[]+$", "u")),
);

export const schemaPattern_179 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:secretsmanager:[a-z0-9\\-]*:[0-9]{12}:secret:",
      "u",
    ),
  ),
);

export const schemaPattern_180 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]\\.[A-Za-z0-9.]+$", "u")),
);

export const schemaPattern_181 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9]){0,39}?$", "u"),
  ),
);

export const schemaPattern_182 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/([^/])\\/?(.*)$", "u")),
);

export const schemaPattern_183 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\t\\n\\r -\\uD7FF\\uE000-\\uFFFD]*$", "u"),
  ),
);

export const schemaPattern_184 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+( [A-Za-z0-9]+)*$", "u")),
);

export const schemaPattern_185 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/", "u")),
);

export const schemaPattern_186 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sns:[a-z0-9\\-]*:[0-9]{12}:[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

export const schemaPattern_187 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:", "u")),
);

export const schemaPattern_188 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:lambda:[a-z0-9\\-]*:[0-9]{12}:function:",
      "u",
    ),
  ),
);

export const schemaPattern_189 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9]([A-Za-z0-9._:/-]*[A-Za-z0-9])?$", "u"),
  ),
);

export const schemaPattern_190 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:[0-9]{12}:hub-content\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/[A-Za-z]+\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}(\\/[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4})?$",
      "u",
    ),
  ),
);

export const schemaPattern_191 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4}$", "u"),
  ),
);

export const schemaPattern_192 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,1024}$", "u")),
);

export const schemaPattern_193 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(1|2)$", "u")),
);

export const schemaPattern_194 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@*-]+$", "u")),
);

export const schemaPattern_195 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sso:::instance\\/(sso)?ins-[a-zA-Z0-9.-]{16}$",
      "u",
    ),
  ),
);

export const schemaPattern_196 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

export const schemaPattern_197 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]*$", "u")),
);

export const schemaPattern_198 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\.\\-_]+$", "u")),
);

export const schemaPattern_199 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-\\.]{1,63}:sagemaker:\\w+(?:-\\w+)+:(\\d{12}|aws):hub-content\\/)[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/Model\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/\\d{1,4}.\\d{1,4}.\\d{1,4})?$",
      "u",
    ),
  ),
);

export const schemaPattern_200 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+K$", "u")),
);

export const schemaPattern_201 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-[a-zA-Z-]*\\/",
      "u",
    ),
  ),
);

export const schemaPattern_202 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-.]{1,63}:sagemaker:[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)+:([0-9]{12}|aws):hub-content\\/)[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/Model\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4})?$",
      "u",
    ),
  ),
);

export const schemaPattern_203 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$", "u")),
);

export const schemaPattern_204 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u")),
);

export const schemaPattern_205 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

export const schemaPattern_206 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

export const schemaPattern_207 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!#-\\[\\]-~]+( [!#-\\[\\]-~]+)*$", "u")),
);

export const schemaPattern_208 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$)|(^s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:)))(%.+)?s*(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))$)$",
      "u",
    ),
  ),
);

export const schemaPattern_209 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-z]*$", "u")),
);

export const schemaPattern_210 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-z]*$", "u")),
);

export const schemaPattern_211 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

export const schemaPattern_212 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sns:[a-z0-9\\-]*:[0-9]{12}:[a-zA-Z0-9_.-]*$",
      "u",
    ),
  ),
);

export const schemaPattern_213 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}$",
      "u",
    ),
  ),
);

export const schemaPattern_214 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^ip-((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)-?\\b){4}\\..*$",
      "u",
    ),
  ),
);

export const schemaPattern_215 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w:]+$", "u")),
);

export const schemaPattern_216 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:",
      "u",
    ),
  ),
);

export const schemaPattern_217 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sso::[0-9]{12}:application\\/(sso)?ins-[a-zA-Z0-9.-]{16}\\/apl-[a-zA-Z0-9.-]{16}$",
      "u",
    ),
  ),
);

export const schemaPattern_218 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:([0-9]{12}|aws):hub-content\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/DataSet\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4})?|s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9](\\/[^\\s\\p{Cc}\\p{Cf}]*)?)$",
      "u",
    ),
  ),
);

export const schemaPattern_219 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:([0-9]{12}|aws):hub-content\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/JsonDoc\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4})?$",
      "u",
    ),
  ),
);

export const schemaPattern_220 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(Scheduled|Active|Expired)$", "u")),
);

export const schemaPattern_221 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_]*$", "u")),
);

export const schemaPattern_222 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:sagemaker-catalog\\/",
      "u",
    ),
  ),
);

export const schemaPattern_223 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,2048}$", "u")),
);

export const schemaPattern_224 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]+:([0-9]{12}|aws):hub-content\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/[a-zA-Z]+\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/[0-9]{1,4}\\.[0-9]{1,4}\\.[0-9]{1,4})?|arn:aws[a-z\\-]*:bedrock:[a-z0-9\\-]+:[0-9]{12}:prompt\\/[^\\s\\p{Cc}\\p{Cf}]+)$",
      "u",
    ),
  ),
);

export const schemaPattern_225 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-(app|tracking-server)\\/.*$",
      "u",
    ),
  ),
);

export const schemaPattern_226 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_./]+$", "u")),
);

export const schemaPattern_227 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z0-9\\-]{1,14}\\/",
      "u",
    ),
  ),
);

export const schemaPattern_228 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]([-a-z0-9]*[a-z0-9])?(\\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*$",
      "u",
    ),
  ),
);

export const schemaPattern_229 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]\\.[A-Za-z0-9.-]+$", "u")),
);

export const schemaPattern_230 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(1Y|Y|([1-9]|1[0-1])M|M|[1-4]W|W|[1-6]D|D|([1-9]|1[0-9]|2[0-3])H|H|([1-9]|[1-5][0-9])min)$",
      "u",
    ),
  ),
);

export const schemaPattern_231 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(^p[1-9]\\d?$)$", "u")),
);

export const schemaPattern_232 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

export const schemaPattern_233 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]([-a-z0-9]*[a-z0-9])?(\\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*\\/)?[A-Za-z0-9]([-A-Za-z0-9_.]*[A-Za-z0-9])?$",
      "u",
    ),
  ),
);

export const schemaPattern_234 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:eks:[a-z0-9\\-]*:[0-9]{12}:cluster\\/[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}$",
      "u",
    ),
  ),
);

export const schemaPattern_235 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.?P", "u")),
);

export const schemaPattern_236 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[-.a-z0-9]{1,63}:codewhisperer:([-.a-z0-9]{0,63}:){2}([a-zA-Z0-9-_:/]){1,1023}$",
      "u",
    ),
  ),
);

export const schemaPattern_237 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u")),
);

export const schemaPattern_238 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u")),
);

export const schemaPattern_239 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^mig-[0-9]+g\\.[0-9]+gb([+-][a-z0-9.]+)*$", "u"),
  ),
);

export const schemaPattern_240 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9.])*$",
      "u",
    ),
  ),
);

export const schemaPattern_241 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

export const schemaPattern_242 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sagemaker:[a-z0-9-]+:[0-9]{12}:(endpoint|inference-component)\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
      "u",
    ),
  ),
);

export const schemaPattern_243 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s:_@$#=/+,-.]+$", "u")),
);

export const schemaPattern_244 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u")),
);

export const schemaPattern_245 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?=.{1,32}$)[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
  ),
);

export const schemaPattern_246 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?=.{1,1024}$)(https):\\/\\/([^/]+)\\/(.+)$", "u"),
  ),
);

export const schemaPattern_247 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:[a-z0-9\\-]+:[0-9]{12}:key\\/(mrk-)?[a-f0-9\\-]+$",
      "u",
    ),
  ),
);

export const schemaPattern_248 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-\\w]+\\/[-\\w+]+$", "u")),
);

export const schemaPattern_249 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u")),
);

export const schemaPattern_250 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{3,5}\\d-az\\d$", "u")),
);

export const schemaPattern_251 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-z]*$", "u")),
);

export const schemaPattern_252 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

export const schemaPattern_253 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^|\\s]+$", "u")),
);

export const schemaPattern_254 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

export const schemaPattern_255 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$", "u"),
  ),
);

export const schemaPattern_256 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9_-]{1,8})$", "u")),
);

export const schemaPattern_257 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[a-zA-Z0-9._/-]+$", "u")),
);

export const schemaPattern_258 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(([A-Za-z0-9][-A-Za-z0-9_.]*)?[A-Za-z0-9])?$", "u"),
  ),
);

export const schemaPattern_259 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,255}$)([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)(\\.[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

export const schemaPattern_260 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9$_]+$", "u")),
);

export const schemaPattern_261 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:secretsmanager:[a-z0-9\\-]*:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

export const schemaPattern_262 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/([.\\-_a-zA-Z0-9]+\\/?){3,1016}$", "u"),
  ),
);

export const schemaPattern_263 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u")),
);

export const schemaPattern_264 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/\\S*$", "u")),
);

export const schemaPattern_265 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(s3):\\/\\/([^/]+)\\/?(.*)$", "u")),
);

export const schemaPattern_266 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$", "u")),
);

export const schemaPattern_267 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/(?!.*\\.\\.)[a-zA-Z0-9/_.\\-]+$", "u")),
);

export const schemaPattern_268 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

export const schemaPattern_269 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,255}$", "u")),
);

export const schemaPattern_270 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,4096}$", "u")),
);

export const schemaPattern_271 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u")),
);

export const schemaPattern_272 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z0-9\\-]+:lambda:[A-Za-z0-9\\-]+:[0-9]{12}:function:",
      "u",
    ),
  ),
);

export const schemaPattern_273 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-\\.]{1,63}:sagemaker:\\w+(?:-\\w+)+:(\\d{12}|aws):hub-content\\/)[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}\\/DataSet\\/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}(\\/\\d{1,4}.\\d{1,4}.\\d{1,4})?$",
      "u",
    ),
  ),
);

export const schemaPattern_274 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9-]{0,127}$", "u")),
);

export const schemaPattern_275 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.{1,256}$)arn:aws[a-z\\-]*:cloudformation:[a-z0-9\\-]*:[0-9]{12}:stack\\/[a-zA-Z][a-zA-Z0-9-]{0,127}\\/.*$",
      "u",
    ),
  ),
);

export const schemaPattern_276 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,4096}$", "u")),
);

export const schemaPattern_277 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[0-9a-z]+", "u")),
);

export const schemaPattern_278 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9+.])*$",
      "u",
    ),
  ),
);

export const schemaPattern_279 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sns:[a-z0-9-]*:[0-9]{12}:[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

export const schemaPattern_280 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);
