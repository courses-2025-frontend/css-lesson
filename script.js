const iframe = document.getElementById("preview");
const textarea = document.getElementById("css-code");

const htmlContent = `
   <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Preview</title>
<style id="dynamic-style"></style>
</head>
<body>

<h1>CSS Playground</h1>

<div class="box">
  <p class="text">Paragraph inside .box</p>
  <p id="highlight">Paragraph with ID highlight</p>
  <p class="inline">Paragraph with inline class</p>
</div>

<div class="relative-box">
  Relative Box
  <div class="absolute-child">Absolute</div>
</div>

<div class="grid-container">
  <div class="grid-item">1</div>
  <div class="grid-item">2</div>
  <div class="grid-item">3</div>
  <div class="grid-item">4</div>
</div>

<div class="flex-container">
  <div class="flex-item">A</div>
  <div class="flex-item">B</div>
  <div class="flex-item">C</div>
</div>

<div style="text-align:center; margin:1rem;">
  <a href="#" class="animated-btn">Hover Me</a>
</div>

<div class="card">
  <div class="card__title">Card Title</div>
  <div class="card__content">Regular card content.</div>
</div>

<div class="card card--highlighted">
  <div class="card__title">Highlighted Card</div>
  <div class="card__content">This uses BEM modifier.</div>
</div>

</body>
</html>`;

iframe.srcdoc = htmlContent;

const cssValue = `/* =========================
   Змінні
========================= */
:root {
  --main-color: teal;
  --accent-color: orange;
  --spacing: 1rem;
  --anim-dur: 2s;
}

/* =========================
  Селектори та їх пріорітетність
========================= */
div p { color: gray; }          
.box p { color: purple; }       
.box .text { color: green; }    
#highlight { color: red; }     
p.inline { color: blue !important; }

/* =========================
   Текст та фон
========================= */
body {
  font-family: sans-serif;
  background: linear-gradient(45deg, #f0f0f0, #ddd);
  margin: 0;
}

h1 {
  text-align: center;
  text-transform: uppercase;
  background: var(--main-color);
  color: white;
  padding: var(--spacing);
}

.box {
  background: white;
  border: 1px solid #ccc;
  padding: var(--spacing);
  margin: var(--spacing);
}

/* =========================
  Позиціювання
========================= */
.relative-box {
  position: relative;
  height: 120px;
  background: #fafafa;
  margin-bottom: var(--spacing);
}

.absolute-child {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--accent-color);
  padding: 0.25rem 0.5rem;
  color: white;
}

/* =========================
   Display: Grid & Flex
========================= */
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill,minmax(100px,1fr));
  gap: 0.5rem;
  margin: var(--spacing);
}

.grid-item {
  background: #e3f2fd;
  padding: var(--spacing);
  text-align: center;
}

.flex-container {
  display: flex;
  gap: 0.5rem;
  margin: var(--spacing);
  flex-wrap: wrap;
}

.flex-item {
  background: #ffecb3;
  padding: var(--spacing);
  flex: 1 1 100px;
  text-align: center;
}

/* =========================
   Адаптивність (Responsiveness)
========================= */
@media (max-width: 600px) {
  h1 { font-size: 1.2rem; }
  .grid-item { background: #ffcdd2; }
}

@media (min-width: 600px) {
  h1 { font-size: 1.2rem; }
  .grid-item { background: #d8cdffff; }
}

/* =========================
   Анімації
========================= */
@keyframes pulse {
  0% { transform: scale(1); background: var(--main-color); }
  50% { transform: scale(1.2); background: var(--accent-color); }
  100% { transform: scale(1); background: var(--main-color); }
}

.animated-btn {
  display: inline-block;
  padding: 0.5rem 1rem;
  color: white;
  background: var(--main-color);
  border-radius: 4px;
  animation: pulse var(--anim-dur) infinite ease-in-out;
}

/* =========================
   BEM метологія
========================= */
.card {
  border: 1px solid #ccc;
  margin: var(--spacing);
  padding: var(--spacing);
}

.card__title {
  font-weight: bold;
}

.card__content {
  font-size: 0.9rem;
}

.card--highlighted {
  border-color: var(--accent-color);
  background: #fff8e1;
}`;

console.log(CodeMirror);
const editor = CodeMirror(document.querySelector(".editor"), {
  value: cssValue,
  mode: "css",
  lineNumbers: true,
});

console.log(editor);
const applyCss = () => {
  const doc = iframe.contentDocument;
  const styleTag = doc.getElementById("dynamic-style");
  styleTag.textContent = editor.getValue();
};

editor.on("change", applyCss);

setTimeout(applyCss, 10);
