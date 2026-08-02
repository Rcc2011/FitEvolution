const perguntas = document.querySelectorAll(".faq-question");

perguntas.forEach(function(pergunta){

pergunta.addEventListener("click", function(){

const resposta = this.nextElementSibling;

if(resposta.style.display === "block"){

resposta.style.display = "none";

}else{

resposta.style.display = "block";

}

});

});


