// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type Tag = { readonly Key: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  ),
}).annotate({ identifier: "Tag" });

export type ThrottlingReason = {
  readonly reason?: string;
  readonly resource?: string;
};

export const ThrottlingReason = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  resource: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ThrottlingReason" });

export type DomainScopeOption = "ENABLED" | "DISABLED";

export const DomainScopeOption = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "DomainScopeOption" });

export type DomainScope = {
  readonly ExactDomain?: DomainScopeOption;
  readonly Subdomains?: DomainScopeOption;
  readonly Wildcards?: DomainScopeOption;
};

export const DomainScope = Schema.Struct({
  ExactDomain: Schema.optionalKey(DomainScopeOption),
  Subdomains: Schema.optionalKey(DomainScopeOption),
  Wildcards: Schema.optionalKey(DomainScopeOption),
}).annotate({ identifier: "DomainScope" });

export type DnsPrevalidationOptions = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: string;
};

export const DnsPrevalidationOptions = Schema.Struct({
  DomainScope: Schema.optionalKey(DomainScope),
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^Z[A-Z0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^Z[A-Z0-9]+$",
        }),
      ),
  ),
}).annotate({ identifier: "DnsPrevalidationOptions" });

export type PrevalidationOptions = {
  readonly DnsPrevalidation: DnsPrevalidationOptions;
};

