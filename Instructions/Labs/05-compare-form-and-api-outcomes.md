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

An approved integration will eventually update Harbor requests. Compare a form save with a direct Dataverse update, then specify what Day 3 must enforce.

In this challenge, you will:

- Predict whether each path evaluates the form handler.
- Use one disposable record for both tests.
- Verify the persisted outcome, restore the original note and propose Day 3 acceptance tests.

Allow **35 minutes**. Spend 8 minutes preparing and predicting, 12 comparing writes, 8 diagnosing and restoring, and 7 on the handoff.

## Before you start

If this is your first Day 2 activity, follow [Set up your Day 2 Dev baseline](../../labfiles/starter/02-start-here.md). The supplied unmanaged solution ZIP is in `labfiles/starter`.

Complete [Lab 4 — Attach and publish the library](04-validate-onboarding-form.md#attach-and-publish-the-library) and [Prove the behaviour in the app](04-validate-onboarding-form.md#prove-the-behaviour-in-the-app). Verify the Yes-plus-blank save is blocked on the published form before proceeding. Complete the form rejection check on the disposable control below before attempting the API comparison. Review [starting state](../../labfiles/starter/02-start-here.md) and have a plain-text editor ready. The comparison uses the signed-in browser identity's approved Dataverse access on an isolated Dev record. Use the instructor-led route if developer tools or API testing are restricted. Tell the instructor if the comparison is unavailable.

## Establish a controlled baseline

1. In the same assigned Dev and published **Customer Onboarding** app from Lab 4, create this separate disposable record:

   - **Request name** — `Harbor D2 API Control`
   - **Account** — `Harbor Demo Account`
   - **Follow-up required** — **Yes**
   - **Follow-up notes** — `Restore this API control note.`
   - **Intake received** — **No** on create

2. Save and reopen the request. Verify Yes and the valid note persisted. Follow [Capture an onboarding request row ID](02-build-the-onboarding-intake.md#capture-an-onboarding-request-row-id) while `Harbor D2 API Control` is open. Keep the GUID without braces for the script and the instructor-led fallback.
3. Predict the result of trying to clear the notes in the form and through the API under the Day 2 baseline.
4. Clear notes on the control in the form and try **Save**. Record feedback and verify from a separate tab that the original note persisted.
5. Discard the unsaved form edit and reopen the control. Keep the record closed to other editors during the API comparison.

> **You should see…** the normal form rejects the invalid change and the original note stays persisted. If the form allows the save, restore the note and investigate the Lab 4 setup before this comparison.

## Compare the API outcome and restore the record

Use the saved GUID and rejected form outcome from **Establish a controlled baseline** above. If the form save was accepted, restore the note and finish [Lab 4 — Prove the behaviour in the app](04-validate-onboarding-form.md#prove-the-behaviour-in-the-app) before continuing.

1. Keep the saved synthetic control open in the assigned Dev app. Open Edge or Chrome Developer Tools with **F12**, then select **Console**. Enter `typeof Xrm !== "undefined" && Boolean(Xrm.WebApi)`. Continue on the direct route only if it returns `true` in the approved app context. Otherwise use [the instructor-led connector comparison](#use-the-instructor-led-connector-comparison-when-needed).
2. Create a blank plain-text file in your local `Day02-Harbor` folder. Paste the complete script from [Create the comparison file](#create-the-comparison-file), then replace both marked values and save as `compare-api-update.js` in UTF-8. Reopen the file to check that the extension is `.js`.

   - `REPLACE_WITH_ASSIGNED_DEV_ORG_URL` — in the same Console, enter `Xrm.Utility.getGlobalContext().getClientUrl()`. Check that the returned base URL is your assigned Dev URL. Inside the double quotes of the `expectedDevUrl` declaration, replace only the placeholder text with that returned URL.
   - `REPLACE_WITH_API_CONTROL_ROW_GUID` — inside the double quotes of the `rowId` declaration, replace only the placeholder text with the GUID copied from `Harbor D2 API Control`. Save and confirm that neither placeholder remains.

3. With instructor authorization, copy the reviewed contents of your saved file into **Console** in the verified app tab and press **Enter**. If the browser or organization blocks console execution, use [the instructor-led connector comparison](#use-the-instructor-led-connector-comparison-when-needed). The script checks the environment and exact named record, tries the update, reads the persisted value and restores the original note in its cleanup block.
4. Check the outcome in the Console. An existing server rule, permission failure or other platform behavior can change the result.
5. Reopen the control in the app. Verify **Follow-up required** is still **Yes**, **Follow-up notes** is `Restore this API control note.`, and the Account remains unchanged. If cleanup did not finish, restore the original note from a fresh form and verify. Escalate any failed restore immediately.

> **You should see…** a comparison of two write paths and a valid restored control. A form handler is invoked by its registered form event. If the API write is rejected, capture the actual reason or route it to the instructor for diagnosis.

## Create the comparison file

Copy this complete block into the local `compare-api-update.js` file. Substitute the assigned Dev URL and disposable control GUID before use. Return to step 3 of **Compare the API outcome and restore the record**.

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
        typeof before.d365lab_followupnotes !== "string" ||
        !before.d365lab_followupnotes.trim()) {
        throw new Error("Use the exact disposable API control row with Yes and valid notes.");
    }

    let comparison;
    try {
        await Xrm.WebApi.updateRecord(table, rowId, { d365lab_followupnotes: null });
        const after = await Xrm.WebApi.retrieveRecord(table, rowId, query);
        comparison = {
            rowId,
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
        console.info("API control notes restored or unchanged.", rowId);
    }
    console.info("API comparison", comparison);
}()).catch((error) => console.error("Comparison stopped. Verify control notes and record the error.", error));
~~~

## Use the instructor-led connector comparison when needed

1. Ask the instructor to run the one-off Dataverse **Update a row** action scoped to the exact Dev control row. Observe the cleared note in a fresh form while **Follow-up required** stays **Yes**.
2. Watch the instructor restore the original note and verify it after reload. Record the connector outcome separately from a direct `Xrm.WebApi` caller test.
3. Use **Instructor-observed** if the instructor performed the run. Mark the direct caller route **Blocked** if browser or organization policies prevent it.

   <img src="../../labfiles/media/api-run-history.jpg" alt="Dev history for the instructor’s one-off Dataverse connector comparison." width="538" style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

## Define the Day 3 acceptance evidence

1. Compare the form result and the API result, then verify that the original note was restored.
2. Specify two future negative cases, a Yes-plus-blank create and an update that clears a saved Yes row's notes.
3. Specify one valid case and how to check persisted state after rejection.
4. State which outcome depends on authorization or server-side validation, and give one reason the receipt flow cannot serve as the synchronous validator.
5. Discuss your results and proposed Day 3 checks with the instructor.

## Summary

Day 2 adds post-create receipt and feedback on the intake form. Day 3 will add validation during Dataverse writes so the integration path follows the same rule.

## Clean up

1. Close developer tools and leave the control in its verified valid state.
2. Preserve the Dev solution and the two Day 1 records. Reset only through the assigned lab administrator.
3. Confirm that the control still has valid notes and that the shared Account remains available.

[Microsoft Learn: getClientUrl](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-utility/getglobalcontext/getclienturl) · [Microsoft Learn: Xrm.WebApi updateRecord](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord) · [retrieveRecord](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord)
