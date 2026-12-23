---
lab:
  title: 'Record intake receipt in Dataverse'
  description: 'Build a solution-aware Added flow and verify the receipt on exactly the selected training row.'
  level: 200
  duration: 25
  islab: true
  status: 'in-development'
  targetDate: '2026-12-24'
previous_lab: /Instructions/Labs/02-build-the-onboarding-intake.md
next_lab: /Instructions/Labs/04-validate-onboarding-form.md
---

# Record intake receipt in Dataverse

**Day 2 · 25 minutes**

Harbor’s coordinator can now save a request and find it in the follow-up view. The team still needs a Dataverse flag that shows the system processed the new intake.

In this exercise, you will add a receipt flow to the existing solution. You will create one request, match that request’s row ID to the flow run and verify that **Intake received** changes to **Yes**. Then you will edit the same request to check that an ordinary edit does not trigger the Added flow.

## Before you start

If this is your first Day 2 activity, follow [Set up your Day 2 Dev baseline](../../labfiles/starter/02-start-here.md). The supplied unmanaged solution ZIP is in `labfiles/starter`.

Review the [starting state](../../labfiles/starter/02-start-here.md). Open [Power Automate](https://make.powerautomate.com/) and [Power Apps](https://make.powerapps.com/). Confirm the approved Microsoft Dataverse connection, scope and record ownership. In an individual allocation use **User** for rows owned by the connection user. Use a broader scope only if explicitly assigned by the instructor and supported by the approved connection's access.

**Required from Day 1:** Verify the unmanaged Dev solution from [Lab 1 — Create and verify the unmanaged solution](01-inspect-and-prepare-dev.md#create-and-verify-the-unmanaged-solution). Verify the published app, request table, Account lookup and **Intake received** column from [Lab 2 — Create the request table and Account lookup](02-build-the-onboarding-intake.md#create-the-request-table-and-account-lookup) and [Publish the form, views and app](02-build-the-onboarding-intake.md#publish-the-form-views-and-app). If you missed Day 1, follow the [Day 2 import and baseline checks](../../labfiles/starter/02-start-here.md#confirm-the-data-and-access) before creating the flow. An imported baseline needs its synthetic Account provisioned separately.

## Create a solution-aware receipt flow

Update the same row that started the flow. The trigger supplies the ID automatically, so you do not paste a test GUID into the receipt action.

1. In **Power Automate**, select the assigned Dev environment.
2. Select **Solutions** > **Customer Onboarding Extension**.
3. Select **New** > **Automation** > **Cloud flow** > **Automated**.
4. Name the flow `Record Harbor Intake Receipt`.
5. In the trigger picker, search for and select **When a row is added, modified or deleted** under **Microsoft Dataverse**, then select **Create**. If the designer requests a connection, use the approved Dataverse connection from [Confirm the data and access](../../labfiles/starter/02-start-here.md#confirm-the-data-and-access).
6. Configure the trigger.

   | Setting | Value |
   |---|---|
   | Change type | **Added** |
   | Table name | **Onboarding Requests** |
   | Scope | **User** for same-owner training, or the explicitly assigned scope |
   | Select columns | Leave blank |
   | Filter rows | Leave blank |

   <img src="../../labfiles/media/dataverse-added-trigger.jpg" alt="Dev trigger card with Added, Onboarding Requests and User scope." width="394" style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

7. In the solution, verify the trigger uses a Microsoft Dataverse connection reference bound to the approved Dev connection. Use the existing approved reference if available. Have the lab admin resolve an unbound or unauthorized connection.
8. Under the trigger select **+ New step** in the classic designer shown in the guide. In the new designer select the **+** below the trigger, then **Add an action**. Search for **Update a row** and select the action from **Microsoft Dataverse**.
9. Configure the action.

   | Setting | Value |
   |---|---|
   | Table name | **Onboarding Requests** |
   | Row ID | The trigger's unique request identifier |
   | Intake received | **Yes** |

   <img src="../../labfiles/media/dataverse-update-row.jpg" alt="The action uses the Onboarding Request identifier token for Row ID." width="394" style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

10. Use the same approved connection reference for the action. Leave unrelated fields empty.
11. In **Row ID**, select the trigger’s **Onboarding Request** token with the description **Unique identifier for entity instances**. Leave lookup tokens unselected. If the token is missing or ambiguous, use [Verify the primary ID column and bind it](#verify-the-primary-id-column-and-bind-it). In the classic designer, select **Show advanced options** to find **Intake received** if it is not shown.
12. Save the flow and confirm it is on. If the trigger registration fails, record the message and ask the lab admin to check connector licensing, connection access and callback registration privileges.

> **You should see…** one Dataverse Added trigger, one Update action, and a Row ID sourced from the trigger. Use the committed row's ID. A fabricated ID can cause an upsert.

## Verify the primary ID column and bind it

Use this fallback only if the trigger’s row ID token is missing or ambiguous, then continue to the create-and-edit check.

1. In the published **Customer Onboarding** app in assigned Dev, open a saved synthetic request. In an approved app browser context, open **Developer Tools** > **Console** and evaluate `Xrm.Utility.getGlobalContext().getClientUrl()`. Copy the returned base URL without its surrounding quotes or final slash. If Console use is blocked, ask the instructor to provide the verified base URL for your assigned Dev environment.
2. In a new tab, append `/api/data/v9.2/EntityDefinitions(LogicalName='d365lab_onboardingrequest')?$select=LogicalName,PrimaryIdAttribute` to that URL and open the resulting address with your assigned account. Read the value next to `PrimaryIdAttribute`. The course schema expects `d365lab_onboardingrequestid`. If the value differs, or the request fails, stop and check the selected environment and solution with the instructor.
3. In **Update a row**, select **Row ID** and open the expression editor (**fx** in the new designer or the **Expression** tab in the classic designer). Enter `triggerOutputs()?['body/d365lab_onboardingrequestid']` without an initial `@`. Confirm the expression and save. Continue at [Verify a create and compare an edit](#verify-a-create-and-compare-an-edit).

> **You should see…** an expression attached to **Row ID**. Each flow run resolves this expression to the row that started that run.

[Microsoft Learn — Query table definitions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query-metadata-web-api) · [Update a row](https://learn.microsoft.com/en-us/power-automate/dataverse/update)

## Verify a create and compare an edit

Use the row ID to prove that the successful flow run belongs to your request. Then check whether editing the request created another run.

1. In **Customer Onboarding** > **Onboarding Requests**, select **New**.
2. Create a fresh record.

   - **Request name** — `Harbor D2 Receipt`
   - **Account** — `Harbor Demo Account`
   - **Follow-up required** — **No**
   - **Follow-up notes** — blank
   - **Intake received** — **No**

3. Save the record. Confirm its owner matches the allocated trigger scope. Follow [Capture an onboarding request row ID](02-build-the-onboarding-intake.md#capture-an-onboarding-request-row-id) for `Harbor D2 Receipt` and retain the GUID for the run comparison.
4. In Power Automate, open **Solutions** > **Customer Onboarding Extension** > **Record Harbor Intake Receipt**. In **28-day run history**, open the run matching the creation time. Expand the trigger and **Update a row** cards. Compare the trigger output’s request ID and action input **Row ID** with the saved request GUID.
   <img src="../../labfiles/media/receipt-run-history.jpg" alt="Dev run history shows Status and Duration for each receipt run." width="538" style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

5. After **Update a row** succeeds, refresh or reopen the request and confirm **Intake received** is **Yes**. In the matching run details, verify the start time and successful status.
6. Edit the same row's name to `Harbor D2 Receipt - edited`. Save it and note the edit time for the run-history comparison.
7. Refresh the run history and compare the rows and timestamps during the verification window. Check whether the edit generated a run for that GUID and whether **Intake received** remains **Yes**. If the result is delayed or inconclusive, tell the instructor.

> **You should see…** a successful run for the creation and no corresponding Added run for the edit during your observation window.
>
> **If the receipt stays No:** Check whether a run exists. With no run, inspect flow state, trigger scope and the committed row. With a failed run, inspect the failing card, row ID and connection permissions. With a successful run, verify the matching GUID before refreshing the form.

## Summary

You marked receipt after a Dataverse creation and used run history to distinguish the create from an ordinary edit. The model-driven app supplies today's input. A canvas app creating a qualifying row in the same table can supply the same event under the approved scope.

## Clean up

1. Keep the flow, connection reference and edited synthetic request for the instructor checkpoint. Keep the two Day 1 baseline records intact.
2. Confirm that only the designated training flow is active. Ask the instructor before removing anything.
3. Tell the instructor if the flow check is blocked. Continue to [Lab 4 — Before you start](04-validate-onboarding-form.md#before-you-start).

[Microsoft Learn: Dataverse trigger](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger) · [Update a row](https://learn.microsoft.com/en-us/power-automate/dataverse/update) · [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
