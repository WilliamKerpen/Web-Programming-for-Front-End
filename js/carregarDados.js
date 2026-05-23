/**************
 * Trabalho para Criar um site de desenhos dos anos 90' consultando uma API
 * Aluno: William Kerpen RA 2903
 * CURSO: ADS - Uni FECAF
 * API:  https://www.dragonball-api.com/api
 * 
 */

//Global
//const URL = 'https://www.dragonball-api.com/api'

//funcao para criar o card Persobagens
/**
 *  *         <!--    <div class="cards-container">

                <div class="card">
                    <h2>Goku Criança</h2>

                    <figure>
                        <img class="card-img" src="./img/dbz-pequeno.png">
                    </figure>

                    <div class="info-personagem">
                        <p>
                            <span>Mundo: </span>
                            <span class="planeta">Terra</span>
                        </p>

                        <p>
                            <span>Ki: </span>
                            <span class="ki">6.000</span>
                        </p>
                    </div>
                </div>
                
            </div>
*/
const setCreateCard = (personagem)=>{

    let divCardsContainer = document.getElementsByClassName('cards-container')[0]

    //cria Elementos no html
    let divCard = document.createElement('div')
    let h2Text = document.createElement('h2')
    let figure = document.createElement('figure')
    let imgPersonagen = document.createElement('img')
    let divInfoPersonagem = document.createElement('div')
    let p1 = document.createElement('p')
    let spanMundo = document.createElement('span')
    let spanPlaneta =document.createElement('span')
    let p2 = document.createElement('p')
    let spanKi = document.createElement('span')
    let spanValorKi =document.createElement('span') 

    //textos do html
    h2Text.innerText = personagem.name
    spanMundo.innerText ='Raça:'
    spanPlaneta.innerText = personagem.race
    spanKi.innerText='KI:'
    spanValorKi.innerText= personagem.ki

    //atribui Atributo aos elementos
    divCard.setAttribute('class', 'card')
    imgPersonagen.setAttribute('class','card-img')
    imgPersonagen.setAttribute('src', personagem.image)
     // imagem alternativa caso dê erro
    imgPersonagen.onerror = function () {
        this.src = './img/sem-foto.png'
    }
    divInfoPersonagem.setAttribute('class','info-personagem')
    spanPlaneta.setAttribute('class','planeta')
    spanValorKi.setAttribute('class','ki')
   

    // adiciona a div criada como filho do DOM 
    divCardsContainer.appendChild(divCard)
    divCard.appendChild(h2Text)
    divCard.appendChild(figure)
    figure.appendChild(imgPersonagen)
    divCard.appendChild(divInfoPersonagem)
    divInfoPersonagem.appendChild(p1)
    p1.appendChild(spanMundo)
    p1.appendChild(spanPlaneta)
    divInfoPersonagem.appendChild(p2)
    p2.appendChild(spanKi)
    p2.appendChild(spanValorKi)

    //Abrir o Modal

    divCard.addEventListener("click", () => {
        openModal(personagem)
    });

    //Funcao que chama o modal
    const modal = document.getElementById('modal')

    const modalImg = document.getElementById('modalImg')
    const modalName = document.getElementById('modalName')
    const modalKi = document.getElementById('modalKi')
    const modalRace = document.getElementById('modalRace')
    const modalDescriprion = document.getElementById('modalDescriprion')


    const closeModal = document.getElementById("closeModal");

    function openModal(personagem) {

        modalImg.src = personagem.image;
        modalName.innerText = personagem.name;
        modalKi.innerText = personagem.ki;
        modalRace.innerText = personagem.race;
        modalDescriprion.innerText = personagem.description

        modal.classList.remove("hidden");
    }

    closeModal.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
    
}

//funcao para criar o card do mundo Nao UTILIZAVEL; API NAO TEM OS MUNDOS COMO EU IMAGINAVA

/**
 * 
            <!--<div class="cards-container-mundo">

                <div class="card-mundo">
                    <h2>Terra</h2>
                    <figure>
                        <img class="img-mundo" src="./img/dbz-pequeno.png">
                    </figure>

                </div>
            </div>


const setCreateCardMundo = ()=>{
    let divCardsContainerMundo = document.getElementsByClassName('cards-container-mundo')[0]

    //cria Elementos no html    
    let divCardMundo = document.createElement('div')
    let h2Mundo = document.createElement('h2')
    let figureMundo = document.createElement('figure')
    let imgMundo = document.createElement('img')
    
    
    //textos do html
    h2Mundo.innerText = 'TERRA'


    //atribui Atributo aos elementos
    divCardMundo.setAttribute('class','card-mundo')
    imgMundo.setAttribute('class','img-mundo')
    imgMundo.setAttribute('src','./img/sem-foto.png')
    // imagem alternativa caso dê erro
    imgMundo.onerror = function () {
        this.src = './img/sem-foto.png'
    }

    // adiciona a div criada como filho do DOM 
    divCardsContainerMundo.appendChild(divCardMundo)
    divCardMundo.appendChild(h2Mundo)
    divCardMundo.appendChild(figureMundo)
    figureMundo.appendChild(imgMundo)
}
 */

//Funcao para chamar os dados da API
const getDadosPersonagensAPI = async () => {

    let allCharacters = []

    let page = 1
    let totalPages = 1

    //contar as paginas

    while (page <= totalPages) {

        let url = `https://dragonball-api.com/api/characters?page=${page}`

        let response = await fetch(url)
        let dados = await response.json()

        // junta os personagens
        allCharacters = allCharacters.concat(dados.items)

        totalPages = dados.meta.totalPages
        page++
    }

    // agora sim cria os cards
    allCharacters.forEach(personagem => {
        setCreateCard(personagem)
    })
}




//carrega o card na tela no momento de carregar a tela
window.addEventListener('load', function(){

    getDadosPersonagensAPI()

})


// Funcao para busca
const inputSearch = document.getElementById('searchInput');
const msgNaoEncontrado = document.getElementById('msgNaoEncontrado');

btnBuscar.addEventListener("click", () => {

    const termo = inputSearch.value.toLowerCase().trim(); //deixar minusco e retirar espacos
    const cards = document.querySelectorAll(".card");

    let encontrados = 0;

    cards.forEach(card => {
        const nome = card.querySelector("h2").textContent.toLowerCase();
        //buscar em qualquer parte do nome
        if (nome.includes(termo)) { 
            card.style.display = "block";
            encontrados++;
        } else {
            card.style.display = "none";
        }
    });

    // mostra mensagem se nada for encontrado
    if (encontrados === 0) {
        msgNaoEncontrado.style.display = "block";
    } else {
        msgNaoEncontrado.style.display = "none";
    }
});


