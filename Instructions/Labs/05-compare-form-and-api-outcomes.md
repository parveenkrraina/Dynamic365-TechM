---
lab:
  title: 'Compare form and API write outcomes'
  description: 'Explain the form boundary by comparing the same condition on a synthetic Dev row and restoring the baseline.'
  level: 300
  duration: 35
  islab: true
  status: 'in-development'
  targetDate: '2026-12-24'
previous_lab: /Instructions/Labs/04-validate-onboarding-form.md
---

# Compare form and API write outcomes

**Day 2 final exercise · 35 minutes**

Harbor’s activation date has moved. The coordinator sets **Follow-up required** to **Yes** so the request appears in the follow-up queue. The note tells the next coordinator what to do. If the note is blank, the next coordinator can find the request but has no next action.

In Lab 4, JavaScript stopped the published form from saving a request with **Yes** and blank notes. Harbor also plans to let an integration update requests directly in Dataverse. In this exercise, you will attempt the same change on the same synthetic request through the form and through the API, check what Dataverse saved, and restore the original note. The result tells you what Day 3 must enforce.

## Before you start

- Use your assigned **Dev** sandbox and the published **Customer Onboarding** app. If you are joining on Day 2, start with the [Dev baseline check](../../labfiles/starter/02-start-here.md#confirm-the-data-and-access).
- Complete [Lab 4 — Prove the behaviour in the app](04-validate-onboarding-form.md#prove-the-behaviour-in-the-app). The published form should reject a save with **Follow-up required** set to **Yes** and blank notes.
- Use Edge or Chrome and a plain-text editor. Use the [instructor-led comparison](#use-the-instructor-led-connector-comparison-when-needed) if Console execution is unavailable or unapproved.

## Establish a controlled baseline

Use one synthetic request for both tests. In **Active Onboarding Requests**, search for the exact name `Harbor D2 API Control` before selecting **New**. For a rehearsal, reuse an existing row only if its account is `Harbor Demo Account`, **Follow-up required** is **Yes**, and its saved note is `Restore this API control note.` If multiple rows match or the existing row differs, ask the instructor to identify the disposable control. Use one editor throughout. For an existing verified row, skip steps 1 and 2 and reopen it without saving in step 3. Leave **Intake received** unchanged.

1. In **Customer Onboarding**, open **Onboarding Requests** and select **New**.
2. Enter these values:

   | Field | Value |
   |---|---|
   | **Request name** | `Harbor D2 API Control` |
   | **Account** | `Harbor Demo Account` |
   | **Follow-up required** | **Yes** |
   | **Follow-up notes** | `Restore this API control note.` |
   | **Intake received** | **No** when creating the row |

3. For a new request, select **Save**. For either path, reopen the request from the list. Confirm **Request name**, **Account**, **Follow-up required**, and the original note. If the Lab 3 flow sets **Intake received** to **Yes**, leave it as it is.
4. With the saved form open, press **Ctrl+L**. Find `pagetype=entityrecord` and the separate `id=` query parameter. Copy only the value after `id=` up to the next `&` or the end of the URL. Leave the `appid` value in the URL.
5. Remove the outer braces if present, including encoded braces `%7B` and `%7D`. Keep all hyphens. The GUID has five groups of 8-4-4-4-12 characters. If the URL still shows the grid or a dialog, open the saved row in the main app page. If you cannot identify the row ID, ask the instructor to confirm it before continuing.

> **You should see…** one saved test request with **Yes** and the original note. Keep its row ID for the API or connector test.

## Try the same change through the form

1. On `Harbor D2 API Control`, keep **Follow-up required** set to **Yes**.
2. Clear **Follow-up notes** and select **Save**.
3. Look for `Enter follow-up notes before saving.` In a separate app tab, reopen the same request from the list using the row ID captured earlier. Check the saved **Follow-up notes** there. A notification by itself does not prove the save was cancelled.
4. Discard the unsaved edit in the first tab. Keep the fresh form open for the API test and use only one editor for this record.

> **You should see…** the form rejects the save and the original note remains in Dataverse. If the blank note persisted, restore the original note in the fresh tab, select **Save**, then reload and confirm it persisted. Stop before running the API or connector comparison. In Dev, review [Lab 4 — Attach and publish the library](04-validate-onboarding-form.md#attach-and-publish-the-library). Check the enabled form **On Save** binding, `CustomerOnboarding.onSave`, the execution-context checkbox, and the published library. Rerun the form check and continue only after the fresh tab still shows the original note.

![The Dev form displays the validation message and the request remains Unsaved.](../../labfiles/media/lab5-blank-note-save-blocked.svg)

If the designer reports **Offline** during **Save and publish**, retry publication before reopening the app. Under **Events** > **On Save**, select `CustomerOnboarding.onSave`. The `CustomerOnboarding.onChange` function can show the same banner without cancelling the save. Keep **Enabled** and **Pass execution context as first parameter** selected. Confirm the saved value from a fresh record tab.

## Compare the API outcome and restore the record

1. In the fresh app tab, press **F12** and open **Console**. Enter `typeof Xrm !== "undefined" && Boolean(Xrm.WebApi && Xrm.Utility)`. Continue if it returns `true` and the instructor has approved Console execution. Otherwise use the [instructor-led comparison](#use-the-instructor-led-connector-comparison-when-needed).
2. In the same Console, enter `Xrm.Utility.getGlobalContext().getClientUrl()`. Check that the result matches your assigned Dev URL. Copy the base URL exactly as returned, without surrounding quotation marks. Use the returned URL rather than the form URL with its path and query parameters.
3. In the local `Day02-Harbor` folder, create a plain-text file named `compare-api-update.js`. Paste the [complete comparison script](#create-the-comparison-file). Replace only the placeholder text inside the double quotes:

   | Variable | Placeholder | Value |
   |---|---|---|
   | `expectedDevUrl` | `REPLACE_WITH_ASSIGNED_DEV_ORG_URL` | Base URL from step 2 |
   | `rowId` | `REPLACE_WITH_API_CONTROL_ROW_GUID` | Row GUID from [Establish a controlled baseline](#establish-a-controlled-baseline), without braces |

4. Save as UTF-8 and confirm the filename ends in `.js`. Copy the full file contents into the **Console** of the same Dev app tab and press **Enter**. If the browser or organization blocks execution, use the [instructor-led comparison](#use-the-instructor-led-connector-comparison-when-needed).
5. Wait for **API comparison** or **Comparison stopped**. The script reads the row immediately after the update and attempts restoration before printing the final result.

   | Console output | What you can conclude |
   |---|---|
   | `updateAccepted: true` and `invalidStatePersisted: true` | Dataverse returned **Yes** with blank notes before restoration. |
   | `updateAccepted: true` and `invalidStatePersisted: false` | The update succeeded, but the readback did not show the invalid combination. |
   | **Comparison stopped** | Check the error and the saved row. Only a rejection that explicitly identifies the follow-up rule confirms server-side enforcement. A permissions error, failed read or restoration error leaves the comparison inconclusive. |

   **Dev rehearsal result.** The form blocked the save. The direct API returned `updateAccepted: true` and `invalidStatePersisted: true`. At readback, Harbor was still flagged for follow-up, but the next coordinator had no instructions. The script captured that result before restoring the note, even though the Console printed `API control notes restored or unchanged.` first. Expand **API comparison** to check both values in your own run.

6. Even after an error, open a fresh app tab and reopen the same row from the list. Check its ID, **Account** = `Harbor Demo Account`, **Follow-up required** = **Yes** and **Follow-up notes** = `Restore this API control note.`. If only the note needs repair on the verified row, enter the original text, select **Save**, then reload and verify all three values again. Stop and tell the instructor if the row identity or other values differ, or if restoration fails.

> **Verified after reopening in Dev.** The header showed **Harbor D2 API Control – Saved**. On **General**, **Account** was `Harbor Demo Account`, **Follow-up required** was **Yes**, and **Follow-up notes** read `Restore this API control note.` The blank note appeared in the earlier API readback. The reopened form shows the state after restoration. Leave **Intake received** unchanged.

![The Console shows updateAccepted and invalidStatePersisted as true. The reopened Harbor D2 API Control form shows Yes and the restored note.](../../labfiles/media/lab5-api-comparison-restored.png)

## Create the comparison file

Use this complete script in step 3 of [Compare the API outcome and restore the record](#compare-the-api-outcome-and-restore-the-record).

~~~javascript
/*
 * Instructor-approved Dev comparison only. Use the published model-driven app
 * browser context under the approved account. Substitute the signed-in Dev URL
 * and the existing disposable "Harbor D2 API Control" row ID.
 */
(async function compareApiUpdate() {
    const expectedDevUrl = "REPLACE_WITH_ASSIGNED_DEV_ORG_URL";
    const rowId = "REPLACE_WITH_API_CONTROL_ROW_GUID";
    const table = "d365lab_onboardingrequest";
    const query = "?$select=d365lab_name,d365lab_followuprequired,d365lab_followupnotes";

    if (typeof Xrm === "undefined" || !Xrm.WebApi || !Xrm.Utility) {
        throw new Error("Use the approved model-driven app browser context.");
    }
    const devUrl = Xrm.Utility.getGlobalContext().getClientUrl();
    if (devUrl.replace(/\/$/, "") !== expectedDevUrl.replace(/\/$/, "")) {
        throw new Error("The active Dataverse URL does not match the assigned Dev URL.");
    }
    if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(rowId)) {
        throw new Error("Enter the existing test row GUID without braces.");
    }

    const before = await Xrm.WebApi.retrieveRecord(table, rowId, query);
    if (before.d365lab_name !== "Harbor D2 API Control" ||
        before.d365lab_followuprequired !== true ||
        before.d365lab_followupnotes !== "Restore this API control note.") {
        throw new Error("Check the control name, Yes flag and exact original note before testing.");
    }

    let comparison;
    try {
        await Xrm.WebApi.updateRecord(table, rowId, { d365lab_followupnotes: null });
        const after = await Xrm.WebApi.retrieveRecord(table, rowId, query);
        comparison = {
            updateAccepted: true,
            invalidStatePersisted: after.d365lab_followuprequired === true &&
                !((after.d365lab_followupnotes || "").trim())
        };
    } finally {
        const current = await Xrm.WebApi.retrieveRecord(table, rowId, query);
        if (current.d365lab_followupnotes !== before.d365lab_followupnotes) {
            await Xrm.WebApi.updateRecord(table, rowId, {
                d365lab_followupnotes: before.d365lab_followupnotes
            });
        }
        const restored = await Xrm.WebApi.retrieveRecord(table, rowId, query);
        if (restored.d365lab_followupnotes !== before.d365lab_followupnotes) {
            throw new Error("Restore the API control's original notes now and verify the row.");
        }
        console.info("API control notes restored or unchanged.");
    }
    console.info("API comparison", comparison);
}()).catch((error) => console.error("Comparison stopped. Verify control notes and record the error.", error));
~~~

## Use the instructor-led connector comparison when needed

1. Confirm the instructor’s flow uses **Dev**. Recheck the saved request, account, **Yes** flag and exact original note. Use the same verified GUID for both runs.
2. In **Microsoft Dataverse** > **Update a row**, set **Table name** to **Onboarding Requests** and **Row ID** to that GUID. For **Follow-up notes**, enter `json('null')` as an expression. An empty input skips the column. Leave all other columns untouched. Run once.
3. Check the run status. A successful run alone does not show which values persisted.

   ![Example run history showing Test succeeded and a duration, without saved field values.](../../labfiles/media/api-run-history.jpg)

4. Before restoring, reopen the same row in a fresh tab. Check whether **Follow-up required** is still **Yes** and **Follow-up notes** is blank. If the run failed, inspect the error and still check the row. A permissions failure cannot establish that the rule ran.
5. If the note was cleared, replace the expression with the literal text `Restore this API control note.` and run the same action again. Reopen the row in another fresh tab and verify the account, flag and original note as in [step 6 of the API comparison](#compare-the-api-outcome-and-restore-the-record). Use the form repair there if needed. Report this as a connector comparison. The direct API test remains pending unless run separately.

## Define the Day 3 acceptance evidence

1. Explain what happened to the form save and what happened to the API or connector write.
2. For Day 3, test both an attempted create with **Yes** and blank notes and an update that clears the note on an existing **Yes** request. Both should be rejected through the form and the API. After a rejected update, reopen the row and verify that the original note is still there.
3. Confirm that **Yes** with valid notes still saves through both paths.

## Summary

Lab 4 added feedback and validation to the published form. Lab 5 tested whether the same invalid change can persist through a direct Dataverse write. Day 3 adds validation on the Dataverse write so the requirement applies to both paths.

## Clean up

1. Close developer tools and leave the test row with its original valid note.
2. Keep the Dev solution, the Day 1 practice requests, and the shared Account for the next session.

[Microsoft Learn — Record URL parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url) · [Get the client URL](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-utility/getglobalcontext/getclienturl) · [Update a record](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord) · [Retrieve a record](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord) · [Update a row](https://learn.microsoft.com/en-us/power-automate/dataverse/update) · [JSON expression](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference#json)
