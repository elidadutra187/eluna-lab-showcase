const search = document.getElementById("search");
const products = [...document.querySelectorAll(".product")];
search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("pt-BR");
  let count = 0;
  for (const product of products) {
    product.hidden = !product.dataset.name.includes(query);
    if (!product.hidden) count++;
  }
  document.getElementById("result-count").textContent =
    `${count} produto${count === 1 ? "" : "s"}`;
  document.getElementById("empty").hidden = count !== 0;
});
