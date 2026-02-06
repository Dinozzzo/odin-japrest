import "./styles/style.css";

function injectSVGClipPath() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.style.position = "absolute";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.style.overflow = "hidden";

  svg.innerHTML = `
    <defs>
      <clipPath id="waveClip" clipPathUnits="objectBoundingBox">
        <path d="
          M0,0
          L0.75,0
          C0.9,0.15 0.6,0.35 0.75,0.5
          C0.9,0.65 0.6,0.85 0.75,1
          L0,1
          Z
        " />
      </clipPath>
    </defs>
  `;

  document.body.prepend(svg);
}

injectSVGClipPath();

function injectSVGClipPathLeft() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.style.position = "absolute";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.style.overflow = "hidden";

  svg.innerHTML = `
    <defs>
      <clipPath id="waveClipLeft" clipPathUnits="objectBoundingBox">
        <path d="
          M1,0
          L0.25,0
          C0.1,0.15 0.4,0.35 0.25,0.5
          C0.1,0.65 0.4,0.85 0.25,1
          L1,1
          Z
        " />
      </clipPath>
    </defs>
  `;

  document.body.prepend(svg);
}

injectSVGClipPathLeft();

// IMPORT HOME
import home from "./components/home.js";
import contact from "./components/contact.js";
import reservation from "./components/reservation.js";

const content = document.querySelector("#content");

function render(pageFn) {
  content.textContent = "";
  content.append(pageFn());
}

render(home);

const btnContact = document.querySelector("#btn-contact");
btnContact.addEventListener("click", () => {
  render(contact);
});

const btnHome = document.querySelector("#btn-home");
btnHome.addEventListener("click", () => {
  render(home);
});

const btnReserv = document.querySelector("#btn-reserv");
btnReserv.addEventListener("click", () => {
  render(reservation);
});
