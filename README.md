# hooman202.github.io

Academic website of Hooman Hedayati, published at <https://hooman202.github.io>.

The site is built with [Astro](https://astro.build). All of the text lives in plain files in `src/content/`. You edit those files, push, and GitHub rebuilds and publishes the site. There is no Ruby and nothing to install on the server.

## Where things are

| To change | Edit |
| --- | --- |
| Name, title, email, links, home page headline, CV date | `src/content/site.yaml` |
| Home page "research vision" text | `src/content/pages/home.md` |
| News | `src/content/news.yaml` |
| Research themes | one file per theme in `src/content/research/` |
| Projects | one file per project in `src/content/projects/` |
| Publications | one file per paper in `src/content/publications/` |
| People page text | `src/content/pages/people.md` |
| Group members | one file per person in `src/content/people/` |
| Courses | `src/content/teaching.yaml` |
| Experience and education | `src/content/cv.yaml` |
| Awards | `src/content/awards.yaml` |
| Press | `src/content/press.yaml` |
| CV PDF | `public/files/CV/Hooman_Hedayati_CV.pdf` |
| Portrait | `src/content/images/portrait.jpg` |
| Colours and fonts | the first block of `src/styles/global.css` |

Each folder in `src/content/` has a `_template.md` with every available field explained. Files that start with `_` never appear on the site.

## Common tasks

### Add a news item

Open `src/content/news.yaml` and add two lines at the top of the list:

```yaml
- date: 2027-03
  text: Our paper was accepted at HRI 2027.
```

The date can be a year (`2027`), a month (`2027-03`) or a day (`2027-03-14`). The home page shows the five most recent items. Older items stay in the file and drop off the page by themselves.

### Add a publication

1. Copy `src/content/publications/_template.md` to a new file in the same folder, for example `2027-short-name.md`.
2. Fill in the fields. Only `title`, `authors`, `venue` and `year` are required.
3. For a picture, put a `png`, `jpg` or `gif` in `src/content/publications/images/` and set `image: ./images/your-file.png`. Without a picture, the paper shows a plain tile with the venue name.
4. Write one or two sentences of description below the second `---` line.

Set `status: under-review` for work that has not been accepted yet. It is then listed in a separate "Under review" section and never mixed in with published papers.

The filter buttons on the Publications page are built from the `areas` and `year` of the papers, so new areas and years appear automatically.

### Add a project or a research theme

Copy `_template.md` in `src/content/projects/` or `src/content/research/`, rename it, and edit it. Optional fields (photo, video, research question, approach, status, team, related publications) appear on the page only when you fill them in.

### Add a student to the People page

Copy `src/content/people/_template.md` to, for example, `jane-doe.md` and edit it. The "Current members" and "Alumni" sections appear once at least one person exists. Until then, the build prints a warning that the "people" collection is empty. That warning is expected and harmless.

### Update the CV

1. Replace `public/files/CV/Hooman_Hedayati_CV.pdf` with the new PDF. Keep the same file name so existing links keep working.
2. Change `updated` under `cv` in `src/content/site.yaml`.
3. If a position, degree, award or course changed, update `cv.yaml`, `awards.yaml` or `teaching.yaml` as well.

### Add the LinkedIn link

Put the address after `linkedin:` in `src/content/site.yaml`. Links that are left empty are hidden.

## Preview on your computer

You need [Node.js](https://nodejs.org) 22 or newer. Then, in this folder:

```
npm install        # once
npm run dev        # starts a live preview at http://localhost:4321
```

The preview updates as you save files. If a content file has a mistake (a missing field, a misspelled option), the terminal names the file and the field.

To check the exact site that will be published:

```
npm run build
npm run preview
```

## Publishing

Pushing to the `master` branch publishes the site. The workflow in `.github/workflows/deploy.yml` builds it and deploys it to GitHub Pages in about a minute. You can watch the run under the "Actions" tab on GitHub.

One-time setup on GitHub: open the repository's **Settings > Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.

You can also edit any content file directly on github.com (pencil icon, then "Commit changes"). That publishes the change without installing anything.

## Layout of the code

```
src/content/        text, data and pictures (what you edit)
src/content.config.ts   the list of fields each kind of content accepts
src/pages/          one file per page of the site
src/layouts/        the frame shared by all pages (sidebar, footer, metadata)
src/components/     publication row, icons, link list
src/styles/         the stylesheet
public/             files copied as they are (CV PDF, favicon)
```

The old Jekyll site is still in the git history, before the commit "Remove Jekyll site (academicpages template)".
