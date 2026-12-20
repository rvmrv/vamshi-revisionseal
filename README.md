# RevisionSeal · Milestone approval

[Live app](https://vamshi-revisionseal.vercel.app) · [M.R. Vamshi](https://github.com/rvmrv)

Submit a revision, test a blocked self-approval and sign off on the exact version.

## How it works

[Contract](projects/release-log/ReleaseLog.sol) · [Tests](tests/contract.test.mjs) · [Interface](web/ui.mjs)

The build compiles Solidity 0.8.39 for Cancun. EthereumJS VM executes the bytecode in a fresh browser session. Ethers v6 encodes calls and decodes events and reverts. The activity panel reports execution gas, excluding network fees.

## Run locally

With Node 24, npm and Python 3 installed, run

    npm ci
    npm test
    python -m http.server 8080 --directory dist --bind 127.0.0.1

Open http://127.0.0.1:8080. Tests rebuild the client. Deploy dist as a static site with the supplied security headers.

## Scope

Includes a public digest, not proof that work was delivered. Roles are simulated, with no wallet or external network. State clears on reload. Use sample data only. Independent AI-assisted portfolio work without a third-party audit. Do not use for real funds or protected records.

## Practical walkthrough

Submit a milestone, try self-approval and request changes. Edit the notes, resubmit and approve. The reviewer must match both the revision number and the exact content fingerprint. Final approval locks that version. Export the event log as JSON before resetting the session.

## Continuous checks

[Verification runs](https://github.com/rvmrv/vamshi-revisionseal/actions/workflows/verify.yml) test this repository on changes and check the public deployment daily.
