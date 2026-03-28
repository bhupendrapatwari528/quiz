# General Knowledge Quiz App

A simple, interactive quiz website built using **HTML**, **CSS**, and **JavaScript**. It presents 50 general knowledge questions one at a time with 4 multiple-choice options each.

---

## Project Structure

```
clg quiz/
├── index.html   → Main HTML page (structure of the quiz)
├── style.css    → Stylesheet (design and layout)
├── script.js    → JavaScript logic (questions, scoring, interactivity)
└── README.md    → This file (project documentation)
```

---

## Technologies Used

| Technology | Why It Is Used |
|------------|----------------|
| **HTML** | Provides the structure of the webpage — the question area, option buttons, score display, progress bar, and result section. |
| **CSS** | Handles the visual design — colors, fonts, spacing, animations, hover effects, and responsive layout so it looks good on all screen sizes. |
| **JavaScript** | Adds interactivity — loads questions dynamically, checks answers, updates the score, shows feedback (correct/wrong), and displays final results. |
| **Google Fonts (Inter)** | Used for clean, modern typography instead of default browser fonts. |

---

## Key Concepts Used

- **Arrays** — All 50 questions are stored in an array of objects inside `script.js`.
- **Objects** — Each question is an object with `question`, `options` (array of 4 choices), and `answer` (index of the correct option).
- **Functions** — Separate functions handle loading questions (`loadQuestion`), selecting an option (`selectOption`), showing feedback (`showFeedback`), updating the progress bar (`updateProgress`), and showing results (`showResults`).
- **DOM Manipulation** — JavaScript accesses and modifies HTML elements using `document.getElementById()` and `document.querySelector()` to dynamically update the page content.
- **Events** — Click event listeners are used on option buttons, the "Next Question" button, and the "Restart Quiz" button.
- **Variables** — Variables like `currentQuestionIndex`, `score`, and `answered` track the quiz state.
- **Operators** — Comparison (`===`), arithmetic (`+`, `*`, `/`), and logical operators are used throughout the logic.
- **Conditional Statements** — `if/else` blocks determine whether the selected answer is correct and what result message to show.

---

## How It Works

1. When the page loads, the first question from the array is displayed with 4 option buttons.
2. The user clicks on one option:
   - **Correct answer** → The button turns green, score increases by 1, and a "Correct!" message appears.
   - **Wrong answer** → The selected button turns red, the correct answer is highlighted in green, and the correct answer is shown in the feedback message.
3. After answering, a "Next Question" button appears to move to the next question.
4. A progress bar at the top fills up as the user progresses through all 50 questions.
5. After answering all 50 questions, a result screen is shown with:
   - The total score out of 50.
   - A performance message (e.g., "Great job!" or "Keep practicing!").
   - A "Restart Quiz" button to play again.

---

## How to Run

1. Open the `index.html` file in any web browser (Chrome, Firefox, Edge, etc.).
2. No server or installation is needed — it runs entirely in the browser.

---

## Features

- 50 easy general knowledge questions
- Instant correct/wrong feedback with color highlighting
- Live score tracking
- Progress bar showing how far along you are
- Final score screen with a performance message
- Restart button to retake the quiz
- Fully responsive design (works on mobile and desktop)
