const tips = [
  "Hablar a tiempo evita que el conflicto crezca en silencio.",
  "Pedir ayuda no te hace débil; te ayuda a estar seguro.",
  "Si algo ocurre en redes, guarda evidencia antes de borrar.",
  "Escuchar sin burlas ya cambia el ambiente de una conversación.",
  "La prevención funciona mejor cuando hay red de apoyo."
];

const scaleConfig = {
  frequency: [
    "Nunca o casi nunca.",
    "A veces, pero no seguido.",
    "Suele pasar en ocasiones.",
    "Pasa con frecuencia.",
    "Ocurre de forma constante."
  ],
  impact: [
    "Afectación leve o aislada.",
    "Afecta poco, pero ya se nota.",
    "Genera incomodidad real.",
    "Tiene consecuencias claras.",
    "Afecta mucho y requiere apoyo."
  ],
  response: [
    "Necesitas apoyo para actuar.",
    "Actúas con dudas.",
    "Puedes responder con calma.",
    "Sabes qué hacer la mayor parte del tiempo.",
    "Tienes una respuesta clara y rápida."
  ]
};

const scaleInputs = document.querySelectorAll(".scale-input");
const checklist = document.getElementById("checklist");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");
const questionnaire = document.getElementById("questionnaire");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const resultScore = document.getElementById("resultScore");
const resultFill = document.getElementById("resultFill");
const tipButton = document.getElementById("tipButton");
const tipText = document.getElementById("tipText");
const reveals = document.querySelectorAll(".reveal");

const updateScale = (name, value) => {
  const valueNode = document.querySelector(`[data-scale-value="${name}"]`);
  const labelNode = document.querySelector(`[data-scale-label="${name}"]`);
  const meterNode = document.querySelector(`[data-scale-meter="${name}"]`);
  const index = Math.max(1, Math.min(5, Number(value))) - 1;

  if (valueNode) {
    valueNode.textContent = `${value} / 5`;
  }

  if (labelNode && scaleConfig[name]) {
    labelNode.textContent = scaleConfig[name][index];
  }

  if (meterNode) {
    meterNode.style.width = `${(Number(value) / 5) * 100}%`;
  }
};

scaleInputs.forEach((input) => {
  const name = input.id.replace("Scale", "");
  updateScale(name, input.value);

  input.addEventListener("input", () => {
    updateScale(name, input.value);
  });
});

const updateProgress = () => {
  if (!checklist || !progressLabel || !progressFill) {
    return;
  }

  const items = [...checklist.querySelectorAll("input[type='checkbox']")];
  const checked = items.filter((input) => input.checked).length;
  const total = items.length || 1;
  const percent = Math.round((checked / total) * 100);

  progressLabel.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
};

checklist?.addEventListener("change", updateProgress);
updateProgress();

tipButton?.addEventListener("click", () => {
  if (!tipText) {
    return;
  }

  tipText.textContent = tips[Math.floor(Math.random() * tips.length)];
});

questionnaire?.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = [...questionnaire.querySelectorAll("input[type='radio']:checked")].map((input) =>
    Number(input.value)
  );
  const score = values.reduce((sum, value) => sum + value, 0);
  const maxScore = 18;
  const percent = Math.round((score / maxScore) * 100);

  let title = "Lectura preventiva";
  let text = "Tienes una base útil para observar y actuar. Mantén hábitos de escucha y apoyo.";

  if (score >= 12) {
    title = "Atención prioritaria";
    text = "Conviene activar apoyo inmediato, documentar la situación y hablar con una persona de confianza.";
  } else if (score >= 6) {
    title = "Zona de atención";
    text = "Hay señales que vale la pena revisar con más cuidado y acompañamiento.";
  } else {
    title = "Zona preventiva";
    text = "Hay margen para fortalecer tu red de apoyo, tu comunicación y tu respuesta.";
  }

  if (resultTitle) {
    resultTitle.textContent = title;
  }
  if (resultText) {
    resultText.textContent = text;
  }
  if (resultScore) {
    resultScore.textContent = `${score} / ${maxScore}`;
  }
  if (resultFill) {
    resultFill.style.width = `${percent}%`;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((section) => observer.observe(section));
