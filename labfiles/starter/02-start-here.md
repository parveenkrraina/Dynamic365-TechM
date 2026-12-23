# Set up your Day 2 Dev baseline

The starter supplies the Day 1 **Customer Onboarding Extension** app and request configuration. The Day 2 receipt flow and JavaScript are learner builds. Allow a separate setup window before the timed labs.

## Choose the starting route

- **Continue from Day 1:** If your assigned Dev already contains the published **Customer Onboarding** app, **Onboarding Intake** main form and expected schema, skip the import and verify the baseline below.
- **Start with the supplied ZIP:** Use [CustomerOnboardingExtension_1_0_0_1.zip](CustomerOnboardingExtension_1_0_0_1.zip) in this folder for an instructor-approved clean Dev allocation or the approved refresh of the empty Day 1 solution shell. Keep the ZIP intact.

### Where the Day 1 baseline came from

In the earlier labs, see [Lab 1 — Create and verify the unmanaged solution](../../Instructions/Labs/01-inspect-and-prepare-dev.md#create-and-verify-the-unmanaged-solution) for the Dev solution and publisher. In **Lab 2**, refer to [Create the request table and Account lookup](../../Instructions/Labs/02-build-the-onboarding-intake.md#create-the-request-table-and-account-lookup) for schema, [Publish the form, views and app](../../Instructions/Labs/02-build-the-onboarding-intake.md#publish-the-form-views-and-app) for the published app, and [Apply the follow-up rule](../../Instructions/Labs/02-build-the-onboarding-intake.md#apply-the-follow-up-rule) for visibility. [Hand off to Day 2](../../Instructions/Labs/02-build-the-onboarding-intake.md#hand-off-to-day-2) lists the two retained requests and their expected values.

If you started with the Day 1 supplied starter, use [Lab 2 — Verify the supplied starter](../../Instructions/Labs/02-build-the-onboarding-intake.md#verify-the-supplied-starter) for the equivalent checks. If you did not complete Day 1, use the approved import below and verify the baseline before Lab 3. Seed the synthetic Account separately through the lab administrator.

## Import the supplied starter

1. Sign in to [Power Apps](https://make.powerapps.com/) with the assigned training maker account.
2. Open the environment picker and select your assigned **Dev** sandbox. Confirm the displayed name and allocation. Use the same allocation in Power Automate.
3. Open **Solutions** > **Import solution** > **Browse**.
4. Select `labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip` from the extracted participant package, then select **Next**.
5. Verify the import review shows the expected **Dev** environment, **CustomerOnboardingExtension**, **Unmanaged**, publisher **D365 Lab**, and package version **1.0.0.1**. Only proceed in the approved lab allocation.
6. Select **Import** once. Wait for the result. If the list still shows the previous version, open solution **History** and check the import result. If import fails, capture the error and tell the instructor before retrying.
7. Open **Customer Onboarding Extension** > **Objects**. Check for the **Customer Onboarding** model-driven app and **Onboarding Request** table.
8. Launch the published app from the assigned app link or its **Play** command. If the app shows **Play** disabled, have the instructor verify publication and runtime access or provide the approved Dev app launch route.

> **You should see…** a successful import and an editable unmanaged solution. The Dev rehearsal confirmed an update from the empty 1.0.0.0 shell to 1.0.0.1. A pristine participant allocation still needs an instructor preflight.

## Confirm the data and access

1. Compare logical names with [schema.csv](schema.csv). Confirm that **Onboarding Intake** contains both follow-up fields and that the Day 1 visibility rule is active.
2. Verify `Harbor Demo Account` in the lookup. If absent or ambiguous, ask the lab admin for the designated synthetic Account or have the admin provision it in Dev. Solution import and synthetic data setup are separate.
3. Before **Lab 3**, check that a fresh build allocation has no active receipt flow or Day 2 form handlers. During **Lab 4** and the challenge, keep the Lab 3 flow and any earlier work you have completed. Ask the instructor before editing an existing build or moving to a fresh allocation.
4. Confirm your maker permission, runtime access and approved Dataverse connection for the receipt flow. Verify same-owner scope with the instructor.
5. Use synthetic inputs only. Use Edge or Chrome with developer tools allowed for the breakpoint. Optional local checks require Node.js 22 or later.
