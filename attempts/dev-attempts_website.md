# Nomoss website and CMS

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

The private [website](../docs/design/website.md) uses the independently publishable [CMS](../packages/cms/README.md) to validate site metadata.

## Tasks

- [x] Publish repository documents and authored guides in one directory. The CMS validates site metadata and navigation. Vite emits the media separately from the static HTML. Source branch: `design/website`, based on `origin/dev` at `5008a3d5`. The CMS is independently reviewable at `c9dc0c0c`. Biome, project type checks, the theme check, the site build and both installed CMS examples passed. Safari displayed the logo, deployment GIF and diagram in the production preview. The CMS check and website build passed again after the branch incorporated the upstream release fix.
- [ ] Publish the CMS preview through implementation and Release Please pull requests against `dev`. Verify the staged archive before npm approval.
- [ ] Write and design the homepage. Authors must be able to edit the copy and rearrange sections without changing the rendering code.
