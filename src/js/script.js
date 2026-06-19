//  Começa index.html: Código do botão da página de entrada
function entrar() {
    localStorage.setItem("musica", "ligada"); // Cria uma caixa de memória no navegador.
    window.location.href = "home.html";
}

// Começa "cartas.html":
    const cartas = [
// Cria uma lista, no caso, uma coleção de cartas.

            { nome: "O Louco",
            imagem: "src/img/carta.louco.jpg",
            descricao: "Representa novos começos, liberdade e aventura.",
            arcanoPessoal: "Você é uma pessoa de espírito livre, que está sempre em busca de novas experiências e de descobrir novos caminhos."
           },

          { nome: "O Mago",
            imagem: "src/img/carta.mago.jpg",
            descricao: "Representa ação, habilidade e manifestação.",
            arcanoPessoal: "Você possui grande capacidade de transformar ideias em realidade. Sua missão é reconhecer seus talentos, agir com confiança e usar sua criatividade com sabedoria."
        },

         {  nome: "A Sacerdotisa",
            imagem: "src/img/carta.sacerdotisa.jpg",
            descricao: "Representa intuição, sabedoria interior, mistério e conhecimento oculto.",
            arcanoPessoal: "Sua essência está ligada à intuição, ao conhecimento interior e à observação. Seu caminho envolve aprender a ouvir sua voz interior e confiar na sua sabedoria."
         },

          { nome: "A Imperatriz",
            imagem: "src/img/carta.imperatriz.jpg",
            descricao: "Representa abundância, fertilidade, criatividade e conexão com a natureza.",
            arcanoPessoal: "Você carrega uma energia de criação, cuidado e abundância. Sua missão é expressar seus sentimentos, cultivar seus sonhos e valorizar a beleza ao seu redor."
         },

          { nome: "O Imperador",
            imagem: "src/img/carta.imperador.jpg",
            descricao: "Representa liderança, estabilidade, autoridade e estrutura",
            arcanoPessoal: "Você possui uma natureza de liderança e grande força para construir seu próprio caminho. Seu desafio é encontrar equilíbrio entre controle, disciplina e flexibilidade."
         },

          { nome: "O Papa",
            imagem: "src/img/carta.papa.jpg",
            descricao: "Representa tradição, aprendizado, espiritualidade e orientação",
            arcanoPessoal: "Você possui uma natureza de liderança e grande força para construir seu próprio caminho. Seu desafio é encontrar equilíbrio entre controle, disciplina e flexibilidade."
         },

          { nome: "Os Enamorados",
            imagem: "src/img/carta.enamorados.jpg",
            descricao: "Representa escolhas importantes, relacionamentos e harmonia",
            arcanoPessoal: "Sua vida é marcada por escolhas importantes e pela busca de harmonia nas relações. Sua maior lição é aprender a escolher aquilo que realmente faz seu coração florescer."
         },

          { nome: "O Carro",
            imagem: "src/img/carta.carro.jpg",
            descricao: "Representa determinação, conquista, foco e avanço.",
            arcanoPessoal:  "Você possui uma grande determinação e capacidade de superar obstáculos. Seu caminho é avançar com confiança, mantendo o equilíbrio entre ambição e autocontrole."
         },

          { nome: "A Justiça",
            imagem: "src/img/carta.justica.jpg",
            descricao: "Representa equilíbrio, verdade, responsabilidade e consequências.",
            arcanoPessoal: "Sua jornada envolve verdade, responsabilidade e equilíbrio. Você aprende a crescer através das consequências de suas escolhas e da busca pela honestidade."
         },

          { nome: "O Eremita",
            imagem: "src/img/carta.eremita.jpg",
            descricao: "Representa reflexão, autoconhecimento e busca pela sabedoria.",
            arcanoPessoal:  "Você possui uma natureza reflexiva e profunda. Seu crescimento acontece quando encontra respostas dentro de si e transforma suas experiências em sabedoria."
         },

          { nome: "A Roda da Fortuna",
            imagem: "src/img/carta.roda.jpg",
            descricao: "Representa mudanças, ciclos da vida, destino e oportunidades.",
            arcanoPessoal: "Sua vida é marcada por ciclos, mudanças e oportunidades inesperadas. Seu aprendizado está em aceitar as transformações e aproveitar os novos caminhos que surgem."
         },

          { nome: "A Força",
            imagem: "src/img/carta.forca.jpg",
            descricao: "Representa coragem, autocontrole, confiança e força interior.",
            arcanoPessoal: "Você possui uma força interior muito maior do que imagina. Seu caminho envolve dominar seus medos, agir com coragem e demonstrar compaixão consigo e com os outros."
         },

          { nome: "O Pendurado",
            imagem: "src/img/carta.pendurado.jpg",
            descricao: "Representa pausa, sacrifício, novas perspectivas e reflexão.",
            arcanoPessoal: "Sua jornada pede novos olhares, paciência e capacidade de se adaptar. Muitas vezes, suas maiores evoluções acontecem nos momentos de pausa e reflexão."
         },

          { nome: "A Morte",
            imagem: "src/img/carta.morte.jpg",
            descricao: "Representa transformação, encerramentos e novos começos.",
            arcanoPessoal: "Você é uma pessoa de grandes transformações. Sua missão é aprender a desapegar do que terminou para permitir o nascimento de novas versões de si mesmo."
         },

          { nome: "A Temperança",
            imagem: "src/img/carta.temperanca.jpg",
            descricao: "Representa equilíbrio, moderação, paciência e harmonia.",
            arcanoPessoal: "Você carrega a energia do equilíbrio, da cura e da harmonia. Seu caminho é encontrar o ponto certo entre razão e emoção, dando tempo para cada processo."
         },

          { nome: "O Diabo",
            imagem: "src/img/carta.diabo.jpg",
            descricao: "Representa tentações, excessos, dependências e ilusões.",
            arcanoPessoal: "Seu maior desafio está em reconhecer suas próprias prisões e desejos. Sua evolução acontece quando conquista liberdade através da consciência e do autocontrole."
         },

          { nome: "A Torre",
            imagem: "src/img/carta.torre.jpg",
            descricao: "Representa mudanças repentinas, quebra de estruturas e revelações.",
            arcanoPessoal: "Sua vida pode ser marcada por mudanças inesperadas que trazem crescimento. Sua missão é reconstruir-se com mais verdade sempre que antigas estruturas caírem."
         },

          { nome: "A Estrela",
            imagem: "src/img/carta.estrela.jpg",
            descricao: "Representa esperança, inspiração, renovação e fé",
            arcanoPessoal: "Você possui uma energia de esperança, inspiração e renovação. Seu caminho é manter a fé em seus sonhos e usar sua luz para inspirar outras pessoas."
         },

          { nome: "A Lua",
            imagem: "src/img/carta.lua.jpg",
            descricao: "Representa intuição, sonhos, incertezas e o mundo subconsciente.",
            arcanoPessoal: "Sua essência está conectada à sensibilidade, aos sonhos e à imaginação. Seu desafio é confiar na intuição sem se perder em medos ou ilusões."
         },

          { nome: "O Sol",
            imagem: "src/img/carta.sol.jpg",
            descricao: "Representa sucesso, alegria, vitalidade e clareza.",
            arcanoPessoal: "Você traz uma energia de alegria, vitalidade e clareza. Sua missão é compartilhar sua luz, celebrar suas conquistas e enxergar o lado positivo da vida."
         },
 
          { nome: "O Julgamento",
            imagem: "src/img/carta.julgamento.jpg",
            descricao: "Representa despertar, renovação, aprendizado e evolução.",
            arcanoPessoal: "Seu caminho é de despertar, crescimento e renovação. Você possui a capacidade de aprender com o passado e se transformar em uma versão mais consciente de si."
         },

          { nome: "O Mundo",
            imagem: "src/img/carta.mundo.jpg",
            descricao: "Representa realização, conclusão de ciclos e plenitude.",
            arcanoPessoal: "Você carrega a energia da realização e da conclusão de ciclos. Sua missão é reconhecer sua própria evolução e compreender que cada experiência teve um propósito."
         },
];

