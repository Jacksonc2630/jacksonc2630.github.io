# Jackson Chen

[Portfolio](https://jacksonc2630.github.io/) · [Project index](https://jacksonc2630.github.io/projects.html)

I write about building assistive tools, studying heat exposure and making software for Princeton students.

## How the site works

GitHub Pages serves static HTML. Custom CSS uses Grid and Flexbox for the page layouts, system fonts for type and scroll-driven animations for subtle fades. Vanilla JavaScript handles the project filters, work summaries, doorway example, mouse trail and theme switch. The default follows the device theme. A manual selection is saved in local storage. The reading experience works with JavaScript disabled.

The site has no build step, framework or package install. The individual projects use other tools, including Python, R and Arduino C++. Their source lives in the repositories linked from each story.

## Where things live

| Path | Contents |
| --- | --- |
| `index.html` | Introduction, selected projects, current work and background |
| `projects.html` | Project index with type and skill filters |
| `experience.html` | Education and work history |
| `blog.html` and `blog/` | Writing index and individual posts |
| `projects/` | One HTML page per story or prototype, plus legacy numbered redirects |
| `assets/images/` | Research figures and prototype photos grouped by project |
| `assets/styles/` and `assets/scripts/` | Shared design and interactions |
| `documents/` | Public résumé |
| `docs/` | GitHub profile copy and project review links |
| `404.html` | Missing page and redirects for previous URLs |

## Preview and edit

Open `index.html` directly, or run `python -m http.server 8000 --bind 127.0.0.1` here and visit [localhost](http://127.0.0.1:8000/). Python is optional. Its basic server does not emulate GitHub Pages’ custom 404 routing.

For a new post, copy an entry in `blog/`, update its metadata and text, then link it from `blog.html` and the related project. For a project, add a page in `projects/` and a card to `projects.html`. Keep the type and skill options in sync with the cards. Start with the problem, show one concrete example, and link to the implementation. Keep planned work distinct from tested results.

Before merging, run `python tests/check_links.py`, check the index filter and keyboard navigation, and inspect the homepage and a story on a narrow screen.
