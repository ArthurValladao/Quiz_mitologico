// Dados do quiz 
const quizDados = {
    fase1: [
        {
            pergunta: "Quem é o rei dos deuses no panteão grego?",
            opcoes: ["Hades", "Apolo", "Zeus", "Poseidon"],
            resposta: 2
        },
        {
            pergunta: "Qual deus grego é o senhor dos mares?",
            opcoes: ["Hades", "Ares", "Hefesto", "Poseidon"],
            resposta: 3
        },
        {
            pergunta: "Quem é a deusa da sabedoria e da estratégia de guerra?",
            opcoes: ["Afrodite", "Ártemis", "Hera", "Atena"],
            resposta: 3
        },
        {
            pergunta: "Qual monstro mitológico era metade homem, metade touro?",
            opcoes: ["Centauro", "Minotauro", "Harpia", "Cérbero"],
            resposta: 1
        },
        {
            pergunta: "Quem é o mensageiro dos deuses, com sandálias aladas?",
            opcoes: ["Ares", "Hefesto", "Hermes", "Dionísio"],
            resposta: 2
        },
        {
            pergunta: "Qual titã carregou o céu em seus ombros como punição?",
            opcoes: ["Cronos", "Prometeu", "Atlas", "Oceano"],
            resposta: 2
        },
        {
            pergunta: "Qual é o nome da deusa do amor e da beleza?",
            opcoes: ["Afrodite", "Deméter", "Héstia", "Hera"],
            resposta: 0
        },
        {
            pergunta: "Qual foi o monstro de nove cabeças que Hércules derrotou?",
            opcoes: ["Hidra de Lerna", "Quimera", "Medusa", "Tifão"],
            resposta: 0
        },
        {
            pergunta: "Quem é o deus grego do vinho e das festas?",
            opcoes: ["Apolo", "Ares", "Hades", "Dionísio"],
            resposta: 3
        },
        {
            pergunta: "Qual rio os mortos tinham que atravessar para chegar ao submundo?",
            opcoes: ["Rio Nilo", "Rio Pó", "Rio Estige", "Rio Ebro"],
            resposta: 2
        }
    ],
    fase2: [
        {
            pergunta: "Quem roubou o fogo dos deuses para dá-lo à humanidade?",
            opcoes: ["Hércules", "Prometeu", "Odisseu", "Perseu"],
            resposta: 1
        },
        {
            pergunta: "Qual herói matou a Medusa?",
            opcoes: ["Teseu", "Jasão", "Hércules", "Perseu"],
            resposta: 3
        },
        {
            pergunta: "Qual a causa da Guerra de Troia?",
            opcoes: ["Rapto de Helena", "Desavenças comerciais", "Luta por terras", "Vingança de Poseidon"],
            resposta: 0
        },
        {
            pergunta: "Qual o nome do cão de três cabeças que guardava o submundo?",
            opcoes: ["Orto", "Ladino", "Ládon", "Cérbero"],
            resposta: 3
        },
        {
            pergunta: "Qual herói grego era famoso por sua força e por seus 12 trabalhos?",
            opcoes: ["Aquiles", "Jasão", "Hércules", "Édipo"],
            resposta: 2
        },
        {
            pergunta: "Quem era a rainha do submundo, esposa de Hades?",
            opcoes: ["Hera", "Perséfone", "Afrodite", "Ártemis"],
            resposta: 1
        },
        {
            pergunta: "Qual o nome da ninfa que se apaixonou por Narciso?",
            opcoes: ["Clóris", "Eco", "Dafne", "Leda"],
            resposta: 1
        },
        {
            pergunta: "Qual é a deusa da caça e da vida selvagem?",
            opcoes: ["Héstia", "Hera", "Ártemis", "Deméter"],
            resposta: 2
        },
        {
            pergunta: "Quem era o deus da guerra na mitologia grega?",
            opcoes: ["Apolo", "Ares", "Hermes", "Hades"],
            resposta: 1
        },
        {
            pergunta: "Qual famoso mito narra a história do labirinto e do Minotauro?",
            opcoes: ["Odisseia", "Tróia", "Os Doze Trabalhos de Hércules", "O mito de Teseu"],
            resposta: 3
        }
    ],
    fase3: [
        {
            pergunta: "Qual é a montanha onde os deuses gregos moravam?",
            opcoes: ["Monte Fuji", "Monte Olimpo", "Monte Everest", "Monte Sinai"],
            resposta: 1
        },
        {
            pergunta: "Qual era o principal Oráculo da Grécia Antiga?",
            opcoes: ["Oráculo de Delfos", "Oráculo de Dodona", "Oráculo de Siwa", "Oráculo de Pylos"],
            resposta: 0
        },
        {
            pergunta: "Qual a cidade grega famosa pela sua filosofia e democracia?",
            opcoes: ["Esparta", "Atenas", "Tebas", "Corinto"],
            resposta: 1
        },
        {
            pergunta: "Qual era o nome da epopeia de Homero sobre a volta de Odisseu para casa?",
            opcoes: ["Ilíada", "Teogonia", "Odisseia", "Os Trabalhos"],
            resposta: 2
        },
        {
            pergunta: "O que era a Ilíada?",
            opcoes: ["Um mito sobre o Olimpo", "Uma epopeia sobre a Guerra de Troia", "Uma lenda sobre o Tártaro", "Um livro de leis gregas"],
            resposta: 1
        },
        {
            pergunta: "Qual era a principal característica da cidade de Esparta?",
            opcoes: ["A filosofia e a arte", "O comércio e a navegação", "A agricultura e a pesca", "O militarismo e a disciplina"],
            resposta: 3
        },
        {
            pergunta: "Qual era o nome do herói com o calcanhar vulnerável?",
            opcoes: ["Odisseu", "Aquiles", "Jasão", "Hércules"],
            resposta: 1
        },
        {
            pergunta: "Quem era o deus grego da música, da poesia e da luz?",
            opcoes: ["Apolo", "Hermes", "Hefesto", "Dionísio"],
            resposta: 0
        },
        {
            pergunta: "Qual foi o lendário rei de Creta que aprisionou o Minotauro?",
            opcoes: ["Rei Agamemnon", "Rei Minos", "Rei Príamo", "Rei Édipo"],
            resposta: 1
        },
        {
            pergunta: "Qual é o nome do deus grego do tempo?",
            opcoes: ["Tifão", "Érebo", "Cronos", "Nix"],
            resposta: 2
        }
    ]
};