export const PrevalidationOptions = Schema.Union(
  [
    Schema.Struct({ DnsPrevalidation: DnsPrevalidationOptions }).annotate({
      title: "DnsPrevalidation",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PrevalidationOptions" });

export type AcmeAuthorizationBehavior = "PRE_APPROVED";

export const AcmeAuthorizationBehavior = Schema.Literal(
  "PRE_APPROVED",
).annotate({ identifier: "AcmeAuthorizationBehavior" });

export type AcmeContact = "REQUIRED" | "NOT_REQUIRED";

export const AcmeContact = Schema.Literals([
  "REQUIRED",
  "NOT_REQUIRED",
]).annotate({ identifier: "AcmeContact" });

export type PublicKeyAlgorithm = "RSA_2048" | "EC_prime256v1" | "EC_secp384r1";

export const PublicKeyAlgorithm = Schema.Literals([
  "RSA_2048",
  "EC_prime256v1",
  "EC_secp384r1",
]).annotate({ identifier: "PublicKeyAlgorithm" });

export type PublicCertificateAuthority = {
  readonly AllowedKeyAlgorithms?: globalThis.ReadonlyArray<PublicKeyAlgorithm>;
};

export const PublicCertificateAuthority = Schema.Struct({
  AllowedKeyAlgorithms: Schema.optionalKey(Schema.Array(PublicKeyAlgorithm)),
}).annotate({ identifier: "PublicCertificateAuthority" });

export type CertificateAuthority = {
  readonly PublicCertificateAuthority: PublicCertificateAuthority;
};

export const CertificateAuthority = Schema.Union(
  [
    Schema.Struct({
      PublicCertificateAuthority: PublicCertificateAuthority,
    }).annotate({ title: "PublicCertificateAuthority" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CertificateAuthority" });

export type TimeType = "MINUTES" | "HOURS" | "DAYS";

export const TimeType = Schema.Literals(["MINUTES", "HOURS", "DAYS"]).annotate({
  identifier: "TimeType",
});

export type Expiration = { readonly Value: number; readonly Type: TimeType };

export const Expiration = Schema.Struct({
  Value: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  Type: TimeType,
}).annotate({ identifier: "Expiration" });

export type AcmeExternalAccountBinding = {
  readonly AcmeExternalAccountBindingArn?: string;
  readonly AcmeEndpointArn?: string;
  readonly RoleArn?: string;
  readonly ExpiresAt?: number;
  readonly RevokedAt?: number;
  readonly LastUsedAt?: number;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeExternalAccountBinding = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ExpiresAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RevokedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastUsedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeExternalAccountBinding" });

export type AcmeAccountStatus = "VALID" | "DEACTIVATED" | "REVOKED";

export const AcmeAccountStatus = Schema.Literals([
  "VALID",
  "DEACTIVATED",
  "REVOKED",
]).annotate({ identifier: "AcmeAccountStatus" });

export type AcmeAccount = {
  readonly AccountUrl?: string;
  readonly PublicKeyThumbprint?: string;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: number;
  readonly AcmeExternalAccountBindingArn?: string;
  readonly Contacts?: globalThis.ReadonlyArray<string>;
};

export const AcmeAccount = Schema.Struct({
  AccountUrl: Schema.optionalKey(Schema.String),
  PublicKeyThumbprint: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(AcmeAccountStatus),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AcmeExternalAccountBindingArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  Contacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ format: "password" }),
  ),
}).annotate({ identifier: "AcmeAccount" });

export type PrevalidationType = "DNS_PREVALIDATION";

export const PrevalidationType = Schema.Literal("DNS_PREVALIDATION").annotate({
  identifier: "PrevalidationType",
});

export type RecordType = "CNAME";

export const RecordType = Schema.Literal("CNAME").annotate({
  identifier: "RecordType",
});

export type ResourceRecord = {
  readonly Name: string;
  readonly Type: RecordType;
  readonly Value: string;
};

export const ResourceRecord = Schema.Struct({
  Name: Schema.String,
  Type: RecordType,
  Value: Schema.String,
}).annotate({ identifier: "ResourceRecord" });

export type DnsPrevalidationDetails = {
  readonly DomainScope?: DomainScope;
  readonly HostedZoneId?: string;
  readonly ResourceRecord?: ResourceRecord;
};

export const DnsPrevalidationDetails = Schema.Struct({
  DomainScope: Schema.optionalKey(DomainScope),
  HostedZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^Z[A-Z0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^Z[A-Z0-9]+$",
        }),
      ),
  ),
  ResourceRecord: Schema.optionalKey(ResourceRecord),
}).annotate({ identifier: "DnsPrevalidationDetails" });

export type PrevalidationDetails = {
  readonly DnsPrevalidation: DnsPrevalidationDetails;
};

export const PrevalidationDetails = Schema.Union(
  [
    Schema.Struct({ DnsPrevalidation: DnsPrevalidationDetails }).annotate({
      title: "DnsPrevalidation",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PrevalidationDetails" });

export type AcmeDomainValidationStatus =
  | "VALIDATING"
  | "VALID"
  | "INVALID"
  | "DELETING";

export const AcmeDomainValidationStatus = Schema.Literals([
  "VALIDATING",
  "VALID",
  "INVALID",
  "DELETING",
]).annotate({ identifier: "AcmeDomainValidationStatus" });

export type AcmeDomainValidationFailureReason =
  | "ACCESS_DENIED"
  | "DOMAIN_MISMATCH"
  | "DOMAIN_NOT_ALLOWED"
  | "ENDPOINT_NOT_ACTIVE"
  | "HOSTED_ZONE_NOT_FOUND"
  | "INTERNAL_FAILURE"
  | "INVALID_CHANGE_BATCH"
  | "INVALID_PUBLIC_DOMAIN"
  | "TIMED_OUT";

export const AcmeDomainValidationFailureReason = Schema.Literals([
  "ACCESS_DENIED",
  "DOMAIN_MISMATCH",
  "DOMAIN_NOT_ALLOWED",
  "ENDPOINT_NOT_ACTIVE",
  "HOSTED_ZONE_NOT_FOUND",
  "INTERNAL_FAILURE",
  "INVALID_CHANGE_BATCH",
  "INVALID_PUBLIC_DOMAIN",
  "TIMED_OUT",
]).annotate({ identifier: "AcmeDomainValidationFailureReason" });

export type FailureDetails = {
  readonly Reason?: AcmeDomainValidationFailureReason;
  readonly Message?: string;
};

export const FailureDetails = Schema.Struct({
  Reason: Schema.optionalKey(AcmeDomainValidationFailureReason),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FailureDetails" });

export type AcmeDomainValidation = {
  readonly AcmeDomainValidationArn?: string;
  readonly AcmeEndpointArn?: string;
  readonly DomainName?: string;
  readonly PrevalidationType?: PrevalidationType;
  readonly PrevalidationDetails?: PrevalidationDetails;
  readonly Status?: AcmeDomainValidationStatus;
  readonly FailureDetails?: FailureDetails;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeDomainValidation = Schema.Struct({
  AcmeDomainValidationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
        }),
      ),
  ),
  PrevalidationType: Schema.optionalKey(PrevalidationType),
  PrevalidationDetails: Schema.optionalKey(PrevalidationDetails),
  Status: Schema.optionalKey(AcmeDomainValidationStatus),
  FailureDetails: Schema.optionalKey(FailureDetails),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeDomainValidation" });

export type AcmeEndpointStatus = "CREATING" | "ACTIVE" | "DELETING" | "FAILED";

export const AcmeEndpointStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "AcmeEndpointStatus" });

export type AcmeEndpoint = {
  readonly AcmeEndpointArn?: string;
  readonly EndpointUrl?: string;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: string;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: globalThis.ReadonlyArray<Tag>;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeEndpoint = Schema.Struct({
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(AcmeEndpointStatus),
  FailureReason: Schema.optionalKey(Schema.String),
  AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
  Contact: Schema.optionalKey(AcmeContact),
  CertificateAuthority: Schema.optionalKey(CertificateAuthority),
  CertificateTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeEndpoint" });

export type CertificateManagedBy = "CLOUDFRONT";

export const CertificateManagedBy = Schema.Literal("CLOUDFRONT").annotate({
  identifier: "CertificateManagedBy",
});

export type DomainStatus = "PENDING_VALIDATION" | "SUCCESS" | "FAILED";

export const DomainStatus = Schema.Literals([
  "PENDING_VALIDATION",
  "SUCCESS",
  "FAILED",
]).annotate({ identifier: "DomainStatus" });

export type HttpRedirect = {
  readonly RedirectFrom?: string;
  readonly RedirectTo?: string;
};

export const HttpRedirect = Schema.Struct({
  RedirectFrom: Schema.optionalKey(Schema.String),
  RedirectTo: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpRedirect" });

export type ValidationMethod = "EMAIL" | "DNS" | "HTTP";

export const ValidationMethod = Schema.Literals([
  "EMAIL",
  "DNS",
  "HTTP",
]).annotate({ identifier: "ValidationMethod" });

export type DomainValidation = {
  readonly DomainName: string;
  readonly ValidationEmails?: globalThis.ReadonlyArray<string>;
  readonly ValidationDomain?: string;
  readonly ValidationStatus?: DomainStatus;
  readonly ResourceRecord?: ResourceRecord;
  readonly HttpRedirect?: HttpRedirect;
  readonly ValidationMethod?: ValidationMethod;
};

export const DomainValidation = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
  ValidationEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  ValidationDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
        }),
      ),
  ),
  ValidationStatus: Schema.optionalKey(DomainStatus),
  ResourceRecord: Schema.optionalKey(ResourceRecord),
  HttpRedirect: Schema.optionalKey(HttpRedirect),
  ValidationMethod: Schema.optionalKey(ValidationMethod),
}).annotate({ identifier: "DomainValidation" });

export type CertificateStatus =
  | "PENDING_VALIDATION"
  | "ISSUED"
  | "INACTIVE"
  | "EXPIRED"
  | "VALIDATION_TIMED_OUT"
  | "REVOKED"
  | "FAILED";

export const CertificateStatus = Schema.Literals([
  "PENDING_VALIDATION",
  "ISSUED",
  "INACTIVE",
  "EXPIRED",
  "VALIDATION_TIMED_OUT",
  "REVOKED",
  "FAILED",
]).annotate({ identifier: "CertificateStatus" });

export type RevocationReason =
  | "UNSPECIFIED"
  | "KEY_COMPROMISE"
  | "CA_COMPROMISE"
  | "AFFILIATION_CHANGED"
  | "SUPERCEDED"
  | "SUPERSEDED"
  | "CESSATION_OF_OPERATION"
  | "CERTIFICATE_HOLD"
  | "REMOVE_FROM_CRL"
  | "PRIVILEGE_WITHDRAWN"
  | "A_A_COMPROMISE";

export const RevocationReason = Schema.Literals([
  "UNSPECIFIED",
  "KEY_COMPROMISE",
  "CA_COMPROMISE",
  "AFFILIATION_CHANGED",
  "SUPERCEDED",
  "SUPERSEDED",
  "CESSATION_OF_OPERATION",
  "CERTIFICATE_HOLD",
  "REMOVE_FROM_CRL",
  "PRIVILEGE_WITHDRAWN",
  "A_A_COMPROMISE",
]).annotate({ identifier: "RevocationReason" });

export type KeyAlgorithm =
  | "RSA_1024"
  | "RSA_2048"
  | "RSA_3072"
  | "RSA_4096"
  | "EC_prime256v1"
  | "EC_secp384r1"
  | "EC_secp521r1";

export const KeyAlgorithm = Schema.Literals([
  "RSA_1024",
  "RSA_2048",
  "RSA_3072",
  "RSA_4096",
  "EC_prime256v1",
  "EC_secp384r1",
  "EC_secp521r1",
]).annotate({ identifier: "KeyAlgorithm" });

export type FailureReason =
  | "NO_AVAILABLE_CONTACTS"
  | "ADDITIONAL_VERIFICATION_REQUIRED"
  | "DOMAIN_NOT_ALLOWED"
  | "INVALID_PUBLIC_DOMAIN"
  | "DOMAIN_VALIDATION_DENIED"
  | "CAA_ERROR"
  | "PCA_LIMIT_EXCEEDED"
  | "PCA_INVALID_ARN"
  | "PCA_INVALID_STATE"
  | "PCA_REQUEST_FAILED"
  | "PCA_NAME_CONSTRAINTS_VALIDATION"
  | "PCA_RESOURCE_NOT_FOUND"
  | "PCA_INVALID_ARGS"
  | "PCA_INVALID_DURATION"
  | "PCA_ACCESS_DENIED"
  | "SLR_NOT_FOUND"
  | "OTHER";

export const FailureReason = Schema.Literals([
  "NO_AVAILABLE_CONTACTS",
  "ADDITIONAL_VERIFICATION_REQUIRED",
  "DOMAIN_NOT_ALLOWED",
  "INVALID_PUBLIC_DOMAIN",
  "DOMAIN_VALIDATION_DENIED",
  "CAA_ERROR",
  "PCA_LIMIT_EXCEEDED",
  "PCA_INVALID_ARN",
  "PCA_INVALID_STATE",
  "PCA_REQUEST_FAILED",
  "PCA_NAME_CONSTRAINTS_VALIDATION",
  "PCA_RESOURCE_NOT_FOUND",
  "PCA_INVALID_ARGS",
  "PCA_INVALID_DURATION",
  "PCA_ACCESS_DENIED",
  "SLR_NOT_FOUND",
  "OTHER",
]).annotate({ identifier: "FailureReason" });

export type CertificateType = "IMPORTED" | "AMAZON_ISSUED" | "PRIVATE";

export const CertificateType = Schema.Literals([
  "IMPORTED",
  "AMAZON_ISSUED",
  "PRIVATE",
]).annotate({ identifier: "CertificateType" });

export type RenewalStatus =
  | "PENDING_AUTO_RENEWAL"
  | "PENDING_VALIDATION"
  | "SUCCESS"
  | "FAILED";

export const RenewalStatus = Schema.Literals([
  "PENDING_AUTO_RENEWAL",
  "PENDING_VALIDATION",
  "SUCCESS",
  "FAILED",
]).annotate({ identifier: "RenewalStatus" });

export type RenewalSummary = {
  readonly RenewalStatus: RenewalStatus;
  readonly DomainValidationOptions: globalThis.ReadonlyArray<DomainValidation>;
  readonly RenewalStatusReason?: FailureReason;
  readonly UpdatedAt: number;
};

export const RenewalSummary = Schema.Struct({
  RenewalStatus: RenewalStatus,
  DomainValidationOptions: Schema.Array(DomainValidation)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
  RenewalStatusReason: Schema.optionalKey(FailureReason),
  UpdatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "RenewalSummary" });

export type KeyUsageName =
  | "DIGITAL_SIGNATURE"
  | "NON_REPUDIATION"
  | "KEY_ENCIPHERMENT"
  | "DATA_ENCIPHERMENT"
  | "KEY_AGREEMENT"
  | "CERTIFICATE_SIGNING"
  | "CRL_SIGNING"
  | "ENCIPHER_ONLY"
  | "DECIPHER_ONLY"
  | "ANY"
  | "CUSTOM";

export const KeyUsageName = Schema.Literals([
  "DIGITAL_SIGNATURE",
  "NON_REPUDIATION",
  "KEY_ENCIPHERMENT",
  "DATA_ENCIPHERMENT",
  "KEY_AGREEMENT",
  "CERTIFICATE_SIGNING",
  "CRL_SIGNING",
  "ENCIPHER_ONLY",
  "DECIPHER_ONLY",
  "ANY",
  "CUSTOM",
]).annotate({ identifier: "KeyUsageName" });

export type KeyUsage = { readonly Name?: KeyUsageName };

export const KeyUsage = Schema.Struct({
  Name: Schema.optionalKey(KeyUsageName),
}).annotate({ identifier: "KeyUsage" });

export type ExtendedKeyUsageName =
  | "TLS_WEB_SERVER_AUTHENTICATION"
  | "TLS_WEB_CLIENT_AUTHENTICATION"
  | "CODE_SIGNING"
  | "EMAIL_PROTECTION"
  | "TIME_STAMPING"
  | "OCSP_SIGNING"
  | "IPSEC_END_SYSTEM"
  | "IPSEC_TUNNEL"
  | "IPSEC_USER"
  | "ANY"
  | "NONE"
  | "CUSTOM";

export const ExtendedKeyUsageName = Schema.Literals([
  "TLS_WEB_SERVER_AUTHENTICATION",
  "TLS_WEB_CLIENT_AUTHENTICATION",
  "CODE_SIGNING",
  "EMAIL_PROTECTION",
  "TIME_STAMPING",
  "OCSP_SIGNING",
  "IPSEC_END_SYSTEM",
  "IPSEC_TUNNEL",
  "IPSEC_USER",
  "ANY",
  "NONE",
  "CUSTOM",
]).annotate({ identifier: "ExtendedKeyUsageName" });

export type ExtendedKeyUsage = {
  readonly Name?: ExtendedKeyUsageName;
  readonly OID?: string;
};

export const ExtendedKeyUsage = Schema.Struct({
  Name: Schema.optionalKey(ExtendedKeyUsageName),
  OID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExtendedKeyUsage" });

export type RenewalEligibility = "ELIGIBLE" | "INELIGIBLE";

export const RenewalEligibility = Schema.Literals([
  "ELIGIBLE",
  "INELIGIBLE",
]).annotate({ identifier: "RenewalEligibility" });

export type CertificateTransparencyLoggingPreference = "ENABLED" | "DISABLED";

export const CertificateTransparencyLoggingPreference = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "CertificateTransparencyLoggingPreference" });

export type CertificateExport = "ENABLED" | "DISABLED";

export const CertificateExport = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "CertificateExport" });

export type CertificateOptions = {
  readonly CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference;
  readonly Export?: CertificateExport;
  readonly ValidationMethod?: ValidationMethod;
};

export const CertificateOptions = Schema.Struct({
  CertificateTransparencyLoggingPreference: Schema.optionalKey(
    CertificateTransparencyLoggingPreference,
  ),
  Export: Schema.optionalKey(CertificateExport),
  ValidationMethod: Schema.optionalKey(ValidationMethod),
}).annotate({ identifier: "CertificateOptions" });

export type UpdateStatus = "PENDING_DOMAIN_VALIDATION" | "SUCCESS" | "FAILED";

export const UpdateStatus = Schema.Literals([
  "PENDING_DOMAIN_VALIDATION",
  "SUCCESS",
  "FAILED",
]).annotate({ identifier: "UpdateStatus" });

export type UpdateType = "DOMAIN_VALIDATION_METHOD";

export const UpdateType = Schema.Literal("DOMAIN_VALIDATION_METHOD").annotate({
  identifier: "UpdateType",
});

export type DomainValidationMethodUpdateSummary = {
  readonly From?: ValidationMethod;
  readonly To?: ValidationMethod;
};

export const DomainValidationMethodUpdateSummary = Schema.Struct({
  From: Schema.optionalKey(ValidationMethod),
  To: Schema.optionalKey(ValidationMethod),
}).annotate({ identifier: "DomainValidationMethodUpdateSummary" });

export type UpdateSummary = {
  readonly Status?: UpdateStatus;
  readonly Type?: UpdateType;
  readonly DomainValidationMethodUpdateSummary?: DomainValidationMethodUpdateSummary;
  readonly RequestedAt?: number;
  readonly UpdatedAt?: number;
};

export const UpdateSummary = Schema.Struct({
  Status: Schema.optionalKey(UpdateStatus),
  Type: Schema.optionalKey(UpdateType),
  DomainValidationMethodUpdateSummary: Schema.optionalKey(
    DomainValidationMethodUpdateSummary,
  ),
  RequestedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "UpdateSummary" });

export type CertificateKeyPairOrigin =
  | "AWS_MANAGED"
  | "ACME"
  | "CUSTOMER_PROVIDED";

export const CertificateKeyPairOrigin = Schema.Literals([
  "AWS_MANAGED",
  "ACME",
  "CUSTOMER_PROVIDED",
]).annotate({ identifier: "CertificateKeyPairOrigin" });

export type CertificateDetail = {
  readonly CertificateArn?: string;
  readonly DomainName?: string;
  readonly SubjectAlternativeNames?: globalThis.ReadonlyArray<string>;
  readonly ManagedBy?: CertificateManagedBy;
  readonly DomainValidationOptions?: globalThis.ReadonlyArray<DomainValidation>;
  readonly Serial?: string;
  readonly Subject?: string;
  readonly Issuer?: string;
  readonly CreatedAt?: number;
  readonly IssuedAt?: number;
  readonly ImportedAt?: number;
  readonly Status?: CertificateStatus;
  readonly RevokedAt?: number;
  readonly RevocationReason?: RevocationReason;
  readonly NotBefore?: number;
  readonly NotAfter?: number;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly SignatureAlgorithm?: string;
  readonly InUseBy?: globalThis.ReadonlyArray<string>;
  readonly FailureReason?: FailureReason;
  readonly Type?: CertificateType;
  readonly RenewalSummary?: RenewalSummary;
  readonly KeyUsages?: globalThis.ReadonlyArray<KeyUsage>;
  readonly ExtendedKeyUsages?: globalThis.ReadonlyArray<ExtendedKeyUsage>;
  readonly CertificateAuthorityArn?: string;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly Options?: CertificateOptions;
  readonly UpdateSummary?: UpdateSummary;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly AcmeEndpointArn?: string;
  readonly AcmeAccountId?: string;
};

export const CertificateDetail = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
        }),
      ),
  ),
  SubjectAlternativeNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ManagedBy: Schema.optionalKey(CertificateManagedBy),
  DomainValidationOptions: Schema.optionalKey(
    Schema.Array(DomainValidation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Serial: Schema.optionalKey(Schema.String),
  Subject: Schema.optionalKey(Schema.String),
  Issuer: Schema.optionalKey(Schema.String),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  IssuedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(CertificateStatus),
  RevokedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RevocationReason: Schema.optionalKey(RevocationReason),
  NotBefore: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NotAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
  SignatureAlgorithm: Schema.optionalKey(Schema.String),
  InUseBy: Schema.optionalKey(Schema.Array(Schema.String)),
  FailureReason: Schema.optionalKey(FailureReason),
  Type: Schema.optionalKey(CertificateType),
  RenewalSummary: Schema.optionalKey(RenewalSummary),
  KeyUsages: Schema.optionalKey(Schema.Array(KeyUsage)),
  ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsage)),
  CertificateAuthorityArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  RenewalEligibility: Schema.optionalKey(RenewalEligibility),
  Options: Schema.optionalKey(CertificateOptions),
  UpdateSummary: Schema.optionalKey(UpdateSummary),
  CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
  AcmeEndpointArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  AcmeAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
}).annotate({ identifier: "CertificateDetail" });

