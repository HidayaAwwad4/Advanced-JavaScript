document.getElementById("loadBtn").addEventListener("click", async () => {
  const module = await import('./helper.js');
  module.greet("Hidaya");
});
