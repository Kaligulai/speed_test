# The Almost Final Countdown ⏱️

**🌐 Live demo: https://kaligulai.github.io/speed_test/**

**[English](#english)** · **[Български](#български)**

---

## English

A reaction and time-estimation game built with **React 19** and **Vite**. Pick a challenge, start the timer and stop it when you think time is *almost* up. The timer is hidden, so you have to count in your head. The closer you stop to the target time, the higher your score.

### Features

- **Four challenges:** 1, 5, 10 and 15 seconds.
- **Score from 0 to 100:** shows how close you stopped to the target time. If the timer runs out, you lose.
- **Result dialog:** a modal with a dark backdrop that shows the score and the time left. It closes with the button or with Esc and resets the challenge.
- **Player name:** set your name in the field at the top.
- **Mobile friendly:** on phones the challenges become square cards stacked in one column, with text sizes adjusted for narrow screens.

### Tech stack

| | |
|---|---|
| [React 19](https://react.dev/) | UI components, `useState`, `useRef`, `useImperativeHandle`, `createPortal` |
| [Vite](https://vitejs.dev/) | dev server and build |
| CSS | custom styles with media queries for mobile |
| GitHub Actions | builds and deploys to GitHub Pages on every push to `main` |

### Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/Kaligulai/speed_test.git
cd speed_test
npm install
npm run dev
```

Then open http://localhost:5173/speed_test/ in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | starts the dev server with hot reload |
| `npm run build` | creates a production build in `dist/` |
| `npm run preview` | serves the production build locally |

### Project structure

```
src/
├── App.jsx                     # renders the player and the four challenges
├── main.jsx                    # entry point, mounts App into #root
├── index.css                   # all styles, including mobile
└── components/
    ├── Player.jsx              # player name, read from the input with a ref
    ├── TimerChallenge.jsx      # one challenge: timer, start/stop, result
    └── ResultModal.jsx         # result dialog, rendered through a portal
```

### How it works

The project is a practice ground for **refs and portals** in React.

1. **`Player`** reads the input value through a ref (`nameInput.current.value`) only when "Set Name" is clicked, instead of updating state on every keystroke.
2. **`TimerChallenge`** stores the interval ID in a ref (`timerIdRef`). A ref keeps its value between renders without causing a re-render, so the same interval can be stopped later. Every challenge has its own ref, so the timers are independent.
3. The interval lowers `timeRemaining` by 10 ms every 10 ms. Whether the timer is running is **derived** from `timeRemaining`, not stored separately:
   ```js
   const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;
   ```
4. **`ResultModal`** exposes only an `open()` method to its parent with **`useImperativeHandle`**. `TimerChallenge` calls `dialogRef.current.open()`, which calls `showModal()` on the `<dialog>`. Only `showModal()` gives the dark `::backdrop`.
5. The dialog is rendered with **`createPortal`** into `<div id="modal">` in `index.html`, outside the challenge cards in the DOM.
6. Closing the dialog fires `onClose`, which resets `timeRemaining` so the challenge can be played again.

#### Score

```
score = round((1 − time remaining / target time) × 100)
```

Stopping a 5-second challenge with 0.25 s left gives a score of 95.

---

## Български

Игра за усет за време, написана на **React 19** и **Vite**. Избираш предизвикателство, пускаш таймера и го спираш, когато прецениш, че времето *почти* е изтекло. Таймерът не се вижда, затова трябва да броиш наум. Колкото по-близо до целевото време спреш, толкова по-висок е резултатът.

### Възможности

- **Четири предизвикателства:** 1, 5, 10 и 15 секунди.
- **Резултат от 0 до 100:** показва колко близо до целевото време си спрял. Ако времето изтече, губиш.
- **Прозорец с резултата:** модал с тъмен фон, който показва резултата и оставащото време. Затваря се с бутона или с Esc и нулира предизвикателството.
- **Име на играча:** въвеждаш името си в полето най-горе.
- **Mobile friendly:** на телефон предизвикателствата стават квадратни карти една под друга, с размери на текста, съобразени с тесните екрани.

### Технологии

| | |
|---|---|
| [React 19](https://react.dev/) | UI компоненти, `useState`, `useRef`, `useImperativeHandle`, `createPortal` |
| [Vite](https://vitejs.dev/) | dev сървър и build |
| CSS | собствени стилове с медийни заявки за мобилни устройства |
| GitHub Actions | build и публикуване в GitHub Pages при всеки push в `main` |

### Стартиране

Нужен е [Node.js](https://nodejs.org/) (версия 18 или по-нова).

```bash
git clone https://github.com/Kaligulai/speed_test.git
cd speed_test
npm install
npm run dev
```

След това отвори http://localhost:5173/speed_test/ в браузъра.

| Команда | Какво прави |
|---|---|
| `npm run dev` | пуска dev сървър с автоматично презареждане |
| `npm run build` | прави production build в папка `dist/` |
| `npm run preview` | показва готовия build локално |

### Структура на проекта

```
src/
├── App.jsx                     # показва играча и четирите предизвикателства
├── main.jsx                    # входна точка, монтира App в #root
├── index.css                   # всички стилове, вкл. мобилните
└── components/
    ├── Player.jsx              # име на играча, четено от полето с ref
    ├── TimerChallenge.jsx      # едно предизвикателство: таймер, старт/стоп, резултат
    └── ResultModal.jsx         # прозорец с резултата, рендериран през портал
```

### Как работи

Проектът е упражнение за **refs и portals** в React.

1. **`Player`** чете стойността на полето през ref (`nameInput.current.value`) само при натискане на "Set Name", вместо да обновява state при всеки въведен символ.
2. **`TimerChallenge`** пази ID-то на интервала в ref (`timerIdRef`). Ref-ът запазва стойността си между рендеранията, без да предизвиква re-render, така че същият интервал може да се спре по-късно. Всяко предизвикателство има собствен ref, затова таймерите са независими.
3. Интервалът намалява `timeRemaining` с 10 ms на всеки 10 ms. Дали таймерът работи се **изчислява** от `timeRemaining`, а не се пази отделно:
   ```js
   const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;
   ```
4. **`ResultModal`** дава на родителя си само метод `open()` чрез **`useImperativeHandle`**. `TimerChallenge` вика `dialogRef.current.open()`, който вика `showModal()` на `<dialog>`. Само `showModal()` дава тъмния `::backdrop`.
5. Прозорецът се рендерира с **`createPortal`** в `<div id="modal">` от `index.html`, извън картите с предизвикателства в DOM-а.
6. При затваряне на прозореца се извиква `onClose`, който нулира `timeRemaining`, за да може предизвикателството да се играе отново.

#### Резултат

```
резултат = round((1 − оставащо време / целево време) × 100)
```

Ако спреш предизвикателството от 5 секунди с 0.25 s оставащи, резултатът е 95.