export type ExpiryEventsConfiguration = { readonly DaysBeforeExpiry?: number };

export const ExpiryEventsConfiguration = Schema.Struct({
  DaysBeforeExpiry: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({ identifier: "ExpiryEventsConfiguration" });

export type AcmeAccountSummary = {
  readonly AccountUrl?: string;
  readonly PublicKeyThumbprint?: string;
  readonly Status?: AcmeAccountStatus;
  readonly CreatedAt?: number;
  readonly AcmeExternalAccountBindingArn?: string;
  readonly Contacts?: globalThis.ReadonlyArray<string>;
};

export const AcmeAccountSummary = Schema.Struct({
  AccountUrl: Schema.optionalKey(Schema.String),
  PublicKeyThumbprint: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(AcmeAccountStatus),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AcmeExternalAccountBindingArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  Contacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ format: "password" }),
  ),
}).annotate({ identifier: "AcmeAccountSummary" });

export type AcmeDomainValidationSummary = {
  readonly AcmeDomainValidationArn?: string;
  readonly AcmeEndpointArn?: string;
  readonly DomainName?: string;
  readonly PrevalidationType?: PrevalidationType;
  readonly PrevalidationDetails?: PrevalidationDetails;
  readonly Status?: AcmeDomainValidationStatus;
  readonly FailureDetails?: FailureDetails;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeDomainValidationSummary = Schema.Struct({
  AcmeDomainValidationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
        }),
      ),
  ),
  PrevalidationType: Schema.optionalKey(PrevalidationType),
  PrevalidationDetails: Schema.optionalKey(PrevalidationDetails),
  Status: Schema.optionalKey(AcmeDomainValidationStatus),
  FailureDetails: Schema.optionalKey(FailureDetails),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeDomainValidationSummary" });

