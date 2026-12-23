---
lab:
    title: 'Inspect the CRM sample and prepare the Dev solution'
    description: 'Locate the onboarding components and establish a named Dev solution.'
    level: 200
    duration: 50
    islab: true
    status: 'in-development'
    targetDate: '2026-12-23'
    primarytopics:
        - 'Microsoft Dataverse'
        - 'Power Apps model-driven apps'
next_lab: /Instructions/Labs/02-build-the-onboarding-intake.md
---

# Inspect the CRM sample and prepare the Dev solution

**Day 1 · 50 minutes**

Harbor’s activation date has moved. The support coordinator receives the escalation, but the team has no dependable way to see who owns the next action. Before building an intake, you need to see how the sample app displays requests and how the environment and user’s access affect what appears.

In this exercise, you will inspect the managed sample in **QA**, trace a request from the app to its form and view, and compare access where the instructor has prepared both identities. Then you will create or verify the unmanaged solution in **Dev** that Lab 2 will use.

## Before you start

1. Assigned Dev environment with Dataverse, approved entitlement, maker access and a current supported browser.
2. Confirm the [table-authoring prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).

3. Read [Day 1 starting state](../../labfiles/starter/01-start-here.md).

4. Confirm access to both assigned environments. Use **QA** for the managed sample and **Dev** for your unmanaged learner build. The managed QA sample and unmanaged Dev starter share the same solution unique name. Keep each package in its assigned environment.

### Check the starting inputs

Read the Harbor case study from the Day 1 bundle first. Complete [Day 1 starting state](../../labfiles/starter/01-start-here.md). Before starting, record these values from the instructor’s allocation: exact **QA** and **Dev** labels, your account, whether you are the QA importer, the exact QA synthetic request name, the approved QA comparison identities or demonstration route, and the Dev publisher. If any value is missing, ask the instructor. An unassigned QA import or identity check is **Blocked**. Use the assigned Dev allocation for the authoring tasks only.

