# 🎲 Tenzies Game

A fun and interactive dice game built with **React**.

Roll the dice, hold the numbers you want to keep, and try to get all 10 dice showing the same number. Once you win, enjoy a confetti celebration and a victory sound!

## 🚀 Live Demo

**[Play Tenzies Here](https://tenzies-game-three-indol.vercel.app/)**

## 🎮 How to Play

1. Click the **Roll** button to roll all unheld dice.
2. Click any die to hold its current value.
3. Keep rolling and holding dice until all 10 dice show the same number.
4. Win the game and enjoy the celebration!
5. Click **New Game** to play again.

## ✨ Features

- Interactive dice rolling.
- Hold and release individual dice.
- Automatic win detection.
- Confetti celebration on winning.
- Winning sound effect.
- New Game functionality.
- Accessible dice buttons and screen-reader announcements.
- Automatic focus on the New Game button after winning.

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Nanoid
- React Confetti

## 📚 What I Learned

Building this project helped me practise and understand several React and JavaScript concepts:

- **useState:** Managing dice values and held states.
- **Lazy State Initialization:** Generating the initial dice only once.
- **map():** Rendering dice dynamically and updating individual dice without mutating state.
- **every():** Checking whether all dice are held and have matching values.
- **useRef:** Accessing a DOM element to manage focus.
- **useEffect:** Handling side effects when the game is won.
- **Conditional Rendering:** Displaying confetti and changing the Roll button into a New Game button.
- **Props:** Passing dice data and event handlers between components.
- **Accessibility:** Using `aria-label`, `aria-pressed`, and `aria-live`.
- **JavaScript Audio API:** Adding a winning sound effect.

## 💻 Run Locally

Follow these steps to run the project on your local machine.

**1. Clone the repository**

```bash
git clone https://github.com/Simran-2080/tenzies-game.git
```

**2. Navigate to the project directory**

```bash
cd tenzies-game
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📁 Project Structure

```text
tenzies-game/
├── public/
│   └── win.mp3
├── src/
│   ├── components/
│   │   └── Die.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 🌐 Deployment

This project is deployed using **Vercel**.

**[View Live Project](https://tenzies-game-three-indol.vercel.app/)**

---

Built with React as part of my journey to becoming a better frontend developer.

If you enjoyed this project, feel free to explore the repository!
