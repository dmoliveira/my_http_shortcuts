(() => {
  const demo = document.querySelector(".request-demo");
  if (!demo) return;
  const input = demo.querySelector("input");
  const template = demo.querySelector("code").textContent;
  const preview = demo.querySelector("output");
  function render() {
    preview.textContent = template.replace("{{input}}", () => input.value);
  }
  input.addEventListener("input", render);
  render();
  demo.hidden = false;
})();
