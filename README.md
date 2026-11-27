<img width="848" height="681" alt="Screenshot 2026-11-27 154638" src="https://github.com/user-attachments/assets/3ac0dfab-8203-475f-a7f6-5566aa709483" />


# Quiz_game
interactive quiz game created with HTML, CSS and Vanillla JavaScript

# Programming Flow of script.js

## 1. When the page loads (runs once)
1. **Grab page elements**: `getElementById` stores each screen, button and text spot in a variable.
2. **Define the questions**: the `quizQuestions` array holds 5 questions, each with 4 answers marked `correct: true/false`.
3. **Set up state**: `currentQuestionIndex = 0`, `score = 0`, `answersDisabled = false`.
4. **Fill in the totals**: "of 5" on the quiz screen and "out of 5" on the result screen.
5. **Connect the buttons**: Start runs `startQuiz`, and Restart runs `restartQuiz`.

Then the code waits for the user to click.

## 2. The quiz loop

```
 [Start clicked]
       │
       ▼
  startQuiz()  ── reset index & score, show quiz screen
       │
       ▼
  showQuestion() ◄──────────────────────┐
   • unlock answers                     │
   • show number, progress, question    │
   • build 4 answer buttons             │
       │                                │
   [user clicks an answer]              │
       │                                │
       ▼                                │
  selectAnswer(event)                   │
   • lock answers                       │
   • colour right (green) / wrong (red) │
   • score++ if correct                 │
   • wait 1 second, index++             │
       │                                │
       ├── more questions left? ── yes ─┘
       │
       no
       ▼
  showResults()
   • show result screen
   • show final score
   • pick message by percentage
       │
   [Restart clicked]
       ▼
  restartQuiz() ── hide results, then startQuiz() again
```

## 3. What each function does

| Function | Triggered by | Job |
|---|---|---|
| `startQuiz()` | Start button, or `restartQuiz()` | Reset the quiz and show the first question |
| `showQuestion()` | `startQuiz()`, or `selectAnswer()` | Draw the current question and its answer buttons |
| `selectAnswer(event)` | Clicking an answer button | Check the answer, update the score, move on |
| `showResults()` | `selectAnswer()` after the last question | Show the score and a message |
| `restartQuiz()` | Restart button | Hide results and start over |

## 4. Ideas used throughout
- **Screens are switched with the `active` class.** The CSS shows only the `.screen` that has `.active`.
- **State lives in three variables.** `currentQuestionIndex` says where you are, `score` says how you're doing, and `answersDisabled` blocks double-clicks.
- **Values reach the page through `.textContent`.** Changing a variable doesn't update the screen on its own.
- **Answer buttons are built by JavaScript** for each question, with `data-correct` storing whether each one is right.
