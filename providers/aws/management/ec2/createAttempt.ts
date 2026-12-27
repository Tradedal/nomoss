import { Data } from "effect";
import { makeAwsCreateAttempt } from "../createAttempt.js";

export class Ec2CreateReplayUnavailable extends Data.TaggedError(
  "Ec2CreateReplayUnavailable",
)<{ readonly logicalId: string }> {
  override get message() {
    return `EC2 cannot resume the saved creation of "${this.logicalId}" with this request and AWS target.`;
  }
}

/**
 * The makeEc2CreateAttempt Effect preserves the EC2 failure that callers
 * receive when a saved token belongs to another request or AWS target.
 *
 * @see ../createAttempt.ts (makeAwsCreateAttempt)
 */
export const makeEc2CreateAttempt = makeAwsCreateAttempt(
  (logicalId) => new Ec2CreateReplayUnavailable({ logicalId }),
);
