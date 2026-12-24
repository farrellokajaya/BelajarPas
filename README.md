# BelajarPas

BelajarPas is an Indonesian-language quiz designed to help high school and university students explore their study habits and try a new way to learn.

**[Try BelajarPas](https://farrellokajaya-belajarpas.vercel.app/)** · [Submission overview](docs/FINAL_SUBMISSION.md) · [Development workflow and contributions](docs/DEVELOPMENT_LOG.md#pembagian-kerja-dengan-ai) · [QA report](docs/QA_REPORT.md) · [Landing page plan](docs/PRD.md#rencana-landing-page)

## Quiz experience

| 1. Answer eight questions | 2. Enter sample details | 3. Try a study activity |
|---|---|---|
| ![First question with the evaporation simulation selected](docs/screenshots/quiz.png) | ![Sample name and email before viewing the result](docs/screenshots/contact-form.png) | ![Visual result and a water cycle drawing exercise](docs/screenshots/result.png) |

Use `Demo` and `demo@example.com` to try the quiz. **Lihat hasil** shows one preference and a water cycle activity from the [local catalog](public/results.js). Review your answers to try a different approach.

## Technical overview

The app uses HTML, CSS, and vanilla JavaScript. The browser discards sample contact details after validation. The quiz requires no account, application server, or database.

### Scoring

`scoreQuiz` in [public/scoring.js](public/scoring.js) reads the latest choice for each of the eight question IDs. Each choice adds one point to Visual (V), Auditory (A), or Kinesthetic (K). Invalid answer sets return no result. For a tie, the first top-scoring category in question order wins. For example, `K V A A V K A V` gives V and A three points each. V wins at question 2 because K has only two points.

The result stays in memory until review, exit or reload. Reviewing answers and submitting again recalculates the score from zero. See the [approved scoring cases](docs/TECHNICAL_REQUIREMENT_SHEET.md#aturan-skor).

## Getting started

The development environment uses Node.js 22.12.0 and npm 10.9.0. Run the following commands from the project root.

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open [BelajarPas locally](http://127.0.0.1:8080) and select **Mulai kuis** to begin. Answers stay in memory while the quiz is open. Closing the quiz or reloading the page clears them.

The development server serves files from `public/`.
Press Ctrl+C to stop it.

### Run tests

```bash
npm test
```

The Node.js tests cover the landing page, question bank, navigation, validation, scoring, study tips and session reset. See the [QA report](docs/QA_REPORT.md) for browser versions, performance measurements and limitations.

For a browser check, try advancing without a selection. Choose an answer, move forward, then go back and change it. Finish all eight questions and select **Lanjut ke formulir**.

1. Try a spaces-only name and `abc@`. Check that both errors appear in Indonesian and focus moves to **Nama**.
2. Select **Tinjau jawaban**. Check that the updated answer is still selected. Return to the form and verify both fields are empty.
3. Enter `Demo` and `demo@example.com`, then select **Lihat hasil**. Check that focus moves to the category heading and both fields clear. Verify that the app sends no request and writes no contact details to the URL, console or browser storage.
4. Press Escape and confirm that focus returns to the start button. Reopen the quiz and check that the first question has no selection.
5. Check **Coba hari ini** for each category. Visual suggests drawing a diagram, Auditori suggests explaining rain aloud and Kinestetik suggests ordering cards. Use **Tinjau jawaban** to change the winning category and **Ke beranda** to clear the session.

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

## Verification summary

On 25 December 2026, all 10 click journeys on Vercel displayed results within 26.0–31.3 ms. Two of 20 instant scripted journeys exceeded 200 ms. See the [production checks and mobile Lighthouse audit](docs/QA_REPORT.md#verifikasi-vercel).

Locally, all 14 Node.js tests and 45 browser scenarios passed on the tested revision. Full click and keyboard journeys met the 200 ms result-rendering target. Instant scripted input exceeded it on the first trial of two runs. See the [measurements and limitations](docs/QA_REPORT.md#waktu-tampil-hasil).
