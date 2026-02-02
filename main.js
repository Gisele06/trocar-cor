'use strict'


const botaoTrocarCor = document.getElementById("botao-trocar-cor")
const trocarCorVerde = document.getElementById("botao-verde")
const trocarCorVermelho = document.getElementById("botao-vermelho")


function trocarCor(){
    const corUsuario = document.getElementById("cor-usuario").value
    // document.documentElement.style.setProperty("--color-bg",  corUsuario)

    if(corUsuario == "verde escuro"){
        document.documentElement.style.setProperty("--color-bg",  "#4f784e")
    }else if(corUsuario == "bege"){
        document.documentElement.style.setProperty("--color-bg",  "#f6f3c2")
    }else if(corUsuario == "rosa escuro"){
        document.documentElement.style.setProperty("--color-bg",  "#e7204e")
    }
    
}

function trocarCorVerde(){
    document.documentElement.style.setProperty("--color-bg", "green") 
}

function trocarCorVermelho(){
    document.documentElement.style.setProperty("--color-bg",  "red") 
}

//o listener vê se algum botão foi clicado
botaoTrocarCor.addEventListener('click', trocarCor)
trocarCorVerde.addEventListener('click', trocarCorVerde)
trocarCorVermelho.addEventListener('click',trocarCorVermelho)

