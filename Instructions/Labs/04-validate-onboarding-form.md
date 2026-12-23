---
lab:
  title: 'Validate the onboarding form'
  description: 'Write, register and debug synchronous JavaScript on the existing Onboarding Intake form.'
  level: 300
  duration: 60
  islab: true
  status: 'in-development'
  targetDate: '2026-12-24'
previous_lab: /Instructions/Labs/03-record-intake-receipt.html
next_lab: /Instructions/Labs/05-compare-form-and-api-outcomes.html
---

# Validate the onboarding form

Day 1 showed or hid notes. The Harbor coordinator now needs feedback while editing and must provide a substantive note before saving a follow-up request in the configured form.

In this exercise, you will:

- Write a predicate using the two Dataverse attributes and check whitespace.
- Register JavaScript on both column **On Change** events and form **On Save**.
- Verify rejection, correction and the No branch.
- Debug one invalid save with browser developer tools.

Allow **60 minutes**. Spend 12 minutes on the predicate, 18 on publication and registration, 20 on the test matrix and 10 on diagnosis.

## Before you start

If this is your first Day 2 activity, follow [Set up your Day 2 Dev baseline](../../labfiles/starter/02-start-here.md). The supplied unmanaged solution ZIP is in `labfiles/starter`.

Use your assigned Dev and the Day 1 **Onboarding Intake** form. Open the [test cases](../../labfiles/data/day02-test-cases.csv). Have a plain-text editor ready. Use Node.js only if you run the optional local checks.

