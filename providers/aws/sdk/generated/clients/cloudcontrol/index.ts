// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export type Operation = "CREATE" | "DELETE" | "UPDATE";

export const Operation = Schema.Literals([
  "CREATE",
  "DELETE",
  "UPDATE",
]).annotate({ identifier: "Operation" });

export type OperationStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "SUCCESS"
  | "FAILED"
  | "CANCEL_IN_PROGRESS"
  | "CANCEL_COMPLETE";

export const OperationStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "SUCCESS",
  "FAILED",
  "CANCEL_IN_PROGRESS",
  "CANCEL_COMPLETE",
]).annotate({ identifier: "OperationStatus" });

export type HandlerErrorCode =
  | "NotUpdatable"
  | "InvalidRequest"
  | "AccessDenied"
  | "UnauthorizedTaggingOperation"
  | "InvalidCredentials"
  | "AlreadyExists"
  | "NotFound"
  | "ResourceConflict"
  | "Throttling"
  | "ServiceLimitExceeded"
  | "NotStabilized"
  | "GeneralServiceException"
  | "ServiceInternalError"
  | "ServiceTimeout"
  | "NetworkFailure"
  | "InternalFailure";

export const HandlerErrorCode = Schema.Literals([
  "NotUpdatable",
  "InvalidRequest",
  "AccessDenied",
  "UnauthorizedTaggingOperation",
  "InvalidCredentials",
  "AlreadyExists",
  "NotFound",
  "ResourceConflict",
  "Throttling",
  "ServiceLimitExceeded",
  "NotStabilized",
  "GeneralServiceException",
  "ServiceInternalError",
  "ServiceTimeout",
  "NetworkFailure",
  "InternalFailure",
]).annotate({ identifier: "HandlerErrorCode" });

export type ProgressEvent = {
  readonly TypeName?: string;
  readonly Identifier?: string;
  readonly RequestToken?: string;
  readonly HooksRequestToken?: string;
  readonly Operation?: Operation;
  readonly OperationStatus?: OperationStatus;
  readonly EventTime?: number;
  readonly ResourceModel?: string;
  readonly StatusMessage?: string;
  readonly ErrorCode?: HandlerErrorCode;
  readonly RetryAfter?: number;
};

export const ProgressEvent = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
        }),
      ),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  RequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  HooksRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  Operation: Schema.optionalKey(Operation),
  OperationStatus: Schema.optionalKey(OperationStatus),
  EventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceModel: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  ErrorCode: Schema.optionalKey(HandlerErrorCode),
  RetryAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ProgressEvent" });

export type ResourceDescription = {
  readonly Identifier?: string;
  readonly Properties?: string;
};

export const ResourceDescription = Schema.Struct({
  Identifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  Properties: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceDescription" });

export type HookProgressEvent = {
  readonly HookTypeName?: string;
  readonly HookTypeVersionId?: string;
  readonly HookTypeArn?: string;
  readonly InvocationPoint?: string;
  readonly HookStatus?: string;
  readonly HookEventTime?: number;
  readonly HookStatusMessage?: string;
  readonly FailureMode?: string;
};

export const HookProgressEvent = Schema.Struct({
  HookTypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
        }),
      ),
  ),
  HookTypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  HookTypeArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:aws.*:.+:.*:.*:.+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:aws.*:.+:.*:.*:.+$",
        }),
      ),
  ),
  InvocationPoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[-A-Za-z_]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z_]+$",
        }),
      ),
  ),
  HookStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[-A-Za-z_]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z_]+$",
        }),
      ),
  ),
  HookEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  HookStatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  FailureMode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[-A-Za-z_]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z_]+$",
        }),
      ),
  ),
}).annotate({ identifier: "HookProgressEvent" });

export type ResourceRequestStatusFilter = {
  readonly Operations?: globalThis.ReadonlyArray<Operation>;
  readonly OperationStatuses?: globalThis.ReadonlyArray<OperationStatus>;
};

export const ResourceRequestStatusFilter = Schema.Struct({
  Operations: Schema.optionalKey(Schema.Array(Operation)),
  OperationStatuses: Schema.optionalKey(Schema.Array(OperationStatus)),
}).annotate({ identifier: "ResourceRequestStatusFilter" });

