## Pull Request Check List
* Do all existing unit tests pass?  (FYI, I find it easier to get the unit tests to run under Firefox, instead of Chrome.)
* Have all warnings and errors reported by eslint been fixed?
* If you've added new behavior, 
    * Can a user turn it off?  
    * Is it off by default?  Note, users don't like it when behavior changes without warning.
* Have you updated the "contributors" section of packages.json with your name? (and ideally email, so I can contact you easily.)
* Have you updated the "Credits" section of readme.md with your name?
* Are you committing to the ExperimentalTab branch?
* Have you rebased your commit?

## Upstream updates

The [Propose upstream updates workflow](https://github.com/sonicglide/WebToEpub/actions/workflows/UpstreamProposal.yml) checks the original project's `ExperimentalTabMode` branch on Mondays at 07:23 UTC. You can also start it from the Actions tab. When there are new upstream commits and they merge cleanly, the workflow opens or updates a draft pull request in this fork and runs the build and ESLint on the proposed changes. Merge the proposal manually after review.

Creating draft proposals requires **Allow GitHub Actions to create and approve pull requests** in the fork's **Settings → Actions → General → Workflow permissions**. The workflow uses this permission to create proposals. Merge conflicts and changes to workflow files are reported in the workflow run summary for manual review.