const botaoProxima = document.getElementById("proxima");
const botaoAnterior = document.getElementById("anterior");
//  Cria uma constante de valor fixo que lê o HTML como um documento e procura um 
// elemento pelo ID, no caso o botão "proxima" e "anterior".

if (botaoProxima && botaoAnterior) {
// Cria uma condição que diz que caso haja o botão "próxima" e 
// "anterior" ele executa a função.

    let indiceAtual = 0;
// Cria uma váriavel que pode mudar e que diz que a posição da primeira
//  carta da lista é 0.

    const somCarta = document.getElementById("som-carta");
    const imagemCarta = document.getElementById("imagem-carta");
    const nomeCarta = document.getElementById("nome-carta");
    const descricaoCarta = document.getElementById("descricao-carta");
// Cada váriavel procura seu respectivo ID no HTML e guarda esse elemento.    

     function mostrarCarta() {

// Som da carta:
    if (somCarta) { // Verifica se o áudio existe na carta.
        somCarta.currentTime = 0; // Faz o áudio voltar para o segundo zero.
        somCarta.play(); // Toca o som da carta.
    }

        imagemCarta.classList.add("virando");  // Adiciona a classe "virando"
        //  à imagem da carta, Iniciando a animação criada no CSS.
    
        imagemCarta.src = cartas[indiceAtual].imagem;
        nomeCarta.textContent = cartas[indiceAtual].nome;
        descricaoCarta.textContent = cartas[indiceAtual].descricao;

                setTimeout(() => { // Executa o código depois de um tempo.
        imagemCarta.classList.remove("virando"); // Remove a classe "virando"
        //  para que o movimento aconteça de novo no proxímo clique.
                }, 600); // O tempo de execução em milissegundos
    }
// Cria uma função qua atualiza a imagem, o nome e a descrição da carta atual.

      mostrarCarta();
// Comando que executa a função.  

// Cálculo arcanos pessoais:
      botaoProxima.addEventListener("click", function () {

         indiceAtual++;
        if (indiceAtual >= cartas.length) {
            indiceAtual = 0;
        }
// Aqui diz que quando o botão for clicado, o operador vai somar 1,
// ou seja, vai mudar de carta. Obs: o "cartas.length" conta quantos 
// itens tem na lista.

       mostrarCarta();
//  Atualiza a tela.       
    });

        botaoAnterior.addEventListener("click", function () {
        indiceAtual--;

        if (indiceAtual < 0) {
            indiceAtual = cartas.length - 1;
        }

        mostrarCarta();
    });
}
//  Aqui a função subtrai, ou seja, volta uma carta quando o botao
//  "anterior" é clicado. Obs: Se estiver na primeira carta e esse
//  botão for clicado, vai voltar para a última carta da lista.

