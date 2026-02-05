// Simulação de recados da agenda por data (formato YYYY-MM-DD)
const recados = {
  "2026-02-02": "Levar caderno de matemática e lápis de cor.",
  "2026-02-03": "Estudar para prova de português.",
  "2026-02-04": "Trazer uniforme de educação física.",
  // adicione mais datas conforme desejar
};

// Função para formatar data para DD/MM/YYYY
function formatarDataBrasileira(dataStr) {
  const [ano, mes, dia] = dataStr.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Função que é chamada ao clicar no botão
function acessar() {
  const matricula = document.getElementById("matricula").value;
  const senha = document.getElementById("senha").value;
  const data = document.getElementById("data").value;
  const mensagem = document.getElementById("mensagem");

  // Validação de campos obrigatórios
  if (matricula === "" || senha === "" || data === "") {
    mensagem.style.color = "orange";
    mensagem.innerText = "Por favor, preencha todos os campos.";
  } else {
    // Feedback de carregando
    mensagem.style.color = "#333";
    mensagem.innerHTML = " Carregando...";

    // Pequeno atraso para simular processamento
    setTimeout(() => {
      // Busca recado da data, ou retorna mensagem padrão
      const recado = recados[data] || "Nenhum recado para esta data.";
      const dataFormatada = formatarDataBrasileira(data);

      mensagem.style.color = "green";
      mensagem.innerText = `Matrícula ${matricula}  \nRecado de ${dataFormatada}: ${recado}`;
    }, 1000);
  }
}
