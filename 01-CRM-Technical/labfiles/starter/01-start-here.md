# Day 1 starting state

Use the environment and account in your private allocation sheet. Open the Power Apps maker portal in a current supported browser. Windows developer tooling starts on Day 3. Ask the lab administrator to confirm the approved Power Apps or Dynamics entitlement, the assigned Dev environment with Dataverse, the `d365lab` publisher, and effective maker privileges. Use only your assigned environment. The lab uses the standard Account table and a new training table.

1. Check that the supplied maker and runtime URLs point to your allocation. Record the Dev label locally.
2. In the supplied sample app, verify the sample row is available to its permitted test identity. A separate restricted identity is used for the negative comparison. Where the admin runs the comparison, record it as instructor-observed.
3. Check the provisioned Account by exact name: `Harbor Demo Account`. There should be exactly one in your environment. The admin loads the Account before learners begin. Ask the admin to recover missing or duplicate seed data.
4. Before Lab 1, determine whether you are building the solution or using the supplied starter. For the supplied-starter path, import [`CustomerOnboardingExtension_1_0_0_1.zip`](CustomerOnboardingExtension_1_0_0_1.zip) from this folder when instructed. It contains the unmanaged `Customer Onboarding Extension` solution, version `1.0.0.1`, and uses the `d365lab` publisher.
5. For the build path, there should be no learner solution named `Customer Onboarding Extension` before you create it. If you are resuming, keep your work and verify it against the checkpoints before creating anything. Bring partial environment state to the instructor.
6. Complete Lab 1 before Lab 2. Keep your solution, published app and two synthetic practice rows for Day 2. Use the same environment and role allocation on all four days.

Open `schema.csv` for the agreed metadata, `../data/accounts.csv` for the admin seed, `../data/onboarding-requests.csv` for the guided row inputs, and `day1-evidence.csv` to log your observed results. Leave environment IDs, credentials and live data out of shared submissions. CSVs are UTF-8 with headers. The request CSV is a guided manual-entry and mapping sheet. Its Account name must be resolved to the provisioned Account lookup.
