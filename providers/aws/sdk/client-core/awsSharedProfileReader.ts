import * as Arr from "effect/Array";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import { pipe } from "effect/Function";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import * as Record from "effect/Record";
import * as Str from "effect/String";
import * as Tuple from "effect/Tuple";
import type { AwsSharedProfile } from "./awsSharedProfiles.js";

const optional = (name: string) => Config.option(Config.NonEmptyString(name));

/**
 * The sectionHeader pattern captures "profile deploy" from "[profile deploy]".
 * An assignment such as "region = us-east-1" stays in the profile body.
 */
const sectionHeader = /^[ \t]*\[([^\]\r\n]+)\][ \t]*(?:[;#][^\r\n]*)?\r?$/m;

/**
 * The lineBreak pattern separates two assignments in "region=west\r\noutput=json".
 * A space in "output = json" stays within the assignment.
 */
const lineBreak = /\r?\n/;

/**
 * The inlineComment pattern lets the parser remove "# staging" from
 * "region = us-east-1 # staging". A hash inside "key = a#b" stays in the value.
 */
const inlineComment = /(^|\s)[;#]/;

/**
 * The settingAssignment pattern captures "region" and "us-east-1" from
 * "region = us-east-1". An empty assignment such as "region =" supplies no value.
 */
const settingAssignment = /^([\w.-]+)\s*=\s*(.+)$/;

/**
 * The sectionQuote pattern lets a profile named deploy match [profile "deploy"].
 * Unquoted section names stay as written.
 */
const sectionQuote = /['"]/g;

/**
 * The indexSections function keeps repeated sections in file order. A read
 * can select a profile and its named session from the same file contents.
 *
 * @see Smithy shared INI file loader, parseIni.
 */
const indexSections = (contents: string) =>
  pipe(
    contents,
    Str.split(sectionHeader),
    Arr.drop(1),
    Arr.chunksOf(2),
    Arr.groupBy(([name]) => Str.replace(sectionQuote, "")(name)),
  );

/**
 * The parseAssignment function keeps an inline hash in a value such as
 * "a#b". Only a hash or semicolon at the start of the line or following
 * whitespace introduces an INI comment.
 *
 * @see Smithy shared INI file loader, parseIni; Effect String.match.
 */
const parseAssignment = (line: string) =>
  pipe(
    line,
    Str.split(inlineComment),
    Arr.headNonEmpty,
    Str.trim,
    Str.match(settingAssignment),
    Option.map(([, key, value]) => Tuple.make(key, Str.trim(value))),
  );

/**
 * The readSection function returns no value for an absent section. An
 * existing section can be empty, and later assignments override earlier
 * ones when the file repeats a section.
 */
const readSection = (
  sections: ReturnType<typeof indexSections>,
  name: string,
) =>
  Record.get(sections, name).pipe(
    Option.map((blocks) =>
      pipe(
        blocks,
        Arr.flatMap(([, body = ""]) => Str.split(body, lineBreak)),
        Arr.map(parseAssignment),
        Arr.getSomes,
        Record.fromEntries,
      ),
    ),
  );

export const makeAwsSharedProfileReader = (homeDirectory: () => string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;

    /**
     * The resolveHome service method returns the directory AWS tooling uses
     * for default files and sign-in caches. File overrides do not move the
     * CLI sign-in cache.
     */
    const resolveHome = Effect.fn("AwsSharedProfiles.resolveHome")(
      function* () {
        const locations = yield* Config.all({
          home: optional("HOME"),
          userProfile: optional("USERPROFILE"),
        });

        return locations.home.pipe(
          Option.orElse(() => locations.userProfile),
          Option.getOrElse(homeDirectory),
        );
      },
    );

    /**
     * The readSettingsFile function tolerates a missing shared file so
     * its companion file can still supply the profile. Permission and
     * other filesystem failures reach the caller.
     *
     * @see Effect FileSystem.readFileString and Effect.catchReason.
     */
    const readSettingsFile = (file: string) =>
      fs.readFileString(file).pipe(
        Effect.catchReason("PlatformError", "NotFound", () =>
          Effect.succeed(""),
        ),
        Effect.map(indexSections),
      );

    /**
     * Resolve source profiles against one load of both AWS files. This
     * makes each acquisition independent of edits made during the chain.
     * The credentials file takes precedence for keys present in both files.
     * A reference to an absent sso-session section leaves session empty.
     *
     * @see ../../../../refs/smithy-typescript/packages/core/src/submodules/config/shared-ini-file-loader/loadSharedConfigFiles.ts (loadSharedConfigFiles)
     */
    const load = Effect.fn("AwsSharedProfiles.load")(function* () {
      const configured = yield* Config.all({
        config: optional("AWS_CONFIG_FILE"),
        credentials: optional("AWS_SHARED_CREDENTIALS_FILE"),
      });
      const home = yield* resolveHome();

      const configPath = Option.getOrElse(configured.config, () =>
        path.join(home, ".aws", "config"),
      );
      const credentialsPath = Option.getOrElse(configured.credentials, () =>
        path.join(home, ".aws", "credentials"),
      );
      const { config, credentials } = yield* Effect.all(
        {
          config: readSettingsFile(configPath),
          credentials: readSettingsFile(credentialsPath),
        },
        { concurrency: 2 },
      );

      return (profileName: string): typeof AwsSharedProfile.Type => {
        const defaultSection = Option.liftPredicate(
          profileName,
          (name) => name === "default",
        ).pipe(Option.flatMap((name) => readSection(config, name)));
        const profile = Arr.reduce(
          Arr.getSomes([
            readSection(config, `profile ${profileName}`),
            defaultSection,
            readSection(credentials, profileName),
          ]),
          Record.empty<string, string>(),
          (profile, settings) =>
            Record.union(profile, settings, (_, latest) => latest),
        );

        return {
          profile,
          session: Record.get(profile, "sso_session").pipe(
            Option.flatMap((name) =>
              readSection(config, `sso-session ${name}`),
            ),
          ),
        };
      };
    });

    return {
      load,
      read: (profileName: string) =>
        load().pipe(Effect.map((get) => get(profileName))),
      resolveHome,
    };
  });