Use the QA inspection steps first. Then use [Create and verify the unmanaged solution](#create-and-verify-the-unmanaged-solution) in Dev. If a QA check is unavailable, tell the instructor and continue with your authorized Dev work when the instructor directs.

**Suggested pacing**

Allow 5 minutes for the environment check, 12 for tracing the app and comparing access, 10 for layers and dependencies, 15 for the unmanaged solution, and 8 for the independent diagnosis. These are planned timings.

## Inspect the sample environment

Use the supplied sample to identify components and compare access.

### Import and open the managed sample in QA

Open the supplied QA fixture so you can see the application before building your extension.

1. Sign in to [Power Apps](https://make.powerapps.com/) and select your assigned **QA** sandbox.
2. In **Solutions**, check for **Customer Onboarding Extension**. If managed **1.0.0.2** is already installed, go to step 6. If an unmanaged copy or unexpected version exists, pause and ask the instructor to confirm your allocation.
3. If assigned to import, select **Import solution** > **Browse**. Select [CustomerOnboardingExtension_1_0_0_2_managed.zip](../../labfiles/starter/CustomerOnboardingExtension_1_0_0_2_managed.zip). In shared QA, the instructor or designated importer imports once. If you are not the designated importer, wait for confirmation, then go to step 6.
4. Select **Next**. Verify **QA**, solution **CustomerOnboardingExtension**, type **Managed** and version **1.0.0.2**. Select **Import**.
5. Wait for **Success**. If import fails, record the error and ask the instructor before retrying.
6. Open **Solutions** > **Managed** > **Customer Onboarding Extension** > **Objects** > **Apps**. On **Customer Onboarding**, choose **More commands** (**…**) > **Play**.
7. Open **Onboarding Requests** > **Active Onboarding Requests**. Open the instructor-designated synthetic row and verify **Onboarding Intake**. The instructor provisions the row and access separately from the solution import.

> **You should see…** the managed solution and published app in QA. If sample access is blocked, follow the instructor’s demonstration.

> **If Power Apps shows “We couldn’t load your data” in QA:** Record the error and notify the instructor. Follow the read-only demonstration if available. The live import and role checks remain pending until access is restored.

### Trace the app and compare access

Identify which view controls the list, which form controls the opened row and whether an access difference occurs before or after the app opens.

Trace a row from its list in the running app to the related solution metadata.

1. Complete [Import and open the managed sample in QA](#import-and-open-the-managed-sample-in-qa), then open the app using **Play** or follow the instructor’s screen.
2. Select **Onboarding Requests** > **Active Onboarding Requests** and locate the instructor-designated QA sample row.
3. Open the row.
4. Record the view name, form or page label, and row name.

5. Return to **Solutions** > **Managed** > **Customer Onboarding Extension** > **Objects**.
6. Verify **Customer Onboarding** under **Apps**, then select **Tables** > **Onboarding Request**.
7. Inspect **Forms** > **Onboarding Intake**, **Views** > **Active Onboarding Requests**, and **Relationships** for the Account link.
8. Record which component controls the list and which controls the row layout.

9. Compare the same test row under the permitted and restricted identities only if your instructor has a prepared access fixture. The Dev maker check alone does not prove the restricted outcome. If the comparison fixture is unavailable, tell the instructor which access comparison you could not perform.
10. Use the instructor-operated comparison if you were issued only a maker identity.
11. Note whether the app opened for each identity before comparing the row.

    - If the restricted identity cannot open the app, record an app access block and leave row access pending.

12. Explain which identity could open the app and which could access the row.
13. Compare with [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

> **You should see…** the permitted identity can open its fixture.
>
> For the prepared negative test both identities open the sample app, but only the permitted identity can access the designated row.
>
> **If both see it:** Record the observed exception and ask the instructor to review ownership, sharing, team membership and cumulative security roles.

### Inspect a layer and trace a dependency

Use the existing sample fixture to explain why a published component can behave differently and what the component needs to run. Allow 10 minutes within this lab for both checks.

1. Return to the same assigned QA solution used in [Trace the app and compare access](#trace-the-app-and-compare-access). Open **Objects** > **Tables** and select the **Onboarding Request** table row for this exercise.
2. On its command bar select **Advanced** > **See solution layers**.
3. Follow [inspect solution layers](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-layers).

4. Open an available layer and compare one visible property across layers where two layers exist.
5. Record the component, layer names and observed property.

   - If you see one layer, record it. Compare two layers only if the instructor can demonstrate a prepared fixture. Otherwise mark that comparison **Blocked**.

6. Return to the sample solution.
7. Open **Objects** > **Apps**. Select the **Customer Onboarding** model-driven app row and open **Advanced** > **Show dependencies** from its command bar or **More commands** menu.
8. Open **Uses** and record one dependency the selected component needs.
9. Open **Used by** and record one observed consumer or record that the tab is empty.
10. Follow [view component dependencies](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/view-component-dependencies).

11. Explain which layer supplies the property you observed.
12. Use the dependency findings when you compare the sample with your Dev solution.

> **You should see…** a layer list and a dependency report for supported fixture components.
>
> **If a command is unavailable:** Confirm you are selecting a supported component within the sample solution.
>
> Record instructor-observed results separately from your own results.

## Prepare the learner solution

Create the development container that you will use across the four days.

### Create and verify the unmanaged solution

Switch to Dev now. This is the solution you will extend in Lab 2.

Use a single named container across all four days. Follow [Create a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution).

1. Switch back to your assigned **Dev** sandbox. In **Solutions**, look for the learner solution `Customer Onboarding Extension`.
2. If it already exists, verify with your instructor that it is your assigned unmanaged solution or pre-provisioned starter. Check its publisher and version and proceed to step 6. If the existing solution is managed or belongs to another exercise, stop and ask for the correct allocation.
3. If absent, select **New solution** and enter these settings.

   - **Display name** — `Customer Onboarding Extension`
   - **Name** — `CustomerOnboardingExtension`
   - **Version** — `1.0.0.0`

4. Under **Publisher**, select the allocated training publisher whose prefix is `d365lab`. If it differs, pause and ask the instructor to confirm the allocation.
5. Select **Create**.
6. Open your solution and verify its display name, publisher and unmanaged type.
7. Compare the QA managed sample with your Dev unmanaged solution. If QA inspection was blocked, ask the instructor to show the comparison.

> **You should see…** an empty unmanaged solution for a fresh build. A pre-provisioned starter already contains the app and table and uses the Lab 2 starter path. Keep the sample solution for inspection and your learner solution for the build.

## Diagnose two changes without editing the sample

Apply what you learned to two requests from the support team. Work independently for the first five minutes, then explain your findings to a partner.

1. Return to the QA sample tab or follow the instructor’s demonstration. The supervisor wants the request list to display a column that is already visible when a request is opened.
2. In the sample app, identify the list and open one row.
3. In the solution, locate the **view** and the **form** used by that experience.
4. Record their exact labels and name the component you would inspect first.

5. A colleague says a specific row is missing.
6. Use the results you observed under the permitted and restricted identities.
7. Record whether each could open the app, which view they used and whether each could see the row.

   - If one identity couldn't open the app, record the row check as **Blocked**.
8. Explain the next check you would run before changing the view or anyone’s roles.

9. Explain both findings to your partner and give one observation that supports each conclusion.
10. Keep the sample and roles unchanged.

    - If the instructor demonstrated the access comparison, label it as instructor-observed.

> **You should see…** a specific view and form, two observations and a next diagnostic step.
>
> A successful app launch and a successful row access test are separate evidence. If you switched to Dev to prepare the learner solution, use the QA sample tab for this read-only diagnosis. Switch back to Dev before Lab 2.

## Review your results

You traced a sample row through the app and metadata, distinguished an access test from a layout check and set up the Dev solution for the onboarding extension.

## Hand off to Lab 2

In Dev, verify the unmanaged **Customer Onboarding Extension** solution and `d365lab` publisher. On the build route the solution can be empty. An approved pre-imported starter already has the app and table. Verify Harbor Demo Account in Dev as described in [Day 1 starting state](../../labfiles/starter/01-start-here.md), then open [Lab 2 — Choose your Lab 2 path](02-build-the-onboarding-intake.md#choose-your-lab-2-path).

## Clean up

1. Close sample app tabs and sign out of the temporary runtime test profile if you used one.

2. Keep the learner solution for Lab 2.
3. Reopen your learner solution overview in Dev and confirm the supplied Account is available for Lab 2.
