const base = document.querySelector("#base");
const radius = document.querySelector("#radius");
const density = document.querySelector("#density");
const tokens = document.querySelector("#tokens");

function update() {
  document.documentElement.style.setProperty("--base", base.value);
  document.documentElement.style.setProperty("--radius", `${radius.value}px`);
  document.documentElement.style.setProperty("--space", `${density.value}px`);
  tokens.textContent = `:root {
  --color-brand: ${base.value};
  --radius-ui: ${radius.value}px;
  --space-ui: ${density.value}px;
}`;
}

[base, radius, density].forEach((input) => input.addEventListener("input", update));
document.querySelector("#copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(tokens.textContent);
  document.querySelector("#copy").textContent = "Copiado";
  setTimeout(() => document.querySelector("#copy").textContent = "Copiar CSS tokens", 1200);
});
update();
