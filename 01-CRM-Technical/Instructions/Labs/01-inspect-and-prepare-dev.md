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
---

# Inspect the CRM sample and prepare the Dev solution

In this exercise you will identify the app, table, form and view, compare access observations
and create your unmanaged Dev solution. A support coordinator receives a synthetic escalation
after a customer activation date moves. The current training scenario represents an inbox-based
handoff with no dependable view of who needs follow-up. You will inspect how the training app
surfaces Dataverse rows, then create the container in which the four-day extension will be built.

This exercise should take approximately **50** minutes to complete.

## Before you start

1. Assigned Dev environment with Dataverse, approved entitlement, maker access and a current
   supported browser.
2. Confirm the [table-authoring prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).
3. Read [Day 1 starting state](../../labfiles/starter/01-start-here.md) and open the
   [evidence log](../../labfiles/starter/day1-evidence.csv).
4. Obtain the sample solution name, app URL, sample row name and test identity instructions from
   the instructor.
   - When using the supplied-starter path, the learner package is
     [CustomerOnboardingExtension_1_0_0_1.zip](../../labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip).
     Import it into the assigned Dev environment only if the instructor directs you to do so.
   - The sample is an inspection baseline.

### Suggested pacing

Allow 5 minutes for the environment check, 12 for tracing the app and comparing access, 10 for
layers and dependencies, 15 for the unmanaged solution, and 8 for the independent diagnosis.
These are planned timings.

## Inspect the sample environment

Use the supplied sample to identify components and compare access.

### Confirm your assigned environment

Confirm the assigned environment before making any edits.

1. Sign in to [Power Apps](https://make.powerapps.com/) at
   `https://make.powerapps.com/` as the assigned maker.
2. Open the environment picker, select the Dev name from your allocation and read it back.
3. Select **Solutions**.
4. Search for `Customer Onboarding Extension`.
   - On a new run, expect zero learner solutions with that name.
5. Open the assigned sample solution.
6. Confirm that its app and table appear in the object list.

> **You should see…** the assigned Dev label and a visible sample solution.
>
> **If the sample is absent:** Confirm the environment and report the missing allocation.
>
> Continue inspection on the instructor screen while access is restored.

### Trace the app and compare access

Trace a row from its list in the running app to the related solution metadata.

1. Open the supplied sample app URL.
2. Select the assigned sample page and locate the identified row in the view.
3. Open the row.
4. Record the view name, form or page label, and row name.

5. Return to **Solutions** and open the sample solution.
6. Select **Apps**, then **Tables**.
7. Open the sample table, then inspect **Forms**, **Views** and **Relationships**.
8. Record which component controls the list and which controls the row layout.
9. With the instructor, compare the same test row using a permitted sample identity and a
   restricted sample identity, in separate browser profiles.
10. Use the instructor-operated comparison if you were issued only a maker identity.
11. Note whether the app opened for each identity before comparing the row.
    - If the restricted identity cannot open the app, record an app access block and leave row
      access pending.
12. Record D1-02 using the identity labels, observed outcome and access boundary.
13. Compare with [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

> **You should see…** the permitted identity can open its fixture.
>
> For the prepared negative test both identities open the sample app, but only the permitted identity can access the designated row.
>
> **If both see it:** Record the observed exception and ask the instructor to review ownership,
> sharing, team membership and cumulative security roles.

### Inspect a layer and trace a dependency

Use the existing sample fixture to explain why a published component can behave differently and
what the component needs to run. Allow 10 minutes within this lab for both checks.

1. In **Power Apps** > **Solutions**, open the supplied sample solution and select the table,
   form or view named by the instructor.
2. On its command bar select **Advanced** > **See solution layers**.
3. Follow [inspect solution layers](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-layers).
4. Open an available layer and compare one visible property across layers where two layers exist.
5. Record the component, layer names and observed property.
   - If you see one layer, record that observation and use the instructor’s prepared two-layer
     fixture for comparison.
6. Return to the sample solution.
7. Select its designated app or form and open **Advanced** > **Show dependencies**.
8. Open **Uses** and record one dependency the selected component needs.
9. Open **Used by** and record one observed consumer or record that the tab is empty.
10. Follow [view component dependencies](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/view-component-dependencies).
11. Record the sample component’s layer and property observations in D1-07.
12. Keep the dependency findings for D1-08 after creating your solution.

> **You should see…** a layer list and a dependency report for supported fixture components.
>
> **If a command is unavailable:** Confirm you are selecting a supported component within the
> sample solution.
>
> Record instructor-observed results separately from your own results.

## Prepare the learner solution

Create the development container that you will use across the four days.

### Create and verify the unmanaged solution

Use a single named container across all four days. Follow [Create a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution).

1. In your assigned Dev environment, select **Solutions** > **New solution**.
2. Enter these solution settings.
   - **Display name** — `Customer Onboarding Extension`
   - **Name** — `CustomerOnboardingExtension`
   - **Version** — `1.0.0.0`
3. Under **Publisher**, select the allocated training publisher with customization prefix `d365lab`.
   - If the prefix differs, pause before creating tables.
4. Ask the instructor to resolve the allocation.
5. Select **Create**.
6. Open the solution and verify its display name, publisher and unmanaged type.
7. Record D1-01.
8. Leave the sample solution unchanged.
9. In **Solutions**, compare the prepared managed sample and your new unmanaged solution using the solution type or **Managed** indicator.
10. Record both types and the dependency you inspected in D1-08.

> **You should see…** one learner unmanaged solution with the agreed publisher and no new course-specific table yet.
>
> **If the name already exists:** Open it and compare its ownership and version with your prior evidence before continuing.

## Diagnose two changes without editing the sample

Apply what you learned to two requests from the support team. Work independently for the first
five minutes, then explain your findings to a partner.

1. The supervisor wants the request list to display a column that is already visible when a request is opened.
2. In the sample app, identify the list and open one row.
3. In the solution, locate the **view** and the **form** used by that experience.
4. Record their exact labels and name the component you would inspect first.
5. A colleague says a specific row is missing.
6. Use the evidence you captured from the permitted and restricted identities.
7. Record whether each could open the app, which view they used and whether each could see the row.
   - If one identity couldn't open the app, record the row check as **Blocked**.
8. Explain the next check you would run before changing the view or anyone’s roles.
9. Record both findings in **D1-10**, including one observation that supports each conclusion.
10. Keep the sample and roles unchanged.
    - If the instructor demonstrated the access comparison, label it as instructor-observed.

> **You should see…** a specific view and form, two observations and a next diagnostic step.
>
> A successful app launch and a successful row access test are separate evidence.

## Review your results

You traced a sample row through the app and metadata, distinguished an access test from a layout
check and set up the Dev solution for the onboarding extension.

## Clean up

1. Close sample app tabs and sign out of the temporary runtime test profile if you used one.
2. Keep the learner solution for Lab 2.
3. Reopen its overview and confirm the sample solution and supplied Account remain available.
