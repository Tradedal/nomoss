import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import {
  CreateGroupRequest,
  CreateIdentityProviderRequest,
  CreateResourceServerRequest,
  GroupType,
  IdentityProviderType,
  ResourceServerType,
  UpdateIdentityProviderRequest,
} from "@nomoss/aws-sdk/cognito-identity-provider/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Order,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSUserPoolGroupRequestSchema } from "../../generated/resources/cognito/userpoolgroup.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const poolId = CreateGroupRequest.fields.UserPoolId.pipe(
  Schema.brand("CognitoUserPoolId"),
);
const groupIdentity = Schema.Struct({
  UserPoolId: poolId,
  GroupName: CreateGroupRequest.fields.GroupName.pipe(
    Schema.brand("CognitoUserPoolGroupName"),
  ),
});
const providerIdentity = Schema.Struct({
  UserPoolId: poolId,
  ProviderName: CreateIdentityProviderRequest.fields.ProviderName.pipe(
    Schema.brand("CognitoUserPoolIdentityProviderName"),
  ),
});
const serverIdentity = Schema.Struct({
  UserPoolId: poolId,
  Identifier: CreateResourceServerRequest.fields.Identifier.pipe(
    Schema.brand("CognitoUserPoolResourceServerIdentifier"),
  ),
});
const groupSettings = Schema.Struct({
  RoleArn: GroupType.fields.RoleArn,
  Precedence: GroupType.fields.Precedence,
  Description: GroupType.fields.Description.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("")),
  ),
});
const groupObservation = groupIdentity.pipe(
  Schema.fieldsAssign({ Settings: Schema.optionalKey(groupSettings) }),
);
const groupRequest = CreateGroupRequest.mapFields((fields) => ({
  ...fields,
  Description: groupSettings.fields.Description,
}));
const providerSettings = Schema.Struct({
  ProviderType: IdentityProviderType.fields.ProviderType,
  ProviderDetails: IdentityProviderType.fields.ProviderDetails,
  AttributeMapping: IdentityProviderType.fields.AttributeMapping.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed({})),
  ),
  IdpIdentifiers: IdentityProviderType.fields.IdpIdentifiers.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
});
const providerObservation = providerIdentity.pipe(
  Schema.fieldsAssign({ Settings: Schema.optionalKey(providerSettings) }),
);
const providerUpdate = UpdateIdentityProviderRequest.mapFields((fields) => ({
  ...fields,
  AttributeMapping: providerSettings.fields.AttributeMapping,
  IdpIdentifiers: providerSettings.fields.IdpIdentifiers,
}));
const serverSettings = Schema.Struct({
  Name: ResourceServerType.fields.Name,
  Scopes: ResourceServerType.fields.Scopes.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
});
const serverObservation = serverIdentity.pipe(
  Schema.fieldsAssign({ Settings: Schema.optionalKey(serverSettings) }),
);
const serverRequest = CreateResourceServerRequest.mapFields((fields) => ({
  ...fields,
  Scopes: serverSettings.fields.Scopes,
}));
const identifiersEqual = Schema.toEquivalence(
  IdentityProviderType.fields.IdpIdentifiers.schema,
);
const scopesEqual = Schema.toEquivalence(
  ResourceServerType.fields.Scopes.schema,
);
const orderScopes = Order.mapInput(
  Order.String,
  (scope: (typeof serverSettings.Type.Scopes)[number]) => scope.ScopeName,
);

class UserPoolGroupResetUnsupported extends Data.TaggedError(
  "UserPoolGroupResetUnsupported",
) {
  override get message() {
    return "Cognito requires the group to have a new role or precedence when an existing value is withdrawn.";
  }
}

/**
 * The group's role and precedence affect the preferred role in a member's
 * ID token. The update request accepts new values for those settings,
 * and the stack rejects a withdrawal that has no value Cognito can apply.
 *
 * @see ../../../../refs/aws-api-models/models/cognito-identity-provider/service/2016-04-18/cognito-identity-provider-2016-04-18.json (UpdateGroup)
 */
export class UserPoolGroupPolicy extends Context.Service<UserPoolGroupPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPoolChildren/UserPoolGroupPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const model = yield* ResourceModel;
      const resource = yield* ResourceLifecycle;
      const generateName = yield* makeAwsResourceName;
      const decode = (group: GroupType | undefined) =>
        Effect.fromNullishOr(group).pipe(
          Effect.flatMap((Settings) =>
            Schema.decodeUnknownEffect(groupObservation)({
              GroupName: Settings.GroupName,
              UserPoolId: Settings.UserPoolId,
              Settings,
            }),
          ),
        );
      const lifecycle = resource.forResource(
        {
          identity: groupIdentity,
          lookup: (identity) =>
            cognito.getGroup(identity).pipe(
              Effect.flatMap(({ Group }) => decode(Group)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["GroupName", "UserPoolId"]),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: groupIdentity,
        prepare: (node, changed) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSUserPoolGroupRequestSchema,
            );
            const GroupName = yield* resolveAwsResourceName(
              generateName,
              node,
              props.GroupName,
            );

            const desired = yield* Schema.decodeEffect(groupRequest)({
              ...props,
              GroupName,
            });
            const prior = yield* changed.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSUserPoolGroupRequestSchema),
              ),
              Effect.transposeOption,
            );
            yield* Effect.fail(new UserPoolGroupResetUnsupported()).pipe(
              Effect.when(
                Effect.succeed(
                  Option.exists(
                    prior,
                    (props) =>
                      (props.RoleArn !== undefined &&
                        desired.RoleArn === undefined) ||
                      (props.Precedence !== undefined &&
                        desired.Precedence === undefined),
                  ),
                ),
              ),
            );

            return desired;
          }),
        create: (request) =>
          cognito
            .createGroup(request)
            .pipe(Effect.flatMap(({ Group }) => decode(Group))),
        update: cognito.updateGroup,
        matches: (desired, { Settings: seen }) =>
          seen !== undefined &&
          desired.Description === seen.Description &&
          (desired.RoleArn === undefined || desired.RoleArn === seen.RoleArn) &&
          (desired.Precedence === undefined ||
            desired.Precedence === seen.Precedence),
        destroy: (identity) =>
          cognito
            .deleteGroup(identity)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    UserPoolGroupPolicy,
    UserPoolGroupPolicy.make,
  );
}

