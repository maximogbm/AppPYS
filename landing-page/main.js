const views = document.querySelectorAll("[data-view]");
const form = document.querySelector("#email-form");
const detailEl = document.querySelector("#request-detail");
const confirmBtn = document.querySelector("#confirm-btn");
const delegateNameEl = document.querySelector("#delegate-name");

let currentRequest = null;

const showView = (name) => {
  views.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === name);
  });
};

const mockFetchRequest = async (email) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    delegateName: "María Pérez",
    email,
    event: "Encuentro ROVI Delegados 2026",
    date: "15 de mayo de 2026",
    location: "Madrid",
    status: "Pendiente de confirmación"
  };
};

const drawRequest = (request) => {
  const entries = [
    ["Delegado/a", request.delegateName],
    ["Email", request.email],
    ["Evento", request.event],
    ["Fecha", request.date],
    ["Ubicación", request.location],
    ["Estado", request.status]
  ];

  detailEl.innerHTML = entries
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = new FormData(form).get("email");
  currentRequest = await mockFetchRequest(email);
  drawRequest(currentRequest);
  showView("detail");
});

confirmBtn.addEventListener("click", () => {
  if (!currentRequest) return;
  delegateNameEl.textContent = currentRequest.delegateName;
  showView("thanks");
});
