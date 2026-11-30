import { imagePlan, campaignPlan, taskPlan } from "./contracts.mjs";
const el = (id) => document.getElementById(id);
const show = (id, work) => {
  try {
    el(id).textContent = JSON.stringify(work(), null, 2);
  } catch {
    el(id).textContent =
      "Não foi possível validar. Confira o formato e os limites do exemplo; nenhum dado foi enviado.";
  }
};
el("image-run").addEventListener("click", () =>
  show("image-output", () =>
    imagePlan(el("products").value, el("images").value),
  ),
);
el("campaign-run").addEventListener("click", () =>
  show("campaign-output", () => campaignPlan(JSON.parse(el("campaign").value))),
);
el("task-run").addEventListener("click", () =>
  show("task-output", () => taskPlan(Number(el("minutes").value))),
);