export type CancelResourceRequestInput = { readonly RequestToken: string };

export const CancelResourceRequestInput = Schema.Struct({
  RequestToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
      }),
    ),
});

export type CancelResourceRequestOutput = {
  readonly ProgressEvent?: ProgressEvent;
};

export const CancelResourceRequestOutput = Schema.Struct({
  ProgressEvent: Schema.optionalKey(ProgressEvent),
});

export type RequestTokenNotFoundException = { readonly Message?: string };

export const RequestTokenNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ConcurrentModificationException = { readonly Message?: string };

export const ConcurrentModificationException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type CreateResourceInput = {
  readonly TypeName: string;
  readonly TypeVersionId?: string;
  readonly RoleArn?: string;
  readonly ClientToken?: string;
  readonly DesiredState: string;
};

export const CreateResourceInput = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(196).annotate({
        expected: "a string with at most 196 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      }),
    ),
  TypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  DesiredState: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(262144).annotate({
        expected: "a string with at most 262144 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
});

export type CreateResourceOutput = { readonly ProgressEvent?: ProgressEvent };

export const CreateResourceOutput = Schema.Struct({
  ProgressEvent: Schema.optionalKey(ProgressEvent),
});

export type AlreadyExistsException = { readonly Message?: string };

export const AlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type GeneralServiceException = { readonly Message?: string };

export const GeneralServiceException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type InvalidRequestException = { readonly Message?: string };

export const InvalidRequestException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type NotStabilizedException = { readonly Message?: string };

export const NotStabilizedException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type NotUpdatableException = { readonly Message?: string };

export const NotUpdatableException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type PrivateTypeException = { readonly Message?: string };

export const PrivateTypeException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ServiceLimitExceededException = { readonly Message?: string };

export const ServiceLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type InvalidCredentialsException = { readonly Message?: string };

export const InvalidCredentialsException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type TypeNotFoundException = { readonly Message?: string };

export const TypeNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type UnsupportedActionException = { readonly Message?: string };

export const UnsupportedActionException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ClientTokenConflictException = { readonly Message?: string };

export const ClientTokenConflictException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ConcurrentOperationException = { readonly Message?: string };

export const ConcurrentOperationException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ResourceConflictException = { readonly Message?: string };

export const ResourceConflictException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ThrottlingException = { readonly Message?: string };

export const ThrottlingException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type HandlerFailureException = { readonly Message?: string };

export const HandlerFailureException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type HandlerInternalFailureException = { readonly Message?: string };

export const HandlerInternalFailureException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type NetworkFailureException = { readonly Message?: string };

export const NetworkFailureException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ServiceInternalErrorException = { readonly Message?: string };

export const ServiceInternalErrorException = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type DeleteResourceInput = {
  readonly TypeName: string;
  readonly TypeVersionId?: string;
  readonly RoleArn?: string;
  readonly ClientToken?: string;
  readonly Identifier: string;
};

export const DeleteResourceInput = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(196).annotate({
        expected: "a string with at most 196 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      }),
    ),
  TypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
});

export type DeleteResourceOutput = { readonly ProgressEvent?: ProgressEvent };

export const DeleteResourceOutput = Schema.Struct({
  ProgressEvent: Schema.optionalKey(ProgressEvent),
});

export type GetResourceInput = {
  readonly TypeName: string;
  readonly TypeVersionId?: string;
  readonly RoleArn?: string;
  readonly Identifier: string;
};

export const GetResourceInput = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(196).annotate({
        expected: "a string with at most 196 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      }),
    ),
  TypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
});

export type GetResourceOutput = {
  readonly TypeName?: string;
  readonly ResourceDescription?: ResourceDescription;
};

export const GetResourceOutput = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
        }),
      ),
  ),
  ResourceDescription: Schema.optionalKey(ResourceDescription),
});

export type GetResourceRequestStatusInput = { readonly RequestToken: string };

export const GetResourceRequestStatusInput = Schema.Struct({
  RequestToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
      }),
    ),
});

