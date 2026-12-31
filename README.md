# Jackson Chen

[Portfolio](https://jacksonc2630.github.io/) · [Project index](https://jacksonc2630.github.io/projects.html)

I write about building assistive tools, studying heat exposure and making software for Princeton students.

## How the site works

GitHub Pages serves static HTML. Custom CSS uses Grid and Flexbox for the page layouts, system fonts for type and scroll-driven animations for subtle fades. The covers are original SVG illustrations. Small vanilla JavaScript scripts handle the project filter, mouse trail and interactive Canvas 2D terrain. The reading experience works with JavaScript disabled.

The site has no build step, framework or package install. The individual projects use other tools, including Python, R and Arduino C++. Their source lives in the repositories linked from each story.

## Where things live

| Path | Contents |
| --- | --- |
| `index.html` | Introduction, selected projects, current work and background |
| `projects.html` | Topic filter and project index |
| `projects/` | One HTML page per story or prototype, plus legacy numbered redirects |
| `assets/images/` | Research figures and prototype photos grouped by project |
| `assets/illustrations/` | Site mark and project covers |
| `assets/styles/` and `assets/scripts/` | Shared design and interactions |
| `documents/` | Public résumé |
| `docs/` | GitHub profile copy and project review links |
| `404.html` | Missing page and redirects for previous URLs |

## Preview and edit

Open `index.html` directly, or run `python -m http.server 8000 --bind 127.0.0.1` here and visit [localhost](http://127.0.0.1:8000/). Python is optional. Its basic server does not emulate GitHub Pages’ custom 404 routing.

To add a note, copy a short entry in `projects/`, update the title and description, then add a row in the appropriate section of `projects.html`. Add a topic option if needed. Start with the problem, show one concrete example, and link to the implementation. Keep planned work distinct from tested results.

Before merging, run `python tests/check_links.py`, check the index filter and keyboard navigation, and inspect the homepage and a story on a narrow screen.
