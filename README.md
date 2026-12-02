# DigiScape

### Drive Into Digital India

DigiScape is a digital agency website concept showcasing the strategy, design and technology services the agency offers. Its homepage brings the brand story, capabilities, selected work and project approach together in a polished, editorial-style experience.

**Built with:** Node.js · Express · EJS · CSS · JavaScript

---

## What’s on the page

- **Rotating hero banner** introducing DigiScape and its digital growth offering.
- **About and brand story** describing the agency’s purpose and approach.
- **Six service highlights:** web design and development, e-commerce, full-stack development, cloud and deployment, digital marketing and SEO, and website optimisation.
- **Mission, vision and principles** sections that express the agency’s values.
- **Portfolio and project highlights** presented with locally stored imagery.
- **Calls to action, counters and a project timeline** to guide visitors through the agency’s work.
- **Responsive navigation and styling** for a range of screen sizes.

## Technology

| Area | Tools |
| --- | --- |
| Server | Node.js, Express |
| Templates | EJS |
| Front end | HTML, CSS and browser JavaScript |
| Carousel | Swiper, loaded from jsDelivr |
| Icons | Font Awesome, loaded from cdnjs |
| Fonts and imagery | Local assets in `public/` |

## Run locally

### Requirements

- Node.js (LTS recommended)
- npm

### Install and start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The server uses port `3000` by default; set `PORT` to use another port.

If you use a `.env` file, place it in the project root (next to `server.js`). For example:

```env
PORT=3000
```

Keep local environment files and credentials out of version control.

## Project structure

```text
.
├── api/
│   └── Home/                 # Content data for the homepage banner and about section
├── controller/               # Request handlers
├── database/                  # Database-related code
├── mail/                      # Mail-related code
├── public/
│   ├── documents/             # Project and brand documents
│   ├── fonts/                 # Local typefaces
│   ├── images/                # Hero, portfolio and section imagery
│   ├── js/                    # Browser interactions
│   └── styles/                # Page and component styles
├── routes/                    # Express routes
├── views/
│   ├── Home/                  # Homepage template
│   └── Partials/              # Reusable homepage sections
├── server.js                  # Express application entry point
└── package.json
```

## Current scope

The implemented Express route is `GET /`, which renders the homepage. The navigation links and several calls to action are currently visual placeholders (`#`); dedicated About, Services, Portfolio, Blog and Contact pages or workflows are not implemented yet. Database and mail packages are present in the dependency list, but the current homepage does not require them.

The `npm test` script is still the default placeholder from `package.json`; there is no automated test suite configured yet.