export type GetResourceRequestStatusOutput = {
  readonly ProgressEvent?: ProgressEvent;
  readonly HooksProgressEvent?: globalThis.ReadonlyArray<HookProgressEvent>;
};

export const GetResourceRequestStatusOutput = Schema.Struct({
  ProgressEvent: Schema.optionalKey(ProgressEvent),
  HooksProgressEvent: Schema.optionalKey(Schema.Array(HookProgressEvent)),
});

export type ListResourceRequestsInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly ResourceRequestStatusFilter?: ResourceRequestStatusFilter;
};

export const ListResourceRequestsInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  ResourceRequestStatusFilter: Schema.optionalKey(ResourceRequestStatusFilter),
});

export type ListResourceRequestsOutput = {
  readonly ResourceRequestStatusSummaries?: globalThis.ReadonlyArray<ProgressEvent>;
  readonly NextToken?: string;
};

export const ListResourceRequestsOutput = Schema.Struct({
  ResourceRequestStatusSummaries: Schema.optionalKey(
    Schema.Array(ProgressEvent),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
});

export type ListResourcesInput = {
  readonly TypeName: string;
  readonly TypeVersionId?: string;
  readonly RoleArn?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ResourceModel?: string;
};

export const ListResourcesInput = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(196).annotate({
        expected: "a string with at most 196 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      }),
    ),
  TypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ResourceModel: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
});

export type ListResourcesOutput = {
  readonly TypeName?: string;
  readonly ResourceDescriptions?: globalThis.ReadonlyArray<ResourceDescription>;
  readonly NextToken?: string;
};

export const ListResourcesOutput = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
        }),
      ),
  ),
  ResourceDescriptions: Schema.optionalKey(Schema.Array(ResourceDescription)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type UpdateResourceInput = {
  readonly TypeName: string;
  readonly TypeVersionId?: string;
  readonly RoleArn?: string;
  readonly ClientToken?: string;
  readonly Identifier: string;
  readonly PatchDocument: string;
};

export const UpdateResourceInput = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(196).annotate({
        expected: "a string with at most 196 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      }),
    ),
  TypeVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-A-Za-z0-9+/=]+$",
        }),
      ),
  ),
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  PatchDocument: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(262144).annotate({
        expected: "a string with at most 262144 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
});

export type UpdateResourceOutput = { readonly ProgressEvent?: ProgressEvent };

export const UpdateResourceOutput = Schema.Struct({
  ProgressEvent: Schema.optionalKey(ProgressEvent),
});

export const cloudControlService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudcontrol#CloudApiService",
  version: "2021-09-30",
  protocol: "awsJson1_0",
  signingName: "cloudcontrolapi",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi-fips.{region}.api.amazonwebservices.eu",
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

const cloudControlErrors = {
  RequestTokenNotFoundException: {
    name: "RequestTokenNotFoundException",
    code: "RequestTokenNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: RequestTokenNotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModificationException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AlreadyExistsException,
  },
  GeneralServiceException: {
    name: "GeneralServiceException",
    code: "GeneralServiceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GeneralServiceException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    code: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  NotStabilizedException: {
    name: "NotStabilizedException",
    code: "NotStabilizedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotStabilizedException,
  },
  NotUpdatableException: {
    name: "NotUpdatableException",
    code: "NotUpdatableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotUpdatableException,
  },
  PrivateTypeException: {
    name: "PrivateTypeException",
    code: "PrivateTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PrivateTypeException,
  },
  ServiceLimitExceededException: {
    name: "ServiceLimitExceededException",
    code: "ServiceLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceLimitExceededException,
  },
  InvalidCredentialsException: {
    name: "InvalidCredentialsException",
    code: "InvalidCredentialsException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: InvalidCredentialsException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TypeNotFoundException: {
    name: "TypeNotFoundException",
    code: "TypeNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TypeNotFoundException,
  },
  UnsupportedActionException: {
    name: "UnsupportedActionException",
    code: "UnsupportedActionException",
    fault: "client",
    httpStatus: 405,
    retryable: null,
    schema: UnsupportedActionException,
  },
  ClientTokenConflictException: {
    name: "ClientTokenConflictException",
    code: "ClientTokenConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ClientTokenConflictException,
  },
  ConcurrentOperationException: {
    name: "ConcurrentOperationException",
    code: "ConcurrentOperationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConcurrentOperationException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    code: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  HandlerFailureException: {
    name: "HandlerFailureException",
    code: "HandlerFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: HandlerFailureException,
  },
  HandlerInternalFailureException: {
    name: "HandlerInternalFailureException",
    code: "HandlerInternalFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: HandlerInternalFailureException,
  },
  NetworkFailureException: {
    name: "NetworkFailureException",
    code: "NetworkFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: NetworkFailureException,
  },
  ServiceInternalErrorException: {
    name: "ServiceInternalErrorException",
    code: "ServiceInternalErrorException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: ServiceInternalErrorException,
  },
};

