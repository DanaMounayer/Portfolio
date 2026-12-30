# Portfolio · Dana Al Mounayer

Source for my personal portfolio site: **[danamounayer.github.io/Portfolio](https://danamounayer.github.io/Portfolio/)**

I'm a Computer Science student at Effat University, specialized in Artificial Intelligence, focusing on machine learning, deep learning, NLP and big data, mostly applied to healthcare. The site collects my projects, research papers, certificates, experience and CV.

## What's on the site

- **About:** background, languages and semester-by-semester coursework, with links to the course repos
- **Skills**
- **Projects:** problem, approach, outcome and headline result for each project, with links to code and demos
- **Certificates and recognition**
- **Experience and volunteering**
- **Research and papers:** PDFs of my project papers
- **Contact,** plus a downloadable [CV](CV.pdf)

## Structure

```
.
├── index.html     # Page layout and static content
├── css/style.css  # Styles
├── js/data.js     # Projects, certificates, experience and papers as data
├── js/script.js   # Renders data.js into the page, navigation and interactions
├── images/        # Profile, certificate, experience, logo and paper images (WebP)
├── papers/        # Research paper PDFs
└── CV.pdf
```

Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages from `main`. To update content, edit `js/data.js`. To preview locally, run `python3 -m http.server` in the repo folder and open http://localhost:8000.

When you change `css/style.css`, `js/*.js` or `CV.pdf`, bump the `?v=` value on its link in `index.html` so browsers fetch the new version.
