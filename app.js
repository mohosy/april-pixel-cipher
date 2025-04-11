const ui = document.getElementById("ui");
const out = document.getElementById("out");

ui.innerHTML =
  '<textarea id="plain">April project cipher demo.</textarea>' +
  '<button id="encode">Encode</button>' +
  '<textarea id="hex" placeholder="Hex bytes"></textarea>' +
  '<button id="decode">Decode</button>' +
  '<div id="swatches" class="swatches"></div>';

const swatches = document.getElementById("swatches");

function renderSwatches(bytes) {
  swatches.innerHTML = "";
  bytes.forEach((b) => {
    const el = document.createElement("div");
    el.className = "sw";
    const color = `rgb(${b}, ${255 - b}, ${(b * 37) % 255})`;
    el.style.background = color;
    swatches.appendChild(el);
  });
}

function encode() {
  const text = document.getElementById("plain").value;
  const bytes = [...new TextEncoder().encode(text)];
  const hex = bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ");
  document.getElementById("hex").value = hex;
  renderSwatches(bytes);
  out.textContent = `Encoded ${bytes.length} bytes`;
}

function decode() {
  const parts = document
    .getElementById("hex")
    .value.trim()
    .split(/\s+/)
    .filter(Boolean);
  const bytes = parts
    .map((p) => parseInt(p, 16))
    .filter((n) => Number.isInteger(n) && n >= 0 && n <= 255);
  const text = new TextDecoder().decode(new Uint8Array(bytes));
  document.getElementById("plain").value = text;
  renderSwatches(bytes);
  out.textContent = `Decoded ${bytes.length} bytes`;
}

ui.addEventListener("click", (e) => {
  if (e.target.id === "encode") encode();
  if (e.target.id === "decode") decode();
});

encode();
