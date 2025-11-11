document.addEventListener("DOMContentLoaded", function() {
  const quizContainer = document.getElementById("quiz-container");
  const submitBtn = document.getElementById("submit-btn");
  let respondeu = false
  // Array de objetos de perguntas e respostas
  const perguntas = [
    {
      pergunta: "Qual é a capital do Brasi?",
      opcoes: ["Brasília", "Rio de Janeiro", "São Paulo", "Belo Horizonte"],
      respostaCorreta: "Brasília"
    },
    // Adicione mais perguntas conforme necessário
    {
      pergunta: "How many characters have in the story?",
      opcoes: [1, 2, 3, 4],
      respostaCorreta: 4
    },
    {pergunta: " Qual desses apareceu primeiro?",
      opcoes:["ShineGreymon Ruin Mode","MirageGaogamon Burst Mode", "Rosemon Burst Mode","Ravemon Burst Mode"],
    respostaCorreta: "ShineGreymon Ruin Mode"
    },
    {pergunta: "Qual o nome da música de Digievolução de Digimon Savers?",
     opcoes:["break Up","Beat Hit", "With the will", "believer", "breve heart"],
     respostaCorreta: 12
    },
    {pergunta: " Quem deu o golpe final em SaberLeomon? ?",
    opcoes : ["Masaru","Gizumon","RizeGreymon","MachGaogamon"],
    respostaCorreta :"RizeGreymon"
    },
    {pergunta: " Quantos episódios tem Digimon Savers?",
    opcoes: [51,50,49,48],
    respostaCorreta: 48
    },
    {pergunta: " Como é conhecida essa versão do Agumon de Data squad? ",
    opcoes:["Agumon Dats","Agumon S","GeoAgumon","Aguamon de 2006"],
    respostaCorreta: "Agumon de 2006"
    },
    {pergunta:"Qual é a idade do Masaru?",
    opcoes:[16,20,14,18],
    respostaCorreta: 14
    },
    {pergunta:"Qual foi o primeiro episódio em que o GeoGreymon apareceu?",
    opcoes:["Episódio 3","Episódio 2","Episódio 8","Episódio 1"],
    respostaCorreta: "Episódio 1"
    },
    {pergunta:"Qual foi o primeiro Digimon que a Lilamon derrotou?",
    opcoes:["Mammothmon","Zudomon","meteormon","MetalPhantomon"],
    respostaCorreta:"Mammothmon"
    },
    {pergunta:" Por que o Agumon de Digimon Savers é tão grande?",
    opcoes:["Por que ele foi modificado pelo Dats","Pois os Digimon dessa temporada são maiores que os das outras temporadas","Por que ele é  um Agumon especial","Por que ele é outra espécie de Agumon"],
    respostaCorreta: "Pois os Digimon dessa temporada são maiores que os das outras temporadas"
    },
    {pergunta:" Quem derrotou o Kurata?",
    opcoes:["ShineGreymon Burst mode","Musaru","Ambos"],
    respostaCorreta: "Ambos"
    },
    {pergunta:" Qual é a idade da Yoshino?",
    opcoes:[20,18,19,14],
    respostaCorreta: 18
    }
  ];

  // exibir as perguntas e opções na interface
  function mostrarPerguntas() {
    let html = "";
    perguntas.forEach(function(p, index) {
      html += `<div id="card-pergunta${index}" class="mb-3">
                        <p>${index + 1}. ${p.pergunta}</p>
                        <div id="opcoes${index}" class="opcoes"></div>
                    </div>`;
    });
    quizContainer.innerHTML = html;

    // opções de resposta para cada pergunta
    perguntas.forEach((p, index) => {
      const opcoesContainer = document.getElementById(`opcoes${index}`);
      p.opcoes.forEach((opcao) => {
        opcoesContainer.innerHTML += `<div class="form-check">
                                                <label class="form-check-label">
                                                  <input class="form-check-input" type="radio" name="pergunta${index}" value="${opcao}">${opcao}
                                                </label>
                                            </div>`;
      });
    });
  }
  function mostrarAlerta(index, tipo, mensagem) {
    if (index < 0) {
      const cardInfo = document.getElementById(`info`);
      cardInfo.style.display = "block"
      cardInfo.classList.add('alert', `alert-${tipo}`, 'mt-2');
      cardInfo.innerHTML = mensagem

    } else {
      const cardPergunta = document.getElementById(`card-pergunta${index}`);
      const alertElement = document.createElement('div');
      alertElement.classList.add('alert', `alert-${tipo}`, 'mt-2');
      alertElement.textContent = mensagem;
      cardPergunta.appendChild(alertElement);
    }
  }

  // verificar respostas e calcular pontuação
  function verificarRespostas() {
    let pontuacao = 0;
    if (!respondeu) {
      respondeu = true
      perguntas.forEach(function(p, index) {
        const opcaoSelecionada = document.querySelector(`input[name="pergunta${index}"]:checked`);

        if (opcaoSelecionada) {
          const respostaUsuario = opcaoSelecionada.value;
          if (respostaUsuario == p.respostaCorreta) {
            pontuacao++;
            // Adiciona alerta de sucesso ao card da pergunta correta
            mostrarAlerta(index, 'success', 'Resposta correta!');
          } else {
            // Adiciona alerta de erro ao card da pergunta incorreta
            mostrarAlerta(index, 'danger', 'Resposta incorreta!');
          }

        }
      });
      // Adiciona alerta final com a pontuação
      mostrarAlerta(-1, 'info', `Sua pontuação: ${pontuacao}/${perguntas.length}`);
    } else {
      mostrarAlerta(-1, 'info', `Sua pontuação: ${pontuacao}/${perguntas.length}<br>Usuário já respondeu.`);
    }

  }

  // Evento de clique no botão de envio
  submitBtn.addEventListener("click", verificarRespostas);

  // Inicializa a exibição das perguntas
  mostrarPerguntas();
});