// Elementos do DOM
const telaIntro = document.getElementById('intro-screen');
const telaQuiz = document.getElementById('quiz-screen');
const telaResultado = document.getElementById('result-screen');
const btnIniciar = document.getElementById('start-btn');
const btnProxima = document.getElementById('next-btn');
const btnReiniciar = document.getElementById('restart-btn');
const elementoPergunta = document.getElementById('question');
const elementoOpcoes = document.getElementById('options');
const elementoPerguntaAtual = document.getElementById('current-question');
const elementoPontuacao = document.getElementById('score');
const barraProgresso = document.getElementById('progress-bar');
const displayFase = document.getElementById('phase-display');
const elementoPontuacaoFinal = document.getElementById('final-score');
const elementoPontuacaoFase1 = document.getElementById('phase1-score');
const elementoPontuacaoFase2 = document.getElementById('phase2-score');
const elementoPontuacaoFase3 = document.getElementById('phase3-score');
const elementoMensagemNivel = document.getElementById('level-message');
const elementoMensagem = document.getElementById('message');

// Variáveis do jogo
let faseAtual = 1;
let perguntaAtual = 0;
let pontuacao = 0;
let opcaoSelecionada = null;
let pontuacoesFases = [0, 0, 0];

// Iniciar o jogo
btnIniciar.addEventListener('click', iniciarJogo);
btnIniciar.addEventListener('touchstart', iniciarJogo);

// Próxima pergunta
btnProxima.addEventListener('click', proximaPergunta);
btnProxima.addEventListener('touchstart', proximaPergunta);

// Reiniciar o jogo
btnReiniciar.addEventListener('click', reiniciarJogo);
btnReiniciar.addEventListener('touchstart', reiniciarJogo);

// Função para iniciar o jogo
function iniciarJogo() {
    telaIntro.classList.remove('active');
    telaQuiz.classList.add('active');
    faseAtual = 1;
    perguntaAtual = 0;
    pontuacao = 0;
    pontuacoesFases = [0, 0, 0];
    atualizarDisplayFase();
    carregarPergunta();
}

// Função para reiniciar o jogo
function reiniciarJogo() {
    telaResultado.classList.remove('active');
    telaIntro.classList.add('active');
}

// Atualizar o display da fase
function atualizarDisplayFase() {
    const nomesFases = [
        "Fase 1: Deuses e Titãs",
        "Fase 2: Heróis e Monstros",
        "Fase 3: Lendas e Lugares"
    ];
    displayFase.textContent = nomesFases[faseAtual - 1];
}

