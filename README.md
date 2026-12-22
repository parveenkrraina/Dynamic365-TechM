# Dynamics 365 CRM Technical Training - TechM

This repository contains a hands-on Microsoft Dataverse and model-driven Power Apps training for Dynamics 365 CRM technical learners.

The exercises use a synthetic customer-onboarding scenario: a support coordinator must review escalation requests, link them to an Account, and show follow-up guidance only when follow-up is required.

## Training scenario

Learners work in an isolated assigned Dev environment and build the **Customer Onboarding Extension** solution across the available exercises.

The resulting solution includes:

- an unmanaged **Customer Onboarding Extension** solution;
- an **Onboarding Request** Dataverse table;
- an Account lookup and user/team-owned records;
- an **Onboarding Intake** model-driven form;
- active and follow-up views;
- a form-scoped business rule;
- a **Customer Onboarding** model-driven app; and
- recorded Day 1 evidence and validation findings.

## Repository layout

```text
01-CRM-Technical/
  Instructions/
    Labs/
      01-inspect-and-prepare-dev.md
      02-build-the-onboarding-intake.md
      Media/
  labfiles/
    data/
      accounts.csv
      onboarding-requests.csv
    starter/
      CustomerOnboardingExtension_1_0_0_1.zip
      01-start-here.md
      day1-evidence.csv
      schema.csv
```

| Path | Purpose |
| --- | --- |
| [01-inspect-and-prepare-dev.md](01-CRM-Technical/Instructions/Labs/01-inspect-and-prepare-dev.md) | Inspect the sample app and solution, compare access, examine solution layers and dependencies, and create the learner solution. |
| [02-build-the-onboarding-intake.md](01-CRM-Technical/Instructions/Labs/02-build-the-onboarding-intake.md) | Build the Onboarding Request table, Account relationship, form, views, app, business rule, and test records. |
| [schema.csv](01-CRM-Technical/labfiles/starter/schema.csv) | Expected table, primary column, lookup, and column metadata. |
| [accounts.csv](01-CRM-Technical/labfiles/data/accounts.csv) | Synthetic Account seed containing `Harbor Demo Account`. |
| [onboarding-requests.csv](01-CRM-Technical/labfiles/data/onboarding-requests.csv) | Guided names and values for the two manual practice requests. |
| [day1-evidence.csv](01-CRM-Technical/labfiles/starter/day1-evidence.csv) | Evidence log for solution, access, table, view, rule, and validation observations. |
| [01-start-here.md](01-CRM-Technical/labfiles/starter/01-start-here.md) | Starting-state checks and resume guidance. |
| [CustomerOnboardingExtension_1_0_0_1.zip](01-CRM-Technical/labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip) | Supplied unmanaged starter solution for the instructor-led or supplied-starter path. |

## Privileges and environment

Before starting, confirm that you have:

- a current supported browser;
- a licensed Power Apps or Dynamics 365 training allocation;
- maker access to your assigned Dataverse Dev environment;
- the `d365lab` training publisher, or an allocated publisher with the `d365lab` customization prefix;
- the supplied sample solution and app; and
- access to the provisioned `Harbor Demo Account`.

Complete Lab 1 before Lab 2. Use the same assigned environment and account throughout the exercises.

## Labs

### Lab 1 - Inspect the CRM sample and prepare the Dev solution

Estimated duration: **50 minutes**

In this lab, learners:

1. verify the assigned Dev environment;
2. trace a row through the app, table, form, and view;
3. compare permitted and restricted access observations;
4. inspect solution layers and component dependencies;
5. create the unmanaged `Customer Onboarding Extension` solution; and
6. record their findings in `day1-evidence.csv`.

Start here:

- [01-inspect-and-prepare-dev.md](01-CRM-Technical/Instructions/Labs/01-inspect-and-prepare-dev.md)

### Lab 2 - Build the onboarding intake and follow-up form rule

Estimated duration: **55 minutes**

In this lab, learners:

1. create the Onboarding Request table and primary column;
2. add the required Account lookup;
3. create follow-up and receipt columns;
4. publish the Onboarding Intake form and views;
5. create and configure the Customer Onboarding model-driven app;
6. activate a form-scoped business rule that shows or hides Follow-up notes;
7. create and diagnose the two practice requests; and
8. test and reverse a follow-up queue transition.

Start here:

- [02-build-the-onboarding-intake.md](01-CRM-Technical/Instructions/Labs/02-build-the-onboarding-intake.md)

## Expected data model

The target Onboarding Request table is:

| Component | Logical name | Data type | Setting |
| --- | --- | --- | --- |
| Onboarding Request table | `d365lab_onboardingrequest` | Standard Dataverse table | User or team ownership |
| Request name | `d365lab_name` | Single line of text | Required |
| Account | `d365lab_account` | Lookup to Account | Business required |
| Follow-up required | `d365lab_followuprequired` | Yes/No | Default No |
| Follow-up notes | `d365lab_followupnotes` | Single line of text, 250 characters | Optional |
| Intake received | `d365lab_intakereceived` | Yes/No | Default No |

The supplied practice requests are:

| Request name | Account | Follow-up required | Follow-up notes |
| --- | --- | --- | --- |
| `Harbor Demo Onboarding` | `Harbor Demo Account` | Yes | `Confirm revised activation date.` |
| `Harbor Demo Onboarding - Account check` | `Harbor Demo Account` | No | Blank |

## Supplied starter path

Lab 2 includes a supplied-starter path when the required components and synthetic data are already published in the assigned environment.

Import [CustomerOnboardingExtension_1_0_0_1.zip](01-CRM-Technical/labfiles/starter/CustomerOnboardingExtension_1_0_0_1.zip) into the assigned Dev environment only when the instructor directs you to use the starter. The package is the `Customer Onboarding Extension` unmanaged solution, version `1.0.0.1`, with the `d365lab` publisher.

The supplied starter provides:

- the `[D365LAB SEED 01] Harbor Follow-up` row;
- the `[D365LAB SEED 02] Harbor Standard` row;
- a `Load Sample Data` action;
- a `Reset Lab Data` action; and
- a sample follow-up view for confirming filtering behavior.

Use the starter path only when directed by the instructor. Preserve the marked seed names and evidence until the approved reset process.

## Evidence and validation

Do not submit environment IDs, credentials, or live customer data. Record observations in `day1-evidence.csv` and keep evidence references local or in the approved training submission location.

The lab calls out separate checks for:

- solution ownership and publisher;
- app, form, view, and row access;
- solution layers and dependencies;
- lookup resolution;
- follow-up filtering;
- business-rule visibility;
- saved queue transitions;
- blank-note validation gaps; and
- starter reset behavior.

## Cleanup

At the end of the labs:

- close unsaved records;
- restore the original practice notes;
- keep the learner solution and app for later work;
- retain the supplied Account and sample solution; and
- leave environment reset to the lab administrator unless the supplied-starter instructions explicitly assign it.