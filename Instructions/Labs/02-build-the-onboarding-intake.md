---
lab:
    title: 'Build the onboarding intake and follow-up form rule'
    description: 'Connect two onboarding requests to one account and verify form guidance.'
    level: 200
    duration: 55
    islab: true
    status: 'in-development'
    targetDate: '2026-12-23'
    primarytopics:
        - 'Microsoft Dataverse'
        - 'Power Apps model-driven apps'
previous_lab: /Instructions/Labs/01-inspect-and-prepare-dev.md
next_lab: /Instructions/Labs/03-record-intake-receipt.md
---

# Build the onboarding intake and follow-up form rule

**Day 1 · 55 minutes**

The Harbor coordinator needs to link the escalated request to the right account and give the next coordinator a place to find pending follow-up. Build or verify that intake in the Dev solution you prepared in Lab 1.

In this exercise, you will use one Account and two requests to prove that the follow-up view shows the right rows and that the form shows notes when follow-up is required. You will also test whether the visible notes field can still be left blank. That result gives Lab 4 a concrete problem to solve.

## Before you start

1. Complete [Lab 1 — Create and verify the unmanaged solution](01-inspect-and-prepare-dev.md#create-and-verify-the-unmanaged-solution) and check its [handoff](01-inspect-and-prepare-dev.md#hand-off-to-lab-2). Verify your Dev solution and publisher in Power Apps.
2. Switch from Lab 1 QA inspection to your assigned **Dev** sandbox. Use the unmanaged learner solution and assigned maker account.

   - The admin has provided a licensed browser-based lab environment, the publisher and the sample Account.

3. Open the [schema](../../labfiles/starter/schema.csv) and [two request inputs](../../labfiles/data/onboarding-requests.csv).

4. On the **build path**, verify that the learner solution has no Onboarding Request table or that a resumed build matches the schema. On the **supplied-starter path**, follow **Verify the supplied starter** to import it if needed, then confirm the table and app are present.

   - The starting request count for the two exact test names is zero.
5. Ask the instructor before removing old rows.

**Account prerequisite.** Confirm the synthetic Account in Dev using [Day 1 starting state](../../labfiles/starter/01-start-here.md). If it is missing or has duplicate names, get the designated Account from the lab administrator before creating the requests.

**Suggested pacing**

**Build path (55 minutes).** Allow 15 minutes for table and lookup, 15 for form, views and app, 10 for the business rule, 10 for the two records and blank-notes test, and 5 for the saved queue transition. If publishing runs long, the instructor can pair learners or demonstrate recovery.

## Choose your Lab 2 path

- **Build path:** Start with **Build the onboarding intake**. Continue through **Verify the intake**, then go to **Review your results**.
- **Supplied-starter path:** Start at **Verify the supplied starter** only if your instructor has provided the published starter. Follow that section’s links to the shared practice tasks.

## Build the onboarding intake

Create the request table and publish the app components.

### Create the request table and Account lookup

Connect each onboarding request to the Account it belongs to.

Each request needs one accountable customer record and its own follow-up decision.

1. In [Power Apps](https://make.powerapps.com/){:target="_blank"} at `https://make.powerapps.com/`, select assigned Dev and open **Solutions** > **Customer Onboarding Extension**.

2. From inside the solution, select **New** > **Table** > **Set advanced properties**. If the command is absent, confirm you are inside the solution with maker privileges. Stop before creating a table through a different designer and ask the instructor to check the allocation.
3. Enter the [table settings](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).

   - **Display name** — `Onboarding Request`
   - **Plural display name** — `Onboarding Requests`

4. Expand **Advanced options** and verify these settings.

   - **Schema name** — `d365lab_onboardingrequest`
   - **Type** — **Standard**
   - **Record ownership** — **User or team**

5. On **Primary column**, set **Display name** to `Request name`. Expand its **Advanced options** and enter **Schema name** `d365lab_name`. Verify the intended logical name is `d365lab_name`.
6. If the primary column name cannot be verified in the dialog, ask the instructor to confirm it before saving.
7. Save the table and open **Columns**.
8. Verify that the primary column logical name is `d365lab_name`.

> **If the name differs:** Pause before adding other components.

1. Open **Columns** > **New column**.
2. Enter these values.

   - **Display name** — `Account`
   - **Data type** — **Lookup**
   - **Related table** — **Account**
   - **Required** — **Business required**

3. Verify the lookup logical name is `d365lab_account`, then save.
4. Open **Relationships** and verify the lookup created a [many-to-one relationship](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal).
5. Use this relationship for the exercise.

> **Note:** The app normally requires this value. A programmatic write has its own service-side validation boundary. See [column requirement levels](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#saving-rows-programmatically-for-required-columns).

1. Under **Columns**, create the following columns.
2. Check each logical name in **Advanced settings** before saving.

   | Display name | Type | Setting | Logical name |
   |---|---|---|---|
   | Follow-up required | Yes/no | Default **No** | `followuprequired` |
   | Follow-up notes | Single line of text | Optional, maximum 250 characters | `followupnotes` |
   | Intake received | Yes/no | Default **No** | `intakereceived` |

> **You should see…** `d365lab_onboardingrequest`, the five named columns and one Account N:1 lookup.
>
> **If a logical name differs or an organization-owned table was created:** Pause.
>
> Have the instructor assess recovery before later code depends on it.

### Publish the form, views and app

Give the coordinator a place to open the request and a queue for requests that need follow-up.

Give the coordinator a form for a single request and a filtered queue for the follow-up list.

1. In the assigned Dev solution, select **Objects** > **Tables** > **Onboarding Request** > **Forms**.
2. Select **New form** > **Main form**. Enter `Onboarding Intake` in **Form name** and select **Create**.
3. In the [form designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-forms), open **Table columns**.
4. Add **Request name**, **Account**, **Follow-up required**, **Follow-up notes** and **Intake received** to the **General** section. Keep a single control for each column if it is already present.
5. Select **Save and publish** and return to the table.

6. In the table, open **Views** > **New view**.
7. In **View name**, enter `Requests Requiring Follow-up` and select **Create**.
8. Add **Request name**, **Account**, **Follow-up required** and **Intake received**.
9. Select **Edit filters** > **Add** > **Add row**, set **Follow-up required** **Equals** **Yes**, and select **OK**.
10. Save and publish the [filtered view](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-view-filters).

11. In **Solutions**, open your unmanaged **Customer Onboarding Extension** solution from Lab 1. Within that solution, select **New** > **App** > **Model-driven app**.
12. Enter `Customer Onboarding` and select **Create**. This creates the app inside the solution. After publishing, verify that the app appears under the solution’s **Apps** list.
13. In the designer select **Add page** > **Dataverse table**, select **Onboarding Request**, keep **Show in navigation**, then select **Add**.
14. In the **Pages** pane, select the form entry for **Onboarding Request**.
15. In the right pane, confirm **Onboarding Intake** appears under **In this app**. If it is under **Not in this app**, open **…** beside **Onboarding Intake** > **Add**. If another main form is already included, use **…** > **Remove** for that app entry only, so this exercise opens **Onboarding Intake**.
16. Select the Onboarding Requests list page and its **Views** tab.
17. Include both **Requests Requiring Follow-up** and the generated active requests view.
18. Check that the broader view can include both active Harbor rows and has no follow-up filter.
19. Record its exact name.
20. Follow [manage app forms and views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-add-remove-forms-views-dashboards).
21. Select **Save** and **Publish**, then open the [published app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/build-first-model-driven-app) from **Apps** or use **Play** when offered.

> **You should see…** the request page in the published app, the Onboarding Intake form when opening a row and the follow-up view in the selector.
>
> **If the form or view is missing:** Verify it is published and included in the app page’s form or view selection, then publish the app again.

### Apply the follow-up rule

Show the notes field when the coordinator selects **Yes**.

Show the notes prompt when the coordinator marks the request for follow-up.

1. In the solution open **Onboarding Request**, then **New** > **Customizations** > **Business rule**.
2. Use the [form business rule designer guide](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

3. Enter the rule name `Show Follow-up Notes`.
4. On the designer command bar select **Scope** > **Onboarding Intake**, the form created in [Publish the form, views and app](#publish-the-form-views-and-app).
5. Select the existing **Condition** and enter these values.

   - **Field** — **Follow-up required**
   - **Operator** — **Equals**
   - **Type** — **Value**
   - **Value** — **Yes**

6. Select **Apply**.

7. Drag **Set Visibility** to the true branch (check mark).
8. Select **Follow-up notes** and set visibility to **Yes**.
9. Select **Apply**.
10. Drag a second **Set Visibility** action from **Components** to the plus sign beside the **X** branch. Set **Field** to **Follow-up notes** and **Visible** to **No**. Select **Apply**.

11. Select **Validate**, then **Save**.
12. Close the designer. In **Objects** > **Tables** > **Onboarding Request** > **Business rules**, select **Show Follow-up Notes** and select **Activate**.
13. Confirm the prompt.
14. Reopen the published app and try both values on a new unsaved record.

<img src="../../labfiles/media/rule-condition.png" alt="Microsoft Learn reference showing the condition position in the rule designer." style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

*Microsoft Learn reference UI. Your rule names, fields and values come from this exercise.*

> **You should see…** the notes field appears when the value is Yes and hides when it is No.
>
> **If neither branch fires:** Check activation, scope, both columns on the form and the form the app is using.
>
> Ask the lab administrator to confirm the runtime identity has at least user-scope Read on the Process table.
>
> Close and reopen the record after publishing.

> **Before entering data:** Verify the table and lookup from **Create the request table and Account lookup**, the published form and both views from **Publish the form, views and app**, and the active rule from **Apply the follow-up rule**. If you imported the starter, verify those same components using **Verify the supplied starter** and skip the creation tasks.

## Verify the intake

Use the two practice requests to check the rule and diagnose a missing queue entry.

### Create and verify both practice requests

Use one **Yes** request and one **No** request so you can see which row the follow-up view includes.

Check the two inputs before handing your Dev work to Day 2.

1. In the app, open **Onboarding Requests** and select **New**.
2. Enter the values from the first CSV row.

   - **Request name** — `Harbor Demo Onboarding`
   - **Account** — `Harbor Demo Account`
   - **Follow-up required** — **Yes**
   - **Follow-up notes** — `Confirm revised activation date.`
   - **Intake received** — **No**

3. Select **Save & Close**.

4. Select **New** and enter the values for the second request.

   - **Request name** — `Harbor Demo Onboarding - Account check`
   - **Account** — `Harbor Demo Account`
   - **Follow-up required** — **No**
   - **Follow-up notes** — leave blank
   - **Intake received** — **No**

5. Select **Save & Close**.
6. Reopen each request and verify its Account and notes visibility.

7. Switch to **Requests Requiring Follow-up**.
8. Confirm the first named record appears and the second is absent.
9. Confirm that both requests appear in the active view and only the follow-up request appears in the follow-up view.

   - If an Account lookup is empty, confirm the seed exists and your runtime identity can read and associate it.

10. In isolated Dev, temporarily clear the notes on the original Yes request and save as the Day 1 gap check.

    - The visibility rule permits the save.

    - If the save is already blocked, record the error and ask the instructor which rule or baseline is active.
11. Restore `Confirm revised activation date.` and save.
12. Check both receipts remain **No**. Follow [Capture an onboarding request row ID](#capture-an-onboarding-request-row-id) for each saved request.

> **You should see…** two linked requests, exactly one of those two in the review view, a restored note on the Yes row, and both receipts **No**.
>
> **If a duplicate exists:** Flag it for the instructor and use the row identifiers you captured to distinguish the two saved rows.

### Capture an onboarding request row ID

Use this check to distinguish two requests and to match the saved receipt row to its flow run in Lab 3.

1. In the published **Customer Onboarding** app in assigned **Dev**, open **Onboarding Requests** and select the saved request named in the current task. Check **Request name** and **Account** on the form.
2. Press **Ctrl+L**. Find `pagetype=entityrecord` and the separate `id=` query parameter. Copy only the value after `id=` up to the next `&` or the end of the URL. The `appid` parameter identifies the app.
3. Remove the outer braces if present, including `%7B` and `%7D`. Keep all hyphens. The GUID has five groups of 8-4-4-4-12 characters.
4. If the URL shows only the list or a dialog, reopen the saved row in the main app page. If the row ID remains unclear, ask the instructor to confirm it before proceeding.

> **You should see…** one GUID for the saved row. Capture each row separately, even when the requests share an Account.

[Microsoft Learn — Record URL parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url)

### Diagnose the missing queue entry

A coordinator says the Account check request is missing. Use the same two rows to distinguish a filter result, a visibility rule and access. Allow 5 minutes within the lab for this check.

1. In the published **Customer Onboarding** app, open **Requests Requiring Follow-up**.
2. Search for `Harbor Demo Onboarding - Account check`.

   - It should be absent with **Follow-up required** set to No.

3. Switch to the broader active requests view you verified while publishing and search for the same record under the same maker or approved runtime identity.
4. Open the row and verify the **Account**.

   - If it is also absent here, check identity, environment, exact name and view criteria with the instructor before drawing a conclusion about access.

5. Keep the Account check request open.
6. Change **Follow-up required** to **Yes** without saving.
7. Confirm the notes field appears.
8. Change it back to **No**, confirm the field hides and close the form without saving unnecessary edits.

9. Confirm that the view filter explains why the Account check request is absent from the follow-up queue.
10. Describe how you would test a separate access issue by opening the same view and row under the approved comparison identity, as in Lab 1.

> **You should see…** the No request in the broader view and outside the follow-up view.
>
> The rule changes field visibility on the form.
>
> **If either observation differs from the prediction:** Record the exact app, view, form and identity before correcting the configuration.

### Save and reverse a queue transition

Use the learner-created `Harbor Demo Onboarding - Account check` request. Apply a real workflow change, then restore the original state so the next learner or session starts from the expected baseline.

1. In **Active Onboarding Requests**, open the Account check request.
2. Confirm **Follow-up required** is **No**, and record whether the notes field is shown.

3. Set **Follow-up required** to **Yes**.
4. Confirm the notes field appears.
5. Enter `Temporary follow-up for queue verification.` in **Follow-up notes**, select **Save & Close**, and refresh **Requests Requiring Follow-up**.
6. Verify that both practice requests now appear.

7. Reopen the Account check request.
8. While notes are visible, clear the temporary note.
9. Set **Follow-up required** back to **No**, then select **Save & Close**.
10. Refresh the follow-up view and confirm the Account check request is absent.
11. Switch to the active view and verify that the row still exists and remains linked to the same account.

12. Confirm the request was visible only during the follow-up state.

    - If the result differs, record the saved value and active view name before changing any configuration.

> **You should see…** the same request move into the queue and back out while the account link remains intact.
>
> The initial Yes request should still appear in the queue.

## Verify the supplied starter

Use this path after Lab 1 when the instructor has assigned the supplied starter. If it has been pre-imported, verify the app and table in your assigned Dev solution and proceed to the walkthrough. If the instructor directs you to import it, use **Solutions** > **Import solution** in assigned Dev and select the unmanaged `CustomerOnboardingExtension_1_0_0_1.zip` from the extracted participant bundle. Wait for **Success** in solution history, then open **Customer Onboarding Extension**. Confirm the app and request table are present. If **Play** is unavailable or changes are still in draft after the unmanaged import, have the instructor verify publication, publish the solution in the assigned Dev allocation, then retry. Use the build path if the instructor asks you to create these components yourself.

> **Pacing for the supplied starter.** Use this as an alternative to building the components. Spend up to 10 minutes inspecting the app, form, rule and two views, 15 on the load and reset checks, 15 on the manual record and queue exercises, and 15 on comparing the observed results and diagnosing a failed check. Use [Create and verify both practice requests](#create-and-verify-both-practice-requests) and [Save and reverse a queue transition](#save-and-reverse-a-queue-transition) for the manual work.

### Load, review and reset synthetic data

Use this walkthrough after confirming the supplied starter is present in your assigned Dev sandbox.

1. Open **Customer Onboarding** > **Onboarding Requests**.
2. Select **Active Onboarding Requests**.
3. On the command bar, select **Load Sample Data**.
4. Select **Refresh** if the rows do not appear immediately.

5. Verify that each marked request appears exactly once.

   - `[D365LAB SEED 01] Harbor Follow-up`
   - `[D365LAB SEED 02] Harbor Standard`

6. Select **Load Sample Data** again.
7. Confirm that each marked request still appears once.

   <img src="../../labfiles/media/dev-loaded-grid.jpg" alt="Dev after loading the two marked synthetic requests." style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">

8. Switch to **Requests Requiring Follow-up**.
9. Confirm that only the first marked row appears.

   <img src="../../labfiles/media/dev-follow-up-view.jpg" alt="Dev follow-up queue with only the Yes request." style="display: block; max-width: 100%; height: auto; margin: 1rem auto;">
10. Open that row and check the form.

    - **Account** — `Harbor Demo Account`
    - **Follow-up required** — **Yes**
    - **Follow-up notes** — visible

11. Return to **Active Onboarding Requests** and open the Standard row.
12. Verify that **Follow-up required** is **No** and the notes field is hidden.

13. Return to the grid.
14. Select **Reset Lab Data**, then **Cancel**.
15. Verify that both marked rows are still present.
16. Select **Reset Lab Data** again and choose **Delete lab requests**.
17. Select **Refresh** on the grid.
18. Verify that both marked requests are gone and `Harbor Demo Account` remains.

19. Use the seeded rows for this walkthrough.
20. Use the original exercise records for edits such as testing a blank note.
21. Keep the exact seed names and note values intact until reset.
22. Changed markers and manually created rows are outside this reset. After this walkthrough, return to **Create and verify both practice requests**, **Diagnose the missing queue entry**, and **Save and reverse a queue transition**, in that order. Skip the table, form, view and app creation steps on this route.

> **You should see…** two requests in the active view, one in the follow-up view and zero marked requests after confirming reset and refreshing.
>
> **If the counts differ:** Keep the test rows as they are and ask the instructor to check the seed values and permissions.

## Optional: Check what reset leaves behind

Do this check when time permits in the supplied-starter path. Use only your isolated environment.

1. Run **Load Sample Data**.
2. In **Active Onboarding Requests**, select **New** and create `Harbor Manual Control` linked to `Harbor Demo Account`.
3. Set **Follow-up required** and **Intake received** to **No**.
4. Use **Save & Close**.

5. Run **Reset Lab Data**, choose **Delete lab requests**, then refresh **Active Onboarding Requests**.
6. Check that both marked seed requests are gone while `Harbor Manual Control` remains.

7. Confirm that the two seed rows were removed and the manual control remains.
8. Keep the manually created control for instructor review and follow the approved lab cleanup process.

   - Do not repurpose a marked seed request as your control.

> **You should see…** two removed seed rows and one retained manual control.
>
> **If any observation differs:** Do not repeat reset.
>
> Capture the row names and tell the instructor.

## Review your results

You built the request model and the coordinator’s app, tested both visibility branches and identified the remaining receipt and save-validation gaps. Day 2 adds the receipt flow and JavaScript on the same form.

## Hand off to Day 2

Keep the unmanaged solution in assigned Dev with the published app, **Onboarding Intake** form, active **Show Follow-up Notes** rule, and both views. Check the logical names of **Intake received**, **Follow-up required** and **Follow-up notes** against the [schema](../../labfiles/starter/schema.csv). Keep the two manually created Harbor requests, restore the original note, and leave both receipt flags **No**.

Start the next session with [Confirm the data and access](../../labfiles/starter/02-start-here.md#confirm-the-data-and-access), then [Lab 3 — Record intake receipt in Dataverse](03-record-intake-receipt.md). Day 2 uses a fresh request to test the receipt flow.

## Clean up

1. Close unsaved test records without creating extra rows.
2. Ensure the original notes have been restored.

3. Keep the solution, published rule, app and two manually created Harbor practice requests for Day 2. Leave both receipt flags **No** and the original Yes note restored. If you ran the starter reset, leave its marked seed rows removed.
4. Verify the Account and practice records in your assigned **Dev** sandbox.
5. The lab administrator runs any environment reset after you finish the checks.