export type AcmeEndpointSummary = {
  readonly AcmeEndpointArn?: string;
  readonly EndpointUrl?: string;
  readonly Status?: AcmeEndpointStatus;
  readonly FailureReason?: string;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
  readonly CertificateTags?: globalThis.ReadonlyArray<Tag>;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeEndpointSummary = Schema.Struct({
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(AcmeEndpointStatus),
  FailureReason: Schema.optionalKey(Schema.String),
  AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
  Contact: Schema.optionalKey(AcmeContact),
  CertificateAuthority: Schema.optionalKey(CertificateAuthority),
  CertificateTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeEndpointSummary" });

export type AcmeExternalAccountBindingSummary = {
  readonly AcmeExternalAccountBindingArn?: string;
  readonly AcmeEndpointArn?: string;
  readonly RoleArn?: string;
  readonly ExpiresAt?: number;
  readonly RevokedAt?: number;
  readonly LastUsedAt?: number;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const AcmeExternalAccountBindingSummary = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ExpiresAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RevokedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastUsedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AcmeExternalAccountBindingSummary" });

export type EmailValidationChallenge = {
  readonly ValidationEmails?: globalThis.ReadonlyArray<string>;
  readonly ValidationDomain?: string;
};

export const EmailValidationChallenge = Schema.Struct({
  ValidationEmails: Schema.optionalKey(Schema.Array(Schema.String)),
  ValidationDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
        }),
      ),
  ),
}).annotate({ identifier: "EmailValidationChallenge" });

export type DnsValidationChallenge = {
  readonly ResourceRecord?: ResourceRecord;
};

export const DnsValidationChallenge = Schema.Struct({
  ResourceRecord: Schema.optionalKey(ResourceRecord),
}).annotate({ identifier: "DnsValidationChallenge" });

export type ValidationChallenge =
  | { readonly EmailValidationChallenge: EmailValidationChallenge }
  | { readonly DnsValidationChallenge: DnsValidationChallenge };

export const ValidationChallenge = Schema.Union(
  [
    Schema.Struct({
      EmailValidationChallenge: EmailValidationChallenge,
    }).annotate({ title: "EmailValidationChallenge" }),
    Schema.Struct({ DnsValidationChallenge: DnsValidationChallenge }).annotate({
      title: "DnsValidationChallenge",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ValidationChallenge" });

export type ValidationConfiguration = {
  readonly ValidationMethod?: ValidationMethod;
  readonly ValidationChallenge?: ValidationChallenge;
  readonly ValidationStatus?: DomainStatus;
};

export const ValidationConfiguration = Schema.Struct({
  ValidationMethod: Schema.optionalKey(ValidationMethod),
  ValidationChallenge: Schema.optionalKey(ValidationChallenge),
  ValidationStatus: Schema.optionalKey(DomainStatus),
}).annotate({ identifier: "ValidationConfiguration" });

export type DomainValidationSummary = {
  readonly DomainName: string;
  readonly ActiveValidationConfiguration?: ValidationConfiguration;
  readonly RequestedValidationConfiguration?: ValidationConfiguration;
};

export const DomainValidationSummary = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
  ActiveValidationConfiguration: Schema.optionalKey(ValidationConfiguration),
  RequestedValidationConfiguration: Schema.optionalKey(ValidationConfiguration),
}).annotate({ identifier: "DomainValidationSummary" });

export type Filters = {
  readonly extendedKeyUsage?: globalThis.ReadonlyArray<ExtendedKeyUsageName>;
  readonly keyUsage?: globalThis.ReadonlyArray<KeyUsageName>;
  readonly keyTypes?: globalThis.ReadonlyArray<KeyAlgorithm>;
  readonly exportOption?: CertificateExport;
  readonly managedBy?: CertificateManagedBy;
};

export const Filters = Schema.Struct({
  extendedKeyUsage: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
  keyUsage: Schema.optionalKey(Schema.Array(KeyUsageName)),
  keyTypes: Schema.optionalKey(Schema.Array(KeyAlgorithm)),
  exportOption: Schema.optionalKey(CertificateExport),
  managedBy: Schema.optionalKey(CertificateManagedBy),
}).annotate({ identifier: "Filters" });

export type SortBy = "CREATED_AT";

export const SortBy = Schema.Literal("CREATED_AT").annotate({
  identifier: "SortBy",
});

export type SortOrder = "ASCENDING" | "DESCENDING";

export const SortOrder = Schema.Literals(["ASCENDING", "DESCENDING"]).annotate({
  identifier: "SortOrder",
});

export type CertificateSummary = {
  readonly CertificateArn?: string;
  readonly DomainName?: string;
  readonly SubjectAlternativeNameSummaries?: globalThis.ReadonlyArray<string>;
  readonly HasAdditionalSubjectAlternativeNames?: boolean;
  readonly Status?: CertificateStatus;
  readonly Type?: CertificateType;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly KeyUsages?: globalThis.ReadonlyArray<KeyUsageName>;
  readonly ExtendedKeyUsages?: globalThis.ReadonlyArray<ExtendedKeyUsageName>;
  readonly ExportOption?: CertificateExport;
  readonly InUse?: boolean;
  readonly Exported?: boolean;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly NotBefore?: number;
  readonly NotAfter?: number;
  readonly CreatedAt?: number;
  readonly IssuedAt?: number;
  readonly ImportedAt?: number;
  readonly RevokedAt?: number;
  readonly ManagedBy?: CertificateManagedBy;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
};

export const CertificateSummary = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
        }),
      ),
  ),
  SubjectAlternativeNameSummaries: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  HasAdditionalSubjectAlternativeNames: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(CertificateStatus),
  Type: Schema.optionalKey(CertificateType),
  KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
  KeyUsages: Schema.optionalKey(Schema.Array(KeyUsageName)),
  ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
  ExportOption: Schema.optionalKey(CertificateExport),
  InUse: Schema.optionalKey(Schema.Boolean),
  Exported: Schema.optionalKey(Schema.Boolean),
  RenewalEligibility: Schema.optionalKey(RenewalEligibility),
  NotBefore: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NotAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  IssuedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RevokedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ManagedBy: Schema.optionalKey(CertificateManagedBy),
  CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
}).annotate({ identifier: "CertificateSummary" });

export type DomainValidationOption = {
  readonly DomainName: string;
  readonly ValidationDomain: string;
};

export const DomainValidationOption = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
  ValidationDomain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
}).annotate({ identifier: "DomainValidationOption" });

export type ComparisonOperator = "CONTAINS" | "EQUALS";

