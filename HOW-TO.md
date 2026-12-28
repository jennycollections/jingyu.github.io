# How to maintain Jenny Collections

Updated: 28 December 2026 — routine content maintenance guide.

The site uses plain HTML, CSS and JavaScript. No framework or package installation is needed for routine edits.

## 1. Find the right file

| What I want to change | File / what to look for |
|---|---|
| Add or edit a project | `projects/` — one JSON file per project |
| Add or edit a note | `notes/` — one Markdown (.md) file per note |
| Menu, buttons, introduction, About Me paragraphs | `js/text.js` — `I18N.en` and `I18N.de` |
| Name, job title, degrees, highlighted numbers, page structure | `index.html` |
| Profile photo | Replace `jenny.jpg` with a photo of the same name |
| TUM logo | `tum.svg` |
| Background, colours, fonts, spacing, responsive layout | `css/style.css` |
| Experience start date, default note author, optional views/comments | `js/settings.js` |
| Project filter categories and matching terms | `js/filters.js` |
| Rendering, navigation, statistics, project/note details | `js/app.js` — normally leave this alone |
| Automatic project and note index generation | `scripts/build-index.js` |
| GitHub Pages deployment | `.github/workflows/static.yml` — already configured |

## 2. Add or edit a project

1. Open `projects/_template.json` and copy its contents into a new file, e.g. `projects/customer-churn.json`.
2. Set `id` to the file name without `.json` (e.g. `customer-churn`). Keep it unique; it is used in the project URL.
3. Fill in the project name, summary, industries, methods, software, objective, approach, findings and resources. German fields are optional; remove unused German placeholders so the English text is used instead.
4. Fill in real `resources` entries. Each resource has a display `name`, `file`, `type` (dataset, code or report) and `url`. Use the link to the actual GitHub file for online preview; use `githubUrl` for the whole repository. Remove unused placeholder resources or URLs.
5. Commit the new file to `main` and wait for the Pages deployment in Actions to finish.

JSON rules: strings use double quotes, lists use square brackets, entries are separated by commas, and there is no comma after the last entry. To include a literal double quote inside a string, escape it as `"a \"quoted\" word"` (one backslash before each internal quote).

Project cards appear in alphabetical order by name. The About Me **Data projects** count and the **Methods & techniques** count update automatically (the latter counts distinct project methods).

If a new industry, method or tool is missing from the filters, add it to the relevant group or matching list in `js/filters.js`. Add its German translation in `TERM_DE` in `js/text.js` if needed.

To remove a project, remove its own JSON file and commit. Do not edit the generated index to add or remove a project.

## 3. Add or edit a note

1. Copy `notes/_template.md` and save a new file, e.g. `notes/2026-12-28-my-note.md`.
2. Fill in the metadata between the two `---` lines: `title`, `date` (YYYY-MM-DD), `author` and `excerpt`. Title and date are required. `titleDe` and `excerptDe` are optional; remove their placeholder values if not used.
3. Write the article below the second `---`. Use normal Markdown:

   ```markdown
   ## Section heading

   A paragraph with **bold text** and *italic text*.

   - First point
   - Second point

   [Link text](https://example.com)
   ```

4. If you have a German version, put `=== DE ===` on its own line and write it underneath. Otherwise remove that marker and the German placeholder text.
5. Commit the file. Notes are displayed newest first, according to their `date` metadata.

Markdown inside the note body is rendered on the website. To adjust article typography, search for `.note-detail .note-body` in `css/style.css`.

## 4. Update Home and About Me

### Text and personal information

- In `js/text.js`, edit `hero`, `heroTitle` and `intro` for the home page.
- Edit `about1` and `about2` in both the English (`en`) and German (`de`) objects for the About Me biography. The English text in `index.html` is the fallback before JavaScript loads; keep it consistent when changing the biography.
- For name, title and degrees, search for `profile-identity` in `index.html`. The degree is also shown in the separate TUM tile (`bento-education`), so update both places if it changes.
- In `js/settings.js`, change `START_DATE` if necessary. JavaScript's month number starts at 0: `new Date(2024, 3, 1)` means 1 April 2024. The years figure is calculated from this date, not manually entered.