// Começa código do "arcanos.html": código do cálculo de datas.
const botaoCalcular = document.getElementById("calcularArcano");

if (botaoCalcular) {

    const somArcano= document.getElementById("som-arcano");
    const inputData = document.getElementById("dataNascimento");
    const nomeArcano = document.getElementById("nome-arcano");
    const imagemArcano = document.getElementById("imagem-arcano");
    const descricaoArcano = document.getElementById("descricao-Arcano");

    botaoCalcular.addEventListener("click", function() { // Fazer a função 
    // começar com o clique.

      if (somArcano) {
        somArcano.currentTime = 0;
        somArcano.play();
    }

        const data = inputData.value; // "value" = valor. Aqui cria uma constante 
    // que armazena o valor digitado no calendário.

    if (!data) { // Impede que dê algum erro se a pessoa apertar o botão
       return;} // sem ter colocado a data. O "return" faz com que o código pa

   const numeros = data.replaceAll("-", ""); // "replaceAll" = significa 
   // substituir tudo. Ele pega a data e tira todos os traços entre os números.

   let soma = 0; // Aqui é uma variável que começa em 0 que vai armazenando o total.

for (let i = 0; i < numeros.length; i++) { // Cria a variável "i" que é um
    
    soma += Number(numeros[i]); // O "i" passa por cada posição da data, pega um dígito
    //  por vez, o "Number()"" transforma esse dígito em número, e o "soma" 
    // vai somando esse valor ao total que já tinha. Isso se repete até o "i"
    //  passar pelos 8 dígitos da data.
   }

    const resultado = soma % 22;
    const carta = cartas[resultado];

    nomeArcano.textContent = carta.nome;
    imagemArcano.src = carta.imagem;
    descricaoArcano.textContent = carta.arcanoPessoal;
    }); 
   }

   const musica = document.getElementById("musica"); // Procura o áudio no html.

if (musica && localStorage.getItem("musica") === "ligada") { // Se a música estiver ligada...
    musica.play(); // Ela toca.
}
    