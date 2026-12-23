# Dynamics 365 CRM Technical Development

Harbor’s activation date has moved. The support team needs to capture the request, see who needs follow-up and preserve the next action when records are updated through the app or by an integration. Across the course, you’ll build one onboarding extension using Dataverse, a model-driven app and Power Automate. Later sessions extend the same solution with server-side validation, access checks and deployment to QA.

## Before you begin

Read the [Harbor case study](labfiles/starter/D365_CRMTECH_Harbor_Case_Study_v1.0.pdf) and complete the [starting-state checks](labfiles/starter/01-start-here.md). Use your assigned **QA** environment for managed sample inspection and your assigned **Dev** sandbox for the learner build. If you are joining at Lab 3, start with the [Dev baseline check](labfiles/starter/02-start-here.md#confirm-the-data-and-access).

## Lab navigation

| Lab | What you will verify | Time |
|---|---|---:|
| [1 · Inspect the sample and prepare Dev](Instructions/Labs/01-inspect-and-prepare-dev.md) | Trace a sample request through the app and prepare the Dev solution. | 50 min |
| [2 · Build the onboarding intake](Instructions/Labs/02-build-the-onboarding-intake.md) | Check that the right request enters the follow-up queue and that the notes field appears when needed. | 55 min |
| [3 · Record intake receipt](Instructions/Labs/03-record-intake-receipt.md) | Match a receipt flow run to the saved request and compare a create with an edit. | 25 min |
| [4 · Validate the onboarding form](Instructions/Labs/04-validate-onboarding-form.md) | Test form saves and step through a rejected save with a breakpoint. | 60 min |
| [5 · Compare form and API outcomes](Instructions/Labs/05-compare-form-and-api-outcomes.md) | Try the same change through the form and API, then verify that the original note is restored. | 35 min |

Complete the labs in order in the same assigned Dev sandbox. Each guide links to the earlier work and resources it requires.

## Course resources

- [Schema reference](labfiles/starter/schema.csv)
- [Account seed](labfiles/data/accounts.csv), [onboarding request inputs](labfiles/data/onboarding-requests.csv), and [form test cases](labfiles/data/day02-test-cases.csv)
- [Managed QA sample](labfiles/starter/CustomerOnboardingExtension_1_0_0_2_managed.zip) and [unmanaged Dev starter](labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip)