/**
 * Cognito can add discovered OpenID configuration to the provider details.
 * Confirmation compares the detail keys controlled by the declaration and
 * accepts additional values supplied by discovery.
 *
 * @see ../../../../refs/aws-api-models/models/cognito-identity-provider/service/2016-04-18/cognito-identity-provider-2016-04-18.json (CreateIdentityProviderRequest and UpdateIdentityProviderRequest)
 */
export class UserPoolIdentityProviderPolicy extends Context.Service<UserPoolIdentityProviderPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPoolChildren/UserPoolIdentityProviderPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const resource = yield* ResourceLifecycle;
      const decode = (provider: IdentityProviderType | undefined) =>
        Effect.fromNullishOr(provider).pipe(
          Effect.flatMap((Settings) =>
            Schema.decodeUnknownEffect(providerObservation)({
              ProviderName: Settings.ProviderName,
              UserPoolId: Settings.UserPoolId,
              Settings,
            }),
          ),
        );
      const lifecycle = resource.forResource(
        {
          identity: providerIdentity,
          lookup: (identity) =>
            cognito.describeIdentityProvider(identity).pipe(
              Effect.flatMap(({ IdentityProvider }) =>
                decode(IdentityProvider),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["ProviderName", "UserPoolId"]),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: providerIdentity,
        prepare: (node) =>
          Schema.decodeUnknownEffect(CreateIdentityProviderRequest)(node.props),
        create: (request) =>
          cognito
            .createIdentityProvider(request)
            .pipe(
              Effect.flatMap(({ IdentityProvider }) =>
                decode(IdentityProvider),
              ),
            ),
        update: (desired) =>
          Schema.decodeEffect(providerUpdate)(desired).pipe(
            Effect.flatMap(cognito.updateIdentityProvider),
          ),
        matches: (desired, { Settings: seen }) =>
          seen !== undefined &&
          desired.ProviderType === seen.ProviderType &&
          Object.entries(desired.ProviderDetails).every(
            ([key, value]) => seen.ProviderDetails?.[key] === value,
          ) &&
          Option.match(Option.fromUndefinedOr(desired.AttributeMapping), {
            onNone: () => true,
            onSome: (mapping) =>
              Record.toEntries(mapping).every(
                ([key, value]) => seen.AttributeMapping[key] === value,
              ),
          }) &&
          Option.match(Option.fromUndefinedOr(desired.IdpIdentifiers), {
            onNone: () => Arr.isReadonlyArrayEmpty(seen.IdpIdentifiers),
            onSome: (expected) =>
              identifiersEqual(expected, seen.IdpIdentifiers),
          }),
        destroy: (identity) =>
          cognito
            .deleteIdentityProvider(identity)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    UserPoolIdentityProviderPolicy,
    UserPoolIdentityProviderPolicy.make,
  );
}

/**
 * OAuth scope names use the server identifier as a prefix. Leaving the
 * scope list out of an updated declaration sends an empty list and
 * confirms that the remaining resource server has no custom scopes.
 *
 * @see ../../../../refs/aws-api-models/models/cognito-identity-provider/service/2016-04-18/cognito-identity-provider-2016-04-18.json (UpdateResourceServer)
 */
export class UserPoolResourceServerPolicy extends Context.Service<UserPoolResourceServerPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPoolChildren/UserPoolResourceServerPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const resource = yield* ResourceLifecycle;
      const decode = (server: ResourceServerType | undefined) =>
        Effect.fromNullishOr(server).pipe(
          Effect.flatMap((Settings) =>
            Schema.decodeUnknownEffect(serverObservation)({
              Identifier: Settings.Identifier,
              UserPoolId: Settings.UserPoolId,
              Settings,
            }),
          ),
        );
      const lifecycle = resource.forResource(
        {
          identity: serverIdentity,
          lookup: (identity) =>
            cognito.describeResourceServer(identity).pipe(
              Effect.flatMap(({ ResourceServer }) => decode(ResourceServer)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["Identifier", "UserPoolId"]),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: serverIdentity,
        prepare: (node) =>
          Schema.decodeUnknownEffect(serverRequest)(node.props),
        create: (request) =>
          cognito
            .createResourceServer(request)
            .pipe(
              Effect.flatMap(({ ResourceServer }) => decode(ResourceServer)),
            ),
        update: cognito.updateResourceServer,
        matches: (desired, { Settings: seen }) =>
          seen !== undefined &&
          desired.Name === seen.Name &&
          scopesEqual(
            Arr.sort(desired.Scopes, orderScopes),
            Arr.sort(seen.Scopes, orderScopes),
          ),
        destroy: (identity) =>
          cognito
            .deleteResourceServer(identity)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    UserPoolResourceServerPolicy,
    UserPoolResourceServerPolicy.make,
  );
}