// Carregar pergunta
function carregarPergunta() {
    const chaveFase = `fase${faseAtual}`;
    const dadosPergunta = quizDados[chaveFase][perguntaAtual];
    
    elementoPergunta.textContent = dadosPergunta.pergunta;
    elementoOpcoes.innerHTML = '';
    
    // Atualizar elementos de progresso
    elementoPerguntaAtual.textContent = perguntaAtual + 1;
    elementoPontuacao.textContent = pontuacao;
    barraProgresso.style.width = `${((perguntaAtual + 1) / 10) * 100}%`;
    
    // Adicionar opções
    dadosPergunta.opcoes.forEach((opcao, indice) => {
        const elementoOpcao = document.createElement('div');
        elementoOpcao.classList.add('option');
        elementoOpcao.textContent = opcao;
        elementoOpcao.dataset.index = indice;
        elementoOpcao.addEventListener('click', selecionarOpcao);
        elementoOpcao.addEventListener('touchstart', selecionarOpcao);
        elementoOpcoes.appendChild(elementoOpcao);
    });
    
    // Resetar seleção e botão
    opcaoSelecionada = null;
    btnProxima.disabled = true;
}

// Selecionar opção
function selecionarOpcao(e) {
    // Remover seleção anterior
    const opcoes = document.querySelectorAll('.option');
    opcoes.forEach(opcao => {
        opcao.classList.remove('selected');
        opcao.classList.remove('correct');
        opcao.classList.remove('wrong');
    });
    
    // Selecionar nova opção
    e.target.classList.add('selected');
    opcaoSelecionada = parseInt(e.target.dataset.index);
    btnProxima.disabled = false;
    
    // Verificar resposta imediatamente
    const chaveFase = `fase${faseAtual}`;
    const respostaCorreta = quizDados[chaveFase][perguntaAtual].resposta;
    
    if (opcaoSelecionada === respostaCorreta) {
        e.target.classList.add('correct');
    } else {
        e.target.classList.add('wrong');
        // Mostrar a resposta correta
        opcoes[respostaCorreta].classList.add('correct');
    }
}

// Próxima pergunta
function proximaPergunta() {
    if (opcaoSelecionada === null) return;
    
    // Verificar resposta
    const chaveFase = `fase${faseAtual}`;
    const respostaCorreta = quizDados[chaveFase][perguntaAtual].resposta;
    const estaCorreta = opcaoSelecionada === respostaCorreta;
    
    if (estaCorreta) {
        // Pontuação baseada na fase 
        const pontos = faseAtual * 10;
        pontuacao += pontos;
        pontuacoesFases[faseAtual - 1] += pontos;
        elementoPontuacao.textContent = pontuacao;
    }
    
    // Avançar para próxima pergunta
    perguntaAtual++;
    
    if (perguntaAtual < 10) {
        setTimeout(carregarPergunta, 500);
    } else {
        // Próxima fase
        perguntaAtual = 0;
        faseAtual++;
        
        if (faseAtual <= 3) {
            setTimeout(() => {
                atualizarDisplayFase();
                carregarPergunta();
            }, 800);
        } else {
            // Fim do jogo
            setTimeout(mostrarResultados, 800);
        }
    }
}

// Mostrar resultados finais
function mostrarResultados() {
    telaQuiz.classList.remove('active');
    telaResultado.classList.add('active');
    
    elementoPontuacaoFinal.textContent = pontuacao;
    elementoPontuacaoFase1.textContent = pontuacoesFases[0];
    elementoPontuacaoFase2.textContent = pontuacoesFases[1];
    elementoPontuacaoFase3.textContent = pontuacoesFases[2];
    
    // Mensagem de pontuação
    let mensagem = '';
    let nivel = '';
    
    if (pontuacao >= 450) {
        mensagem = "Parabéns, digno dos deuses! Você é um verdadeiro sábio.";
        nivel = "Sábio do Olimpo";
    } else if (pontuacao >= 300) {
        mensagem = "Muito bem, herói! Sua jornada foi honrosa.";
        nivel = "Herói Grego";
    } else if (pontuacao >= 150) {
        mensagem = "Você está no caminho certo, mortal.";
        nivel = "Aprendiz de Oráculo";
    } else {
        mensagem = "Sua jornada apenas começou. Estude mais as lendas!";
        nivel = "Simples Mortal";
    }
    
    elementoMensagem.textContent = mensagem;
    elementoMensagemNivel.textContent = nivel;
}