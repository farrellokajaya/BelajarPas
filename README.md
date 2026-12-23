# BelajarPas

BelajarPas is an Indonesian-language quiz designed to help high school and university students explore their study habits and try a new way to learn.

**Project status** — The responsive Buku Ceria landing page
and first question preview are available. Full quiz functionality
is under development.

## Planned quiz experience

1. Answer eight questions about how you study.
2. Enter a sample name and email address to view your result.
3. Explore your visual, auditory, or kinesthetic learning preference and try a study tip.

The result will reflect your answers in that session. You can experiment with any study method.

## Technical overview

The app uses HTML, CSS, and vanilla JavaScript. The browser will calculate scores locally and discard the sample contact details after validation. The quiz requires no account, application server, or database.

## Getting started

The development environment uses Node.js 22.12.0 and npm 10.9.0. Run the following commands from the project root.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [BelajarPas locally](http://127.0.0.1:8080) to view the
landing page and quiz preview.

The development server serves files from `public/`.
Press Ctrl+C to stop it.

### Run tests

```bash
npm test
```

The Node.js tests check the landing page content, asset references, and quiz preview. They also verify that opening the preview shows the dialog and closing it resets the answer.

For a browser check, open the preview with the keyboard, choose an answer, and press Escape. Confirm that focus returns to the start button and that reopening the preview shows no selection.

### Generate a coverage report

```bash
npm run coverage
```

This command runs the tests and writes JavaScript coverage to `lcov.info` in the project root for SonarQube analysis. Git ignores this generated file.

## SonarQube analysis

BelajarPas uses SonarQube for static code analysis and
Quality Gate verification.

### Requirements

- A running local SonarQube instance
- SonarScanner CLI
- A configured BelajarPas project
- A valid project analysis token
- PowerShell 7

### Authentication

Set the authentication token in the current PowerShell session.

```powershell
$env:SONAR_TOKEN = Read-Host "Enter SonarQube token" -MaskInput
```

Never commit authentication tokens to version control.

### Run analysis

```powershell
npm run coverage
sonar-scanner
```

The scanner imports the LCOV coverage report and waits for
the Quality Gate result.

### Quality targets

| Metric                     | Target |
| -------------------------- | ------ |
| Quality Gate               | Passed |
| Reliability                | A      |
| Security                   | A      |
| Maintainability            | A      |
| New Code Coverage          | >= 80% |
| New Code Duplication       | <= 3%  |
| Security Hotspots Reviewed | 100%   |

## Project documentation

The following documents are written in Indonesian.

| Document                                                           | Topics                                              |
| ------------------------------------------------------------------ | --------------------------------------------------- |
| [Product Requirements Document](docs/PRD.md)                       | User journey and landing page plan                  |
| [General Requirement Sheet](docs/GENERAL_REQUIREMENT_SHEET.md)     | Project scope and acceptance criteria               |
| [Technical Requirement Sheet](docs/TECHNICAL_REQUIREMENT_SHEET.md) | Scoring, security, testing, and release criteria    |
| [Architecture](docs/ARCHITECTURE.md)                               | How the interface and quiz logic work together      |
| [Conceptual Entity Relationship Diagram](docs/ERD.md)              | Data relationships and lifecycle                    |
| [Design Guidelines](docs/DESIGN.md)                                | The Buku Ceria visual style and screen interactions |

## Deliverables

- **3A — Quiz application.** Provide a demo link, two or three screenshots, or both. Include the development steps, key AI prompts, and tools used.
- **3B — Landing page.** Submit the [landing page plan](docs/PRD.md#rencana-landing-page). A live page is optional.
