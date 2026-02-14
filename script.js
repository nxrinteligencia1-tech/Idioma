async function traduzir(){
  const texto=document.getElementById("input").value;
  const [from,to]=document.getElementById("lang").value.split("|");

  const res=await fetch("https://libretranslate.de/translate",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      q:texto,
      source:from,
      target:to,
      format:"text"
    })
  });

  const data=await res.json();
  document.getElementById("output").value=data.translatedText;
}