### Fixed outcome tiles and rings

The two highlighted outcomes stay visible; there is no rotating highlight card. A project JSON file no longer needs a `highlight` field.

Both rings are defined in the About section of `index.html`. The displayed number is the `<strong>` inside `ring-center`, and the progress is the first number in `stroke-dasharray`. The second number stays at 100.

| Tile | Search for | Current value | Ring progress |
|---|---|---|---|
| Used Car Price Prediction | `bento-prediction` | 0.90 R² | `90 100` |
| Data Workflow Optimization | `bento-workflow` | −88% | `87.804878 100` |

For example, an R² of 0.95 would have a displayed value of 0.95 and `stroke-dasharray="95 100"`.

For processing time, calculate the reduction as `(old time - new time) / old time × 100`, using the same units. The current example is (82 − 10) / 82 × 100 ≈ 87.8%, displayed as −88%.

When changing a metric, keep its displayed number, ring progress, and relevant project findings or time comparison consistent. Ring values are manually maintained, not read from the project JSON.

Edit the labels and subtitles (`priceCategory`, `priceMetric`, `priceTitle`, `priceSubtitle`, `workflowCategory`, `workflowMetric`, `workflowTitle`, `workflowSubtitle`) in both languages in `js/text.js`. Keep the HTML fallback text in sync.

Only the price prediction tile links to a project. Its link is `#project/second-hand-car-price-prediction`, and `renderAbout()` in `js/app.js` checks that the project exists. If you ever replace its ID, update both places. The workflow tile intentionally has no link or arrow.

## 5. Publish changes

The GitHub Pages workflow is already set up. You do not need to configure it again.

1. In GitHub, edit the intended file with the pencil button, or use Add file → Create new file / Upload files.
2. Commit changes to `main`.
3. Open Actions → Deploy static content to Pages. Wait for the green check.
4. Open [the website](https://jennycollections.github.io/jingyu.github.io/).

### What the two index.json files do

The website reads `projects/index.json` and `notes/index.json`. These files are summaries of all the individual project and note files. During deployment, `scripts/build-index.js` regenerates both indexes automatically and GitHub Pages publishes the result.

```text
projects/*.json  →  projects/index.json
notes/*.md       →  notes/index.json
                          ↓
                 js/app.js displays the content
```

The generated indexes are included in the deployed website, but are not automatically written back to the GitHub repository. That is why `notes/index.json` in the repository may contain only `[]` even though published notes appear on the website. Do not edit either index manually. The source files are the individual JSON project files and Markdown notes; files starting with `_` are templates and are ignored by the build.

## 6. Preview locally (optional)

From a local copy of the repository, open Terminal in its folder and run:

```sh
node scripts/build-index.js
python3 -m http.server 8000
```

Open http://localhost:8000. You need Node.js and Python for these commands. Double-clicking `index.html` is not a reliable preview because the project and note lists load through `fetch`.

## 7. Troubleshooting

| Problem | What to check |
|---|---|
| Actions shows a red cross | Open the failing step and inspect the file named in the error. Check JSON commas/quotes and note metadata. |
| A new project or note is missing | Check the deployment completed, the file is in the correct folder and its name does not start with `_`. |
| A project is missing from a filter | Check `js/filters.js` and the project's industries/methods/software terms. |
| A translation has not changed | Edit both language objects in `js/text.js`; verify the matching `data-i18n` key in HTML. |
| Old CSS or JavaScript is still showing | Hard refresh (Cmd + Shift + R on Mac; Ctrl + Shift + R on Windows/Linux). If necessary, increment the `?v=...` value of the relevant CSS/JS link in `index.html` and redeploy. |