const cancelResourceRequestOperation = {
  name: "CancelResourceRequest",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.CancelResourceRequest",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelResourceRequestInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CancelResourceRequestInput,
  output: CancelResourceRequestOutput,
  errors: [
    cloudControlErrors.RequestTokenNotFoundException,
    cloudControlErrors.ConcurrentModificationException,
  ],
} as const;

const createResourceOperation = {
  name: "CreateResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.CreateResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: CreateResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateResourceInput,
  output: CreateResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const deleteResourceOperation = {
  name: "DeleteResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.DeleteResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: DeleteResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteResourceInput,
  output: DeleteResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const getResourceOperation = {
  name: "GetResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.GetResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourceInput,
  output: GetResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const getResourceRequestStatusOperation = {
  name: "GetResourceRequestStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.GetResourceRequestStatus",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceRequestStatusInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourceRequestStatusInput,
  output: GetResourceRequestStatusOutput,
  errors: [cloudControlErrors.RequestTokenNotFoundException],
} as const;

const listResourceRequestsOperation = {
  name: "ListResourceRequests",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.ListResourceRequests",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "ResourceRequestStatusSummaries",
  },
  requestFields: {
    payload: ListResourceRequestsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListResourceRequestsInput,
  output: ListResourceRequestsOutput,
  errors: [],
} as const;

const listResourcesOperation = {
  name: "ListResources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.ListResources",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "ResourceDescriptions",
  },
  requestFields: {
    payload: ListResourcesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListResourcesInput,
  output: ListResourcesOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const updateResourceOperation = {
  name: "UpdateResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.UpdateResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: UpdateResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateResourceInput,
  output: UpdateResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

/** The makeCloudControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudControlClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudControlService);
  const bindOperationPages = aws.bindOperationPages(cloudControlService);
  return {
    /** Cancels the specified resource operation request. For more information, see Canceling resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
    cancelResourceRequest: bindOperation(cancelResourceRequestOperation),
    /** Creates the specified resource. For more information, see Creating a resource in the Amazon Web Services Cloud Control API User Guide. */
    createResource: bindOperation(createResourceOperation),
    /** Deletes the specified resource. For details, see Deleting a resource in the Amazon Web Services Cloud Control API User Guide. */
    deleteResource: bindOperation(deleteResourceOperation),
    /** Returns information about the current state of the specified resource. For details, see Reading a resource's current state. */
    getResource: bindOperation(getResourceOperation),
    /** Returns the current status of a resource operation request. For more information, see Tracking the progress of resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
    getResourceRequestStatus: bindOperation(getResourceRequestStatusOperation),
    /** Returns existing resource operation requests. This includes requests of all status types. For more information, see Listing active resource operation requests in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourceRequestsPages to read subsequent pages. */
    listResourceRequests: bindOperation(listResourceRequestsOperation),
    /** Returns information about the specified resources. For more information, see Discovering resources in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourcesPages to read subsequent pages. */
    listResources: bindOperation(listResourcesOperation),
    /** Updates the specified property values in the resource. */
    updateResource: bindOperation(updateResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceRequestsPages: bindOperationPages(
      listResourceRequestsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesPages: bindOperationPages(listResourcesOperation),
  };
});
