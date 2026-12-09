# Muhammad Alvi Fatih — Personal Portfolio

A personal portfolio website built with React and Vite. It introduces my learning journey in Computer Science, current technical interests, and selected academic and personal projects.

## Tech stack

- React
- JavaScript
- Vite
- CSS

## Getting started

1. Install Node.js LTS.
2. Clone this repository and open the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal.

To create a production build, run:

```bash
npm run build
```

## Featured projects

| Project | Description | Source |
| --- | --- | --- |
| TaskFlow | React to-do app with task management, filtering, localStorage, and routed post pages. | [GitHub](https://github.com/alvicakrawala/tugasWAD-ToDoLIST) |
| DoggyLucu | Random dog image viewer using the Dog CEO API, async fetching, loading state, and error handling. | [GitHub](https://github.com/alvicakrawala/DoggyLucu) |
| Cakrawala Gym | Gym landing page with membership information and a JavaScript registration price calculation. | [GitHub](https://github.com/alvicakrawala/CakrawalaGYM) |
| Library Management Database | Academic library database design illustrated by an entity relationship diagram (ERD). | Repository link to be added |

## Project structure

- `src/components/` — reusable page components
- `src/data/` — profile, skills, and project information
- `src/styles/` — global styles
- `public/images/` — profile portrait and project screenshot previews

Project cards display screenshots from `public/images/`. The previews preserve the full screenshots without cropping and load lazily as visitors scroll to the projects section.