**Required from earlier labs:** Use the published **Onboarding Intake** form, both follow-up columns and the active visibility rule from [Day 1 Lab 2 — Publish the form, views and app](02-build-the-onboarding-intake.md#publish-the-form-views-and-app) and [Apply the follow-up rule](02-build-the-onboarding-intake.md#apply-the-follow-up-rule). If they are absent, use [Day 2 baseline recovery](../../labfiles/starter/02-start-here.md) or return to those Day 1 sections. Follow [Lab 3 — Verify a create and compare an edit](03-record-intake-receipt.md#verify-a-create-and-compare-an-edit) before starting. If the flow is blocked, retain that result and continue with instructor approval. The form check does not rely on the receipt flow succeeding.

## Create the JavaScript file and write the predicate

1. Create a local folder named `Day02-Harbor`. In your editor, create a blank plain-text file in that folder.
2. Copy the complete JavaScript block below into the file. Save it as `onboarding-form.js` using UTF-8. If your editor adds a text extension, use **Save as type > All files** and verify the filename ends in `.js`.

~~~javascript
/* Customer Onboarding Extension. Register on the Onboarding Intake form. */
(function () {
    "use strict";

    const notificationId = "onboarding-followup";
    const missingMessage = "Enter follow-up notes before saving.";
    const setupMessage = "The onboarding form could not validate this request. Contact lab support.";

    function needsNotes(form) {
        const required = form.getAttribute("d365lab_followuprequired");
        const notes = form.getAttribute("d365lab_followupnotes");

        if (!required || !notes) {
            throw new Error("Onboarding form is missing a follow-up column.");
        }

        // TODO: Return true only when follow-up is Yes and trimmed notes are empty.
        throw new Error("Complete the needsNotes predicate before publishing.");
    }

    function evaluate(context, saveEvent) {
        const form = context.getFormContext();
        try {
            const missing = needsNotes(form);
            if (missing) {
                if (saveEvent) {
                    saveEvent.preventDefault();
                }
                form.ui.setFormNotification(missingMessage, "ERROR", notificationId);
                return;
            }
            form.ui.clearFormNotification(notificationId);
        } catch (error) {
            if (saveEvent) {
                saveEvent.preventDefault();
            }
            console.error("Customer Onboarding validation configuration error.", error);
            form.ui.setFormNotification(setupMessage, "ERROR", notificationId);
        }
    }

    window.CustomerOnboarding = {
        onChange(context) {
            evaluate(context);
        },
        onSave(context) {
            evaluate(context, context.getEventArgs());
        }
    };
}());
~~~

3. Find `needsNotes(form)`. Confirm it reads `d365lab_followuprequired` and `d365lab_followupnotes`.
4. Replace the TODO and its placeholder `throw` with the following line. Read it left to right. The Boolean must be true, and the note must be empty after null handling and trimming.

~~~javascript
return required.getValue() === true && !(notes.getValue() || "").trim();
~~~

5. Save `onboarding-form.js`. Check that the placeholder error is gone. Review the shared evaluator. **On Change** updates the banner, **On Save** can cancel the save, and a corrected value clears the same notification.
6. For the optional local check, use [Create and run the local test file](#create-and-run-the-local-test-file-optional). Otherwise continue to **Attach and publish the library**.

## Attach and publish the library

1. In **Power Apps**, select the assigned Dev and open **Solutions** > **Customer Onboarding Extension**.
2. In the solution, select **New** > **More** > **Web resource**. In **New web resource**, select **Choose file** and open the `onboarding-form.js` you saved in [Create the JavaScript file and write the predicate](#create-the-javascript-file-and-write-the-predicate).
3. Configure the web resource.

   - **Name** — enter `d365lab_onboarding-form.js`
   - **Display name** — `Onboarding form validation`
   - **File type** — **JavaScript (JS)**
   - **Upload file** — your edited `onboarding-form.js`

4. Save and publish the web resource.
5. In the same solution, select **Objects** > **Tables** > **Onboarding Request** > **Forms** > **Onboarding Intake**.
6. Open **Form libraries** > **Add library**. Select **Onboarding form validation** (`d365lab_onboarding-form.js`) and select **Add**.
7. In **Tree view**, expand **General** and its **General** section, then select **Follow-up required**. In the right pane, select **Events** > **On Change** > **+ Event Handler**.
8. Select the **Onboarding form validation** library. Set **Function** to `CustomerOnboarding.onChange`. Keep **Enabled** selected. Select **Pass execution context as first parameter**, leave the parameter list blank, then select **Done**.
9. Repeat the **On Change** registration on **Follow-up notes** with the same function and context setting.
10. In **Tree view**, select the top-level **Onboarding Intake** form. Open **Events** > **On Save** > **+ Event Handler** and select the same library.
11. Set **Function** to `CustomerOnboarding.onSave`. Enable it and select **Pass execution context as first parameter**. Leave optional parameters blank and select **Done**.
![Onboarding Intake Events tab with the On Save handler registered.](../../labfiles/media/form-save-handler.jpg){width=2.45in}

12. Save and publish the form. Open the published **Customer Onboarding** app in a fresh tab and verify the active form is **Onboarding Intake**.

> **You should see…** one published library and three enabled bindings. If the handler cannot be resolved, check the actual resource, exact namespace, active form and published version.

> **Starting checkpoint:** Complete **Attach and publish the library**. Reopen the published app and verify the active **Onboarding Intake** form has the library and all three enabled bindings before testing saves.

## Prove the behaviour in the app

1. In **Onboarding Requests**, open a new form and enter `Harbor D2 Form Control` linked to `Harbor Demo Account`. Set **Intake received** to **No**.
2. Set **Follow-up required** to **Yes**. Leave **Follow-up notes** blank.
3. Move focus out of the edited field. Observe the banner, then select **Save**. In a second tab, confirm no row with the exact name was created.
![The published intake shows the follow-up notes message for the invalid edit.](../../labfiles/media/validation-banner.jpg){width=5.6in}

4. Enter spaces in **Follow-up notes** and move focus away. Save again. Check whether the browser or app normalized the spaces to an empty value and whether the save was blocked.
5. Enter `Confirm the activation call.` and move focus away. Confirm the banner clears. Save and verify the row exists with the expected note.
6. Open a new form. Enter `Harbor D2 No Follow-up`, link the same Account and set **Follow-up required** to **No**, **Intake received** to **No**, with no notes.
7. Save. Verify the exact record exists and note whether the field was hidden. If the flow remains on, the receipt may move to Yes after creation.

> **You should see…** invalid saves blocked on the configured form, corrected input accepted, and No allowed with blank notes. If a save appears to succeed, query the active view before drawing a conclusion.

> Use the same saved **Harbor D2 Form Control** created during **Prove the behaviour in the app**. If the corrected save did not persist, finish that checkpoint before debugging an edit.

## Debug a failed save

1. Open the published **Onboarding Intake** record `Harbor D2 Form Control` with **Follow-up required** set to **Yes** and valid saved notes. Use the Dynamics 365 record tab.
2. Press **F12** or **Ctrl+Shift+I**. Select **Sources**. If the tabs are collapsed, open the overflow menu and select **Sources**.
3. Press **Ctrl+P**, type `d365lab_onboarding-form.js` or `onboarding-form.js`, and open the loaded file. If it is absent, reload with DevTools open and retry. Check **Network** for the file and verify the form and library registration if it still cannot be found.
4. Find the first `saveEvent.preventDefault()` inside the `if (missing)` block. Click its line number to place a breakpoint.
5. Clear the notes on the open form. Select **Save**.
6. At the breakpoint, inspect the **Scope** panel. Record `missing = true` and verify `saveEvent` is present. Press **F8** to resume.
7. Verify the form displays **Enter follow-up notes before saving**. Open the same saved row in a fresh tab or reload after discarding the edit. Confirm the original note is still present.
8. Remove the breakpoint. If developer tools are restricted, follow the instructor’s demonstration when available.

> **You should see…** the published JavaScript pause at the invalid-save branch, followed by the original note still present in a fresh read. If the source resolves but the breakpoint never hits, check the active form, published library, enabled **On Save** binding and execution-context checkbox.

## Create and run the local test file (optional)

1. Create a second plain-text file in `Day02-Harbor`. Paste the block below and save as `test-onboarding-form.cjs` in UTF-8. Check the file extension.
2. Open a terminal in `Day02-Harbor` and run `node test-onboarding-form.cjs onboarding-form.js`.

~~~javascript
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const script = process.argv[2];
if (!script) {
    throw new Error("Usage: node test-onboarding-form.cjs path/to/onboarding-form.js");
}
const sandbox = { window: {}, console: { error() {} } };
vm.runInNewContext(fs.readFileSync(script, "utf8"), sandbox);
const api = sandbox.window.CustomerOnboarding;

const cases = [
    ["Yes and null notes", true, null, true],
    ["Yes and empty notes", true, "", true],
    ["Yes and whitespace only", true, " \t ", true],
    ["Yes and corrected notes", true, " Confirm call. ", false],
    ["No and empty notes", false, "", false],
    ["Missing form attribute", true, undefined, true]
];
for (const [label, required, notes, shouldBlock] of cases) {
    let blocked = false;
    let banner = "previous error";
    const columns = {
        d365lab_followuprequired: { getValue: () => required },
        d365lab_followupnotes: notes === undefined ? null : { getValue: () => notes }
    };
    const context = {
        getFormContext: () => ({
            getAttribute: (name) => columns[name],
            ui: {
                setFormNotification: (message) => { banner = message; },
                clearFormNotification: () => { banner = ""; }
            }
        }),
        getEventArgs: () => ({ preventDefault() { blocked = true; } })
    };
    api.onChange(context);
    assert.equal(blocked, false, label + " change attempted to cancel save");
    assert.equal(Boolean(banner), shouldBlock, label + " change feedback");
    api.onSave(context);
    assert.equal(blocked, shouldBlock, label + " save");
    assert.equal(Boolean(banner), shouldBlock, label + " save feedback");
    console.log("PASS " + label);
}
~~~

> **You should see…** six passing cases. If a valid case fails, check the TODO replacement, Boolean comparison, null handling and trimming before uploading.

## Summary

You wired editing feedback and synchronous cancellation into the existing intake form and verified the result against persisted data. An asynchronous validation design has different requirements. The instructor explains returned promises and timeouts in the theory block. This lab keeps validation synchronous.

## Clean up

1. Clear breakpoints and disable any local overrides after the verification checks.
2. Keep the published library, form, flow and synthetic records for the comparison and Day 3. Leave `Harbor D2 Form Control` with the valid note.
3. Verify one persisted corrected Yes request and a No request saved without notes, then continue to the [comparison challenge — Establish a controlled baseline](05-compare-form-and-api-outcomes.md#establish-a-controlled-baseline).

[Microsoft Learn: First client script](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/walkthrough-write-your-first-client-script) · [OnSave event](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave) · [Save event arguments](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/save-event-arguments)
