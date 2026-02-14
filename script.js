async function traduzir() {
  const texto = document.getElementById("input").value;
  if (!texto.trim()) return;

  const [from, to] = document.getElementById("lang").value.split("|");

  try {
    const res = await fetch("https://translate.argosopentech.com/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        q: texto,
        source: from,
        target: to
      })
    });

    const data = await res.json();
    document.getElementById("output").value = data.translatedText;

  } catch (erro) {
    document.getElementById("output").value = "Erro ao traduzir.";
    console.error(erro);
  }
}
