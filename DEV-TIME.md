# Step 9: Dev time

How long it took to build Mortgage Step 9 (Other loans and credits) with Chibi, from the first request to the last merged pull request. Times are local (CET) on 2026-12-14.

## Summary

| Metric        |       Time |
| :------------ | ---------: |
| **Real time** | 2 h 16 min |
| **Work time** |     59 min |

- **Real time:** from the first request (10:53) to the last merge, PR #773 (13:09).
- **Work time:** the time spent actively working. Pauses longer than 5 minutes are left out, such as reviewing and merging pull requests.

## Work time per part

| Part                                                            | Pull requests          |  Work time |
| :-------------------------------------------------------------- | :--------------------- | ---------: |
| Step 9, InfoMessage component and loan sub-form                 | #767, #768, #769, #771 |     56 min |
| Loan validation rules (messages and limits from the old system) | #773                   |      3 min |
| **Total**                                                       |                        | **59 min** |

## Not counted

| What                                               | Why                                                                                                                                                    |
| :------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lost-click bug (investigation and report, PR #774) | A global bug in the shared inputs. Once fixed, it is fixed for every form, not only Step 9. See [PR #774](https://github.com/elalienx/chibi/pull/774). |
| Intro step text change                             | Unrelated to Step 9.                                                                                                                                   |
| Writing this report                                | Not development work.                                                                                                                                  |

## What shipped

| PR   | Title                                                                      | Merged |
| :--- | :------------------------------------------------------------------------- | -----: |
| #767 | feat: Add lightbulb icon and fix Step 9 desktop Figma link                 |  11:06 |
| #768 | feat: Add InfoMessage component                                            |  11:06 |
| #769 | feat: Implement Mortgage Step 9: Other loans and credits                   |  11:06 |
| #771 | feat: Implement Mortgage step 9 loan form                                  |  12:44 |
| #773 | feat: Use the old system's loan messages and limits in the Step 9 sub-form |  13:09 |

Step 9 has 218 lines of code with Chibi, against 711 in the current implementation (69% less). See the [comparison table](../../../../../public/docs/comparison-table.html).
