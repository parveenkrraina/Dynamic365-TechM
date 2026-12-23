# Dynamics 365 CRM Technical Development

Work through a fictional customer onboarding escalation as Harbor’s activation date moves. Build an extension with Dataverse, a model-driven app and Power Automate, then validate it across form and API boundaries.

**Course navigation:** [Start Lab 1](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/01-inspect-and-prepare-dev.html) · [Day 1 setup](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/01-start-here.html) · [Day 2 baseline](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/02-start-here.html) · [Schema](labfiles/starter/schema.csv)

## Before you begin

| Resource | Purpose |
|---|---|
| [Harbor case study](labfiles/starter/D365_CRMTECH_Harbor_Case_Study_v1.0.docx) | Review the scenario and exercise goals |
| [Day 1 starting state](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/01-start-here.html) | Confirm environment, publisher and access |
| [Day 2 Dev baseline](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/02-start-here.html) | Verify or restore the continuing Dev build |
| [Schema reference](labfiles/starter/schema.csv) | Check logical names and agreed metadata |

Use your assigned **QA** environment for managed sample inspection and your assigned **Dev** sandbox for development. If you’re joining at Lab 3, complete the [Dev baseline check](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/02-start-here.html#confirm-the-data-and-access) first.

## Lab navigation

| Lab | Topic | Duration |
|---|---|---:|
| [Lab 1 — Inspect the sample and prepare Dev](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/01-inspect-and-prepare-dev.html) | Inspect the managed sample and create the unmanaged solution | 50 min |
| [Lab 2 — Build the onboarding intake](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/02-build-the-onboarding-intake.html) | Create the table, lookup, form, views and business rule | 55 min |
| [Lab 3 — Record intake receipt](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/03-record-intake-receipt.html) | Build and verify the solution-aware Dataverse flow | 25 min |
| [Lab 4 — Validate the onboarding form](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/04-validate-onboarding-form.html) | Register and test synchronous JavaScript validation | 60 min |
| [Lab 5 — Compare form and API outcomes](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/Instructions/Labs/05-compare-form-and-api-outcomes.html) | Compare form and API behavior and restore the baseline | 35 min |

Work through the labs in order and keep the solution in the same assigned Dev sandbox. Use only the synthetic Harbor records supplied with the lab.

## Training data

- [Account seed](labfiles/data/accounts.csv)
- [Guided onboarding requests](labfiles/data/onboarding-requests.csv)
- [Day 2 test cases](labfiles/data/day02-test-cases.csv)

## Starter assets

- [Day 1 starter setup](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/01-start-here.html)
- [Day 2 starter setup](https://parveenkrraina.github.io/Dynamic-365-CRM-Technical-Training-TechM/labfiles/starter/02-start-here.html)
- [Unmanaged starter solution](labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip)
- [Managed starter solution](labfiles/starter/CustomerOnboardingExtension_1_0_0_2_managed.zip)