export const ComparisonOperator = Schema.Literals([
  "CONTAINS",
  "EQUALS",
]).annotate({ identifier: "ComparisonOperator" });

export type CommonNameFilter = {
  readonly Value: string;
  readonly ComparisonOperator: ComparisonOperator;
};

export const CommonNameFilter = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ComparisonOperator: ComparisonOperator,
}).annotate({ identifier: "CommonNameFilter" });

export type SubjectFilter = { readonly CommonName: CommonNameFilter };

export const SubjectFilter = Schema.Union(
  [
    Schema.Struct({ CommonName: CommonNameFilter }).annotate({
      title: "CommonName",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SubjectFilter" });

export type DnsNameFilter = {
  readonly Value: string;
  readonly ComparisonOperator: ComparisonOperator;
};

export const DnsNameFilter = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ComparisonOperator: ComparisonOperator,
}).annotate({ identifier: "DnsNameFilter" });

export type SubjectAlternativeNameFilter = { readonly DnsName: DnsNameFilter };

export const SubjectAlternativeNameFilter = Schema.Union(
  [Schema.Struct({ DnsName: DnsNameFilter }).annotate({ title: "DnsName" })],
  { mode: "oneOf" },
).annotate({ identifier: "SubjectAlternativeNameFilter" });

export type TimestampRange = { readonly Start?: number; readonly End?: number };

export const TimestampRange = Schema.Struct({
  Start: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  End: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TimestampRange" });

export type X509AttributeFilter =
  | { readonly Subject: SubjectFilter }
  | { readonly SubjectAlternativeName: SubjectAlternativeNameFilter }
  | { readonly ExtendedKeyUsage: ExtendedKeyUsageName }
  | { readonly KeyUsage: KeyUsageName }
  | { readonly KeyAlgorithm: KeyAlgorithm }
  | { readonly SerialNumber: string }
  | { readonly NotAfter: TimestampRange }
  | { readonly NotBefore: TimestampRange };

export const X509AttributeFilter = Schema.Union(
  [
    Schema.Struct({ Subject: SubjectFilter }).annotate({ title: "Subject" }),
    Schema.Struct({
      SubjectAlternativeName: SubjectAlternativeNameFilter,
    }).annotate({ title: "SubjectAlternativeName" }),
    Schema.Struct({ ExtendedKeyUsage: ExtendedKeyUsageName }).annotate({
      title: "ExtendedKeyUsage",
    }),
    Schema.Struct({ KeyUsage: KeyUsageName }).annotate({ title: "KeyUsage" }),
    Schema.Struct({ KeyAlgorithm: KeyAlgorithm }).annotate({
      title: "KeyAlgorithm",
    }),
    Schema.Struct({
      SerialNumber: Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(59).annotate({
            expected: "a string with at most 59 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$",
          }),
        ),
    }).annotate({ title: "SerialNumber" }),
    Schema.Struct({ NotAfter: TimestampRange }).annotate({ title: "NotAfter" }),
    Schema.Struct({ NotBefore: TimestampRange }).annotate({
      title: "NotBefore",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "X509AttributeFilter" });

export type AcmCertificateMetadataFilter =
  | { readonly Status: CertificateStatus }
  | { readonly RenewalStatus: RenewalStatus }
  | { readonly Type: CertificateType }
  | { readonly InUse: boolean }
  | { readonly Exported: boolean }
  | { readonly ExportOption: CertificateExport }
  | { readonly ManagedBy: CertificateManagedBy }
  | { readonly ValidationMethod: ValidationMethod }
  | { readonly CertificateKeyPairOrigin: CertificateKeyPairOrigin }
  | { readonly AcmeEndpointArn: string }
  | { readonly AcmeAccountId: string };

export const AcmCertificateMetadataFilter = Schema.Union(
  [
    Schema.Struct({ Status: CertificateStatus }).annotate({ title: "Status" }),
    Schema.Struct({ RenewalStatus: RenewalStatus }).annotate({
      title: "RenewalStatus",
    }),
    Schema.Struct({ Type: CertificateType }).annotate({ title: "Type" }),
    Schema.Struct({ InUse: Schema.Boolean }).annotate({ title: "InUse" }),
    Schema.Struct({ Exported: Schema.Boolean }).annotate({ title: "Exported" }),
    Schema.Struct({ ExportOption: CertificateExport }).annotate({
      title: "ExportOption",
    }),
    Schema.Struct({ ManagedBy: CertificateManagedBy }).annotate({
      title: "ManagedBy",
    }),
    Schema.Struct({ ValidationMethod: ValidationMethod }).annotate({
      title: "ValidationMethod",
    }),
    Schema.Struct({
      CertificateKeyPairOrigin: CertificateKeyPairOrigin,
    }).annotate({ title: "CertificateKeyPairOrigin" }),
    Schema.Struct({
      AcmeEndpointArn: Schema.String.check(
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
            new globalThis.RegExp(
              "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          }),
        ),
    }).annotate({ title: "AcmeEndpointArn" }),
    Schema.Struct({
      AcmeAccountId: Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
    }).annotate({ title: "AcmeAccountId" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AcmCertificateMetadataFilter" });

export type CertificateFilter =
  | { readonly CertificateArn: string }
  | { readonly X509AttributeFilter: X509AttributeFilter }
  | { readonly AcmCertificateMetadataFilter: AcmCertificateMetadataFilter };

export const CertificateFilter = Schema.Union(
  [
    Schema.Struct({
      CertificateArn: Schema.String.check(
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
            new globalThis.RegExp(
              "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          }),
        ),
    }).annotate({ title: "CertificateArn" }),
    Schema.Struct({ X509AttributeFilter: X509AttributeFilter }).annotate({
      title: "X509AttributeFilter",
    }),
    Schema.Struct({
      AcmCertificateMetadataFilter: AcmCertificateMetadataFilter,
    }).annotate({ title: "AcmCertificateMetadataFilter" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CertificateFilter" });

export type CertificateFilterStatement =
  | { readonly And: globalThis.ReadonlyArray<CertificateFilterStatement> }
  | { readonly Or: globalThis.ReadonlyArray<CertificateFilterStatement> }
  | { readonly Not: CertificateFilterStatement }
  | { readonly Filter: CertificateFilter };

export const CertificateFilterStatement = Schema.Union(
  [
    Schema.Struct({
      And: Schema.Array(
        Schema.suspend(
          (): Schema.Codec<CertificateFilterStatement> =>
            CertificateFilterStatement,
        ),
      )
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
    }).annotate({ title: "And" }),
    Schema.Struct({
      Or: Schema.Array(
        Schema.suspend(
          (): Schema.Codec<CertificateFilterStatement> =>
            CertificateFilterStatement,
        ),
      )
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
    }).annotate({ title: "Or" }),
    Schema.Struct({
      Not: Schema.suspend(
        (): Schema.Codec<CertificateFilterStatement> =>
          CertificateFilterStatement,
      ),
    }).annotate({ title: "Not" }),
    Schema.Struct({ Filter: CertificateFilter }).annotate({ title: "Filter" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CertificateFilterStatement" });

export type SearchCertificatesSortBy =
  | "CREATED_AT"
  | "NOT_AFTER"
  | "STATUS"
  | "RENEWAL_STATUS"
  | "EXPORTED"
  | "IN_USE"
  | "NOT_BEFORE"
  | "KEY_ALGORITHM"
  | "TYPE"
  | "CERTIFICATE_ARN"
  | "COMMON_NAME"
  | "REVOKED_AT"
  | "RENEWAL_ELIGIBILITY"
  | "ISSUED_AT"
  | "MANAGED_BY"
  | "EXPORT_OPTION"
  | "VALIDATION_METHOD"
  | "IMPORTED_AT"
  | "ACME_ENDPOINT_ARN"
  | "ACME_ACCOUNT_ID"
  | "CERTIFICATE_KEY_PAIR_ORIGIN";

export const SearchCertificatesSortBy = Schema.Literals([
  "CREATED_AT",
  "NOT_AFTER",
  "STATUS",
  "RENEWAL_STATUS",
  "EXPORTED",
  "IN_USE",
  "NOT_BEFORE",
  "KEY_ALGORITHM",
  "TYPE",
  "CERTIFICATE_ARN",
  "COMMON_NAME",
  "REVOKED_AT",
  "RENEWAL_ELIGIBILITY",
  "ISSUED_AT",
  "MANAGED_BY",
  "EXPORT_OPTION",
  "VALIDATION_METHOD",
  "IMPORTED_AT",
  "ACME_ENDPOINT_ARN",
  "ACME_ACCOUNT_ID",
  "CERTIFICATE_KEY_PAIR_ORIGIN",
]).annotate({ identifier: "SearchCertificatesSortBy" });

export type SearchCertificatesSortOrder = "ASCENDING" | "DESCENDING";

export const SearchCertificatesSortOrder = Schema.Literals([
  "ASCENDING",
  "DESCENDING",
]).annotate({ identifier: "SearchCertificatesSortOrder" });

export type CustomAttribute = {
  readonly ObjectIdentifier?: string;
  readonly Value?: string;
};

export const CustomAttribute = Schema.Struct({
  ObjectIdentifier: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomAttribute" });

export type DistinguishedName = {
  readonly CommonName?: string;
  readonly DomainComponents?: globalThis.ReadonlyArray<string>;
  readonly Country?: string;
  readonly CustomAttributes?: globalThis.ReadonlyArray<CustomAttribute>;
  readonly DistinguishedNameQualifier?: string;
  readonly GenerationQualifier?: string;
  readonly GivenName?: string;
  readonly Initials?: string;
  readonly Locality?: string;
  readonly Organization?: string;
  readonly OrganizationalUnit?: string;
  readonly Pseudonym?: string;
  readonly SerialNumber?: string;
  readonly State?: string;
  readonly Surname?: string;
  readonly Title?: string;
};

export const DistinguishedName = Schema.Struct({
  CommonName: Schema.optionalKey(Schema.String),
  DomainComponents: Schema.optionalKey(Schema.Array(Schema.String)),
  Country: Schema.optionalKey(Schema.String),
  CustomAttributes: Schema.optionalKey(Schema.Array(CustomAttribute)),
  DistinguishedNameQualifier: Schema.optionalKey(Schema.String),
  GenerationQualifier: Schema.optionalKey(Schema.String),
  GivenName: Schema.optionalKey(Schema.String),
  Initials: Schema.optionalKey(Schema.String),
  Locality: Schema.optionalKey(Schema.String),
  Organization: Schema.optionalKey(Schema.String),
  OrganizationalUnit: Schema.optionalKey(Schema.String),
  Pseudonym: Schema.optionalKey(Schema.String),
  SerialNumber: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  Surname: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DistinguishedName" });

export type OtherName = {
  readonly ObjectIdentifier?: string;
  readonly Value?: string;
};

export const OtherName = Schema.Struct({
  ObjectIdentifier: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OtherName" });

export type GeneralName =
  | { readonly DirectoryName: DistinguishedName }
  | { readonly DnsName: string }
  | { readonly IpAddress: string }
  | { readonly OtherName: OtherName }
  | { readonly RegisteredId: string }
  | { readonly Rfc822Name: string }
  | { readonly UniformResourceIdentifier: string };

export const GeneralName = Schema.Union(
  [
    Schema.Struct({ DirectoryName: DistinguishedName }).annotate({
      title: "DirectoryName",
    }),
    Schema.Struct({ DnsName: Schema.String }).annotate({ title: "DnsName" }),
    Schema.Struct({ IpAddress: Schema.String }).annotate({
      title: "IpAddress",
    }),
    Schema.Struct({ OtherName: OtherName }).annotate({ title: "OtherName" }),
    Schema.Struct({ RegisteredId: Schema.String }).annotate({
      title: "RegisteredId",
    }),
    Schema.Struct({ Rfc822Name: Schema.String }).annotate({
      title: "Rfc822Name",
    }),
    Schema.Struct({ UniformResourceIdentifier: Schema.String }).annotate({
      title: "UniformResourceIdentifier",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GeneralName" });

export type X509Attributes = {
  readonly Issuer?: DistinguishedName;
  readonly Subject?: DistinguishedName;
  readonly SubjectAlternativeNames?: globalThis.ReadonlyArray<GeneralName>;
  readonly ExtendedKeyUsages?: globalThis.ReadonlyArray<ExtendedKeyUsageName>;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly KeyUsages?: globalThis.ReadonlyArray<KeyUsageName>;
  readonly SerialNumber?: string;
  readonly NotAfter?: number;
  readonly NotBefore?: number;
};

export const X509Attributes = Schema.Struct({
  Issuer: Schema.optionalKey(DistinguishedName),
  Subject: Schema.optionalKey(DistinguishedName),
  SubjectAlternativeNames: Schema.optionalKey(Schema.Array(GeneralName)),
  ExtendedKeyUsages: Schema.optionalKey(Schema.Array(ExtendedKeyUsageName)),
  KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
  KeyUsages: Schema.optionalKey(Schema.Array(KeyUsageName)),
  SerialNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(59).annotate({
          expected: "a string with at most 59 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{2}(:[0-9a-f]{2}){1,19}$",
        }),
      ),
  ),
  NotAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NotBefore: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "X509Attributes" });

export type AcmCertificateMetadata = {
  readonly CreatedAt?: number;
  readonly Exported?: boolean;
  readonly ImportedAt?: number;
  readonly InUse?: boolean;
  readonly IssuedAt?: number;
  readonly RenewalEligibility?: RenewalEligibility;
  readonly RevokedAt?: number;
  readonly Status?: CertificateStatus;
  readonly RenewalStatus?: RenewalStatus;
  readonly Type?: CertificateType;
  readonly ExportOption?: CertificateExport;
  readonly ManagedBy?: CertificateManagedBy;
  readonly ValidationMethod?: ValidationMethod;
  readonly CertificateKeyPairOrigin?: CertificateKeyPairOrigin;
  readonly AcmeEndpointArn?: string;
  readonly AcmeAccountId?: string;
};

export const AcmCertificateMetadata = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Exported: Schema.optionalKey(Schema.Boolean),
  ImportedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  InUse: Schema.optionalKey(Schema.Boolean),
  IssuedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RenewalEligibility: Schema.optionalKey(RenewalEligibility),
  RevokedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(CertificateStatus),
  RenewalStatus: Schema.optionalKey(RenewalStatus),
  Type: Schema.optionalKey(CertificateType),
  ExportOption: Schema.optionalKey(CertificateExport),
  ManagedBy: Schema.optionalKey(CertificateManagedBy),
  ValidationMethod: Schema.optionalKey(ValidationMethod),
  CertificateKeyPairOrigin: Schema.optionalKey(CertificateKeyPairOrigin),
  AcmeEndpointArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  AcmeAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AcmCertificateMetadata" });

export type CertificateMetadata = {
  readonly AcmCertificateMetadata: AcmCertificateMetadata;
};

export const CertificateMetadata = Schema.Union(
  [
    Schema.Struct({ AcmCertificateMetadata: AcmCertificateMetadata }).annotate({
      title: "AcmCertificateMetadata",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CertificateMetadata" });

export type CertificateSearchResult = {
  readonly CertificateArn?: string;
  readonly X509Attributes?: X509Attributes;
  readonly CertificateMetadata?: CertificateMetadata;
};

export const CertificateSearchResult = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  X509Attributes: Schema.optionalKey(X509Attributes),
  CertificateMetadata: Schema.optionalKey(CertificateMetadata),
}).annotate({ identifier: "CertificateSearchResult" });

export type AddTagsToCertificateRequest = {
  readonly CertificateArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsToCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type InvalidArnException = { readonly message?: string };

export const InvalidArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTagException = { readonly message?: string };

export const InvalidTagException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagPolicyException = { readonly message?: string };

export const TagPolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = {
  readonly message?: string;
  readonly throttlingReasons?: globalThis.ReadonlyArray<ThrottlingReason>;
};

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  throttlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
});

export type TooManyTagsException = { readonly message?: string };

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateAcmeDomainValidationRequest = {
  readonly IdempotencyToken?: string;
  readonly AcmeEndpointArn: string;
  readonly DomainName: string;
  readonly PrevalidationOptions: PrevalidationOptions;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAcmeDomainValidationRequest = Schema.Struct({
  IdempotencyToken: Schema.optionalKey(Schema.String),
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
      }),
    ),
  PrevalidationOptions: PrevalidationOptions,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateAcmeDomainValidationResponse = {
  readonly AcmeDomainValidationArn: string;
};

export const CreateAcmeDomainValidationResponse = Schema.Struct({
  AcmeDomainValidationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AccessDeniedException = { readonly Message?: string };

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InternalServerException = { readonly message?: string };

export const InternalServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateAcmeEndpointRequest = {
  readonly IdempotencyToken?: string;
  readonly AuthorizationBehavior: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority: CertificateAuthority;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CertificateTags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAcmeEndpointRequest = Schema.Struct({
  IdempotencyToken: Schema.optionalKey(Schema.String),
  AuthorizationBehavior: AcmeAuthorizationBehavior,
  Contact: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<AcmeContact> => AcmeContact).annotate({
      default: "REQUIRED",
    }),
  ),
  CertificateAuthority: CertificateAuthority,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  CertificateTags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateAcmeEndpointResponse = { readonly AcmeEndpointArn?: string };

export const CreateAcmeEndpointResponse = Schema.Struct({
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
        }),
      ),
  ),
});

export type CreateAcmeExternalAccountBindingRequest = {
  readonly IdempotencyToken?: string;
  readonly AcmeEndpointArn: string;
  readonly RoleArn: string;
  readonly Expiration?: Expiration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAcmeExternalAccountBindingRequest = Schema.Struct({
  IdempotencyToken: Schema.optionalKey(Schema.String),
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
  RoleArn: Schema.String.check(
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
        new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$",
      }),
    ),
  Expiration: Schema.optionalKey(Expiration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type CreateAcmeExternalAccountBindingResponse = {
  readonly ExternalAccountBinding?: AcmeExternalAccountBinding;
};

export const CreateAcmeExternalAccountBindingResponse = Schema.Struct({
  ExternalAccountBinding: Schema.optionalKey(AcmeExternalAccountBinding),
});

export type DeleteAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: string;
};

export const DeleteAcmeDomainValidationRequest = Schema.Struct({
  AcmeDomainValidationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DeleteAcmeEndpointRequest = { readonly AcmeEndpointArn: string };

export const DeleteAcmeEndpointRequest = Schema.Struct({
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DeleteAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: string;
};

export const DeleteAcmeExternalAccountBindingRequest = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DeleteCertificateRequest = { readonly CertificateArn: string };

export const DeleteCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type ResourceInUseException = { readonly message?: string };

export const ResourceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeAcmeAccountRequest = {
  readonly AcmeEndpointArn: string;
  readonly AccountUrl: string;
};

export const DescribeAcmeAccountRequest = Schema.Struct({
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
  AccountUrl: Schema.String,
});

export type DescribeAcmeAccountResponse = {
  readonly AcmeAccount?: AcmeAccount;
};

export const DescribeAcmeAccountResponse = Schema.Struct({
  AcmeAccount: Schema.optionalKey(AcmeAccount),
});

export type DescribeAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: string;
};

export const DescribeAcmeDomainValidationRequest = Schema.Struct({
  AcmeDomainValidationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DescribeAcmeDomainValidationResponse = {
  readonly AcmeDomainValidation?: AcmeDomainValidation;
};

export const DescribeAcmeDomainValidationResponse = Schema.Struct({
  AcmeDomainValidation: Schema.optionalKey(AcmeDomainValidation),
});

export type DescribeAcmeEndpointRequest = { readonly AcmeEndpointArn: string };

export const DescribeAcmeEndpointRequest = Schema.Struct({
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DescribeAcmeEndpointResponse = {
  readonly AcmeEndpoint?: AcmeEndpoint;
};

export const DescribeAcmeEndpointResponse = Schema.Struct({
  AcmeEndpoint: Schema.optionalKey(AcmeEndpoint),
});

export type DescribeAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: string;
};

export const DescribeAcmeExternalAccountBindingRequest = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type DescribeAcmeExternalAccountBindingResponse = {
  readonly ExternalAccountBinding?: AcmeExternalAccountBinding;
};

export const DescribeAcmeExternalAccountBindingResponse = Schema.Struct({
  ExternalAccountBinding: Schema.optionalKey(AcmeExternalAccountBinding),
});

export type DescribeCertificateRequest = { readonly CertificateArn: string };

export const DescribeCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type DescribeCertificateResponse = {
  readonly Certificate?: CertificateDetail;
};

export const DescribeCertificateResponse = Schema.Struct({
  Certificate: Schema.optionalKey(CertificateDetail),
});

export type ExportCertificateRequest = {
  readonly CertificateArn: string;
  readonly Passphrase: string;
};

export const ExportCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Passphrase: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
});

export type ExportCertificateResponse = {
  readonly Certificate?: string;
  readonly CertificateChain?: string;
  readonly PrivateKey?: string;
};

export const ExportCertificateResponse = Schema.Struct({
  Certificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
        }),
      ),
  ),
  CertificateChain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2097152).annotate({
          expected: "a string with at most 2097152 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
        }),
      ),
  ),
  PrivateKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(524288).annotate({
          expected: "a string with at most 524288 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
        }),
      ),
  ),
});

export type RequestInProgressException = { readonly message?: string };

export const RequestInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type GetAccountConfigurationResponse = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
};

export const GetAccountConfigurationResponse = Schema.Struct({
  ExpiryEvents: Schema.optionalKey(ExpiryEventsConfiguration),
});

export type GetAcmeExternalAccountBindingCredentialsRequest = {
  readonly AcmeExternalAccountBindingArn: string;
};

export const GetAcmeExternalAccountBindingCredentialsRequest = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type GetAcmeExternalAccountBindingCredentialsResponse = {
  readonly KeyId?: string;
  readonly MacKey?: string;
};

export const GetAcmeExternalAccountBindingCredentialsResponse = Schema.Struct({
  KeyId: Schema.optionalKey(Schema.String),
  MacKey: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
});

export type GetCertificateRequest = { readonly CertificateArn: string };

export const GetCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type GetCertificateResponse = {
  readonly Certificate?: string;
  readonly CertificateChain?: string;
};

export const GetCertificateResponse = Schema.Struct({
  Certificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
        }),
      ),
  ),
  CertificateChain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2097152).annotate({
          expected: "a string with at most 2097152 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?$",
        }),
      ),
  ),
});

export type ImportCertificateRequest = {
  readonly CertificateArn?: string;
  readonly Certificate: string;
  readonly PrivateKey: string;
  readonly CertificateChain?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ImportCertificateRequest = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  Certificate: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
  PrivateKey: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  CertificateChain: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2097152).annotate({
          expected: "a string with at most 2097152 code points",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type ImportCertificateResponse = { readonly CertificateArn?: string };

export const ImportCertificateResponse = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListAcmeAccountsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly AcmeEndpointArn: string;
};

export const ListAcmeAccountsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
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
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type ListAcmeAccountsResponse = {
  readonly AcmeAccounts?: globalThis.ReadonlyArray<AcmeAccountSummary>;
  readonly NextToken?: string;
};

export const ListAcmeAccountsResponse = Schema.Struct({
  AcmeAccounts: Schema.optionalKey(Schema.Array(AcmeAccountSummary)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAcmeDomainValidationsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly AcmeEndpointArn: string;
};

export const ListAcmeDomainValidationsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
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
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type ListAcmeDomainValidationsResponse = {
  readonly AcmeDomainValidations?: globalThis.ReadonlyArray<AcmeDomainValidationSummary>;
  readonly NextToken?: string;
};

export const ListAcmeDomainValidationsResponse = Schema.Struct({
  AcmeDomainValidations: Schema.optionalKey(
    Schema.Array(AcmeDomainValidationSummary),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAcmeEndpointsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAcmeEndpointsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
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
});

export type ListAcmeEndpointsResponse = {
  readonly AcmeEndpoints?: globalThis.ReadonlyArray<AcmeEndpointSummary>;
  readonly NextToken?: string;
};

export const ListAcmeEndpointsResponse = Schema.Struct({
  AcmeEndpoints: Schema.optionalKey(Schema.Array(AcmeEndpointSummary)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAcmeExternalAccountBindingsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly AcmeEndpointArn: string;
};

export const ListAcmeExternalAccountBindingsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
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
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type ListAcmeExternalAccountBindingsResponse = {
  readonly ExternalAccountBindings?: globalThis.ReadonlyArray<AcmeExternalAccountBindingSummary>;
  readonly NextToken?: string;
};

export const ListAcmeExternalAccountBindingsResponse = Schema.Struct({
  ExternalAccountBindings: Schema.optionalKey(
    Schema.Array(AcmeExternalAccountBindingSummary),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListCertificateDomainValidationsRequest = {
  readonly CertificateArn: string;
  readonly NextToken?: string;
  readonly MaxItems?: number;
};

export const ListCertificateDomainValidationsRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  MaxItems: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListCertificateDomainValidationsResponse = {
  readonly DomainValidationSummaryList?: globalThis.ReadonlyArray<DomainValidationSummary>;
  readonly NextToken?: string;
};

export const ListCertificateDomainValidationsResponse = Schema.Struct({
  DomainValidationSummaryList: Schema.optionalKey(
    Schema.Array(DomainValidationSummary),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type InvalidArgsException = { readonly message?: string };

export const InvalidArgsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListCertificatesRequest = {
  readonly CertificateStatuses?: globalThis.ReadonlyArray<CertificateStatus>;
  readonly CertificateKeyPairOrigins?: globalThis.ReadonlyArray<CertificateKeyPairOrigin>;
  readonly Includes?: Filters;
  readonly NextToken?: string;
  readonly MaxItems?: number;
  readonly SortBy?: SortBy;
  readonly SortOrder?: SortOrder;
};

export const ListCertificatesRequest = Schema.Struct({
  CertificateStatuses: Schema.optionalKey(Schema.Array(CertificateStatus)),
  CertificateKeyPairOrigins: Schema.optionalKey(
    Schema.Array(CertificateKeyPairOrigin)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Includes: Schema.optionalKey(Filters),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  MaxItems: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  SortBy: Schema.optionalKey(SortBy),
  SortOrder: Schema.optionalKey(SortOrder),
});

export type ListCertificatesResponse = {
  readonly NextToken?: string;
  readonly CertificateSummaryList?: globalThis.ReadonlyArray<CertificateSummary>;
};

export const ListCertificatesResponse = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  CertificateSummaryList: Schema.optionalKey(Schema.Array(CertificateSummary)),
});

export type ListTagsForCertificateRequest = { readonly CertificateArn: string };

export const ListTagsForCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type ListTagsForCertificateResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForCertificateResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutAccountConfigurationRequest = {
  readonly ExpiryEvents?: ExpiryEventsConfiguration;
  readonly IdempotencyToken: string;
};

export const PutAccountConfigurationRequest = Schema.Struct({
  ExpiryEvents: Schema.optionalKey(ExpiryEventsConfiguration),
  IdempotencyToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\w+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\w+$",
      }),
    ),
});

export type RemoveTagsFromCertificateRequest = {
  readonly CertificateArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const RemoveTagsFromCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type RenewCertificateRequest = { readonly CertificateArn: string };

export const RenewCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type RequestCertificateRequest = {
  readonly DomainName: string;
  readonly ValidationMethod?: ValidationMethod;
  readonly SubjectAlternativeNames?: globalThis.ReadonlyArray<string>;
  readonly IdempotencyToken?: string;
  readonly DomainValidationOptions?: globalThis.ReadonlyArray<DomainValidationOption>;
  readonly Options?: CertificateOptions;
  readonly CertificateAuthorityArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly KeyAlgorithm?: KeyAlgorithm;
  readonly ManagedBy?: CertificateManagedBy;
};

export const RequestCertificateRequest = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
  ValidationMethod: Schema.optionalKey(ValidationMethod),
  SubjectAlternativeNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  IdempotencyToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\w+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\w+$",
        }),
      ),
  ),
  DomainValidationOptions: Schema.optionalKey(
    Schema.Array(DomainValidationOption)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Options: Schema.optionalKey(CertificateOptions),
  CertificateAuthorityArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  KeyAlgorithm: Schema.optionalKey(KeyAlgorithm),
  ManagedBy: Schema.optionalKey(CertificateManagedBy),
});

export type RequestCertificateResponse = { readonly CertificateArn?: string };

export const RequestCertificateResponse = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
});

export type InvalidDomainValidationOptionsException = {
  readonly message?: string;
};

export const InvalidDomainValidationOptionsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResendValidationEmailRequest = {
  readonly CertificateArn: string;
  readonly Domain: string;
  readonly ValidationDomain: string;
};

export const ResendValidationEmailRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Domain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
  ValidationDomain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      }),
    ),
});

export type InvalidStateException = { readonly message?: string };

export const InvalidStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RevokeAcmeAccountRequest = {
  readonly AcmeEndpointArn: string;
  readonly AccountUrl: string;
};

export const RevokeAcmeAccountRequest = Schema.Struct({
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
  AccountUrl: Schema.String,
});

export type RevokeAcmeExternalAccountBindingRequest = {
  readonly AcmeExternalAccountBindingArn: string;
};

export const RevokeAcmeExternalAccountBindingRequest = Schema.Struct({
  AcmeExternalAccountBindingArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-external-account-binding\\/[a-zA-Z0-9-]+$",
      }),
    ),
});

export type RevokeCertificateRequest = {
  readonly CertificateArn: string;
  readonly RevocationReason: RevocationReason;
};

export const RevokeCertificateRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  RevocationReason: RevocationReason,
});

export type RevokeCertificateResponse = { readonly CertificateArn?: string };

export const RevokeCertificateResponse = Schema.Struct({
  CertificateArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
});

export type SearchCertificatesRequest = {
  readonly FilterStatement?: CertificateFilterStatement;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly SortBy?: SearchCertificatesSortBy;
  readonly SortOrder?: SearchCertificatesSortOrder;
};

export const SearchCertificatesRequest = Schema.Struct({
  FilterStatement: Schema.optionalKey(CertificateFilterStatement),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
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
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
  SortBy: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<SearchCertificatesSortBy> => SearchCertificatesSortBy,
    ).annotate({ default: "CREATED_AT" }),
  ),
  SortOrder: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<SearchCertificatesSortOrder> =>
        SearchCertificatesSortOrder,
    ).annotate({ default: "ASCENDING" }),
  ),
});

export type SearchCertificatesResponse = {
  readonly Results?: globalThis.ReadonlyArray<CertificateSearchResult>;
  readonly NextToken?: string;
};

export const SearchCertificatesResponse = Schema.Struct({
  Results: Schema.optionalKey(Schema.Array(CertificateSearchResult)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$",
        }),
      ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  TagKeys: Schema.Array(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UpdateAcmeDomainValidationRequest = {
  readonly AcmeDomainValidationArn: string;
  readonly PrevalidationOptions?: PrevalidationOptions;
};

export const UpdateAcmeDomainValidationRequest = Schema.Struct({
  AcmeDomainValidationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+\\/acme-domain-validation\\/[a-zA-Z0-9-]+$",
      }),
    ),
  PrevalidationOptions: Schema.optionalKey(PrevalidationOptions),
});

export type UpdateAcmeEndpointRequest = {
  readonly AcmeEndpointArn: string;
  readonly AuthorizationBehavior?: AcmeAuthorizationBehavior;
  readonly Contact?: AcmeContact;
  readonly CertificateAuthority?: CertificateAuthority;
};

export const UpdateAcmeEndpointRequest = Schema.Struct({
  AcmeEndpointArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:acm:[a-z0-9-]+:[0-9]{12}:acme-endpoint\\/[a-zA-Z0-9-]+$",
      }),
    ),
  AuthorizationBehavior: Schema.optionalKey(AcmeAuthorizationBehavior),
  Contact: Schema.optionalKey(AcmeContact),
  CertificateAuthority: Schema.optionalKey(CertificateAuthority),
});

export type UpdateCertificateOptionsRequest = {
  readonly CertificateArn: string;
  readonly Options: CertificateOptions;
};

export const UpdateCertificateOptionsRequest = Schema.Struct({
  CertificateArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
  Options: CertificateOptions,
});
