let cardContainer = document.querySelector(".card-container")
let buscarContent = document.querySelector("#input")
let dados = [];

async function iniciarBusca(){

let resposta = await fetch("data.json");
    dados = await resposta.json()


        let dadosConvertidos = dados.filter(dado =>
            dado.nome.toLowerCase().includes(buscarContent.value) ||
            dado.descricao.toLowerCase().includes(buscarContent.value)
        )


       renderizarCards(dadosConvertidos) 
    

}

function renderizarCards(dados){

cardContainer.innerHTML = ""
    for(let dado of dados){
        
        let article = document.createElement("article")
        article.classList.add("card")

        article.innerHTML = ` <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}">Saiba mais</a>`
            cardContainer.appendChild(article)
    }
}