export function handleUserInput(inputId, callback) {
  const inputElement = document.getElementById(inputId);
  if (!inputElement) return;

  inputElement.addEventListener("input", () => {
    const value = inputElement.value.trim();
    callback(value);
  });
}
