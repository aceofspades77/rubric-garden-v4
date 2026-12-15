# Offline regression cases

These are unrun manual checks for a future authorized browser session. Use synthetic data in a disposable offline profile. Keep requests inside the preview and paste synthetic answers directly. Do not send them.

## Reproduce the four runtime findings

Create an Iteration Lab task with this rubric.

```csv
Criterion,Points,Type
The table lists Maple.,2,Explicit
The table lists Cedar.,3,Explicit
The table lists Alder.,5,Explicit
```

1. Paste the following report. Cancel the preview once. The rubric should still have no grades. Reopen the preview and choose **Replace all results**. Rows 1, 2 and 3 should earn 0, 3 and 5 points respectively. The score should be 0.80.

   ```text
   #3 5 5 Yes
   #1 2 0 No
   #2 3 3 Yes
   ```

2. Paste `#1 2 2 Yes` and choose **Update selected rows**. All three rows have grades. Their sources should show that only row 1 changed. The result should be provisional because it mixes reports. Repeat the single-row paste and choose **Replace all results**. Only row 1 should have a result. The other two should show no result. Neither path should yield a final 1.00.
3. Replace with the following report. The preview should skip row 3 and match rows 1 and 2. Check the badge, score view, task list and next round. They should show a provisional result for 2 of 3 rows. Enter a separate report score. It should not make the calculated result final. Close a copy of the task’s round and check the history too.

   ```text
   #3 5 0 Maybe
   #1 2 2 Yes
   #2 3 0 No
   ```

4. Replace with all three rows passing. Add a synthetic output text file containing “Maple, Cedar, Alder”. In **Assess the outputs**, paste the first answer below and then the second when prompted.

   ```json
   [{"r":1,"verdict":"cannot_tell"},{"r":2,"verdict":"partial"},{"r":3,"verdict":"met"}]
   ```

   ```json
   {"pointers":[],"rows":[]}
   ```

   Expect **Cannot tell**, **Partially**, **Yes**, and one disagreement on row 2. All platform grades should still be Yes. Repeat with the following answer. Expect **No**, **Needs review**, **Needs review**, and one disagreement on row 1. Omit the third entry entirely and verify that the old positive verdict does not return.

   ```json
   [{"r":1,"verdict":"not_met"},{"r":2},{"r":3,"verdict":"not sure"}]
   ```

5. Give project A a unique sample `A_SAMPLE_ONLY` and enable it in House rules. Check A’s draft preview. Create B with a different prompt. B should keep the rules, have a blank sample and omit A’s marker. Repeat through expert intake. Import a rubric from A into the library, switch to B, and fill missing types. The prompt chooser should start empty and identify the rubric source. The preview should contain only the explicitly selected prompt.

## Additional static risks to exercise

- Import the JSON below. Both duplicates and the mismatched criterion should be skipped. Only row 3 is eligible. Cancel and check that no grade changed. Repeat as a CSV with Row, Criterion, Hit and Got columns.

  ```json
  [{"n":1,"hit":"yes"},{"n":1,"hit":"no"},{"n":2,"text":"Other","hit":"yes"},{"n":3,"text":"The table lists Alder.","hit":"yes","got":5}]
  ```

- Enter a valid Draft answer line followed by a line of plain text. Expect one accepted and one rejected with the paste retained. Remove the bad line and check that exactly one card is created.
- Add that card, edit its wording in My rubric and change only points in Draft. Wording must survive. Enter zero and check the warning. Back up, restore as a new project, undo the linked card, and add it once. Expect one row and an updated backup reminder after edits and deletion.
- Use two identical prompt sentences on separate lines followed by a line containing only “水”. All three should be selectable. Adding one row should mark only its own occurrence covered.
- Delay an import into A and switch to B. Check prompt, previews, captions, summaries and saved state in both projects. Repeat with A deleted. Import two differently named ZIPs containing the same path. Replace a document with an unreadable copy and an image with a new image. Check for obsolete text and captions.
- In an isolated profile, simulate a storage write failure and a stale second tab. The earlier full save must survive. Look for a warning and download option. Hiding the stale tab must not overwrite newer changes.
- Check a 151-page PDF, a workbook with a hidden marker sheet, a JSON array with a field first present at object 2,001, a table exceeding the duplicate limit and SQLite defaults and views containing unique literal markers. Review both file cards and request excerpts. Excluded sheets and SQL literals must stay out.
- Check a NetCDF-4 array with equally sized axes and time in the second position. Use distinct values at time indices 0 and 1. Only index 0 should contribute to a first-step range. Without dimension metadata, expect an explicitly labeled whole-array range or no values. Classic CDF-1 and CDF-2 should show metadata only.
