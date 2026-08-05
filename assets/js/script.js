/* ==========================================
   IMPULSA AL
   SCRIPT.JS - VERSÃO 1.1
========================================== */


console.log("Impulsa AL carregada com sucesso!");



// ==========================================
// HEADER AO ROLAR
// ==========================================


const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.12)";


    }else{


        header.style.boxShadow =
        "0 3px 12px rgba(0,0,0,.08)";


    }


});






// ==========================================
// MENU MOBILE
// ==========================================


const menuButton = document.querySelector(".menu-mobile");

const nav = document.querySelector("nav");


if(menuButton){


    menuButton.addEventListener("click",()=>{


        nav.classList.toggle("ativo");


    });


}



// fechar menu ao clicar


const linksMenu = document.querySelectorAll("nav a");


linksMenu.forEach(link=>{


    link.addEventListener("click",()=>{


        nav.classList.remove("ativo");


    });


});







// ==========================================
// ANIMAÇÃO DOS ELEMENTOS
// ==========================================


const elementos = document.querySelectorAll(

".card, .portfolio-item, .depoimento, .numero"

);



function revelar(){


    elementos.forEach(item=>{


        const posicao =
        item.getBoundingClientRect().top;


        if(posicao < window.innerHeight - 80){


            item.style.opacity="1";

            item.style.transform="translateY(0)";


        }


    });


}



elementos.forEach(item=>{


    item.style.opacity="0";

    item.style.transform="translateY(40px)";

    item.style.transition=".7s";


});



window.addEventListener("scroll",revelar);


revelar();








// ==========================================
// CONTADOR
// ==========================================


const numeros =
document.querySelectorAll(".numero h2");



numeros.forEach(numero=>{


    let texto = numero.innerText;


    if(texto.includes("+")){


        let alvo =
        parseInt(texto.replace("+",""));


        let atual=0;



        let contador =
        setInterval(()=>{


            atual++;


            numero.innerText =
            "+"+atual;



            if(atual>=alvo){


                clearInterval(contador);


            }



        },20);



    }



});








// ==========================================
// FORMULÁRIO WHATSAPP
// ==========================================


const formulario =
document.querySelector("#form-contato");



if(formulario){


formulario.addEventListener("submit",(evento)=>{


    evento.preventDefault();



    const nome =
    document.querySelector("#nome").value;


    const empresa =
    document.querySelector("#empresa").value;


    const telefone =
    document.querySelector("#telefone").value;


    const mensagem =
    document.querySelector("#mensagem").value;




    const texto =

`Olá, Impulsa AL!

Meu nome é ${nome}.

Empresa: ${empresa}

Meu WhatsApp: ${telefone}

Mensagem:
${mensagem}`;



    const url =

"https://wa.me/5582996571161?text="
+
encodeURIComponent(texto);



    window.open(url,"_blank");



});



}









// ==========================================
// BOTÃO VOLTAR AO TOPO
// ==========================================


const botaoTopo =
document.querySelector(".topo");



if(botaoTopo){



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){


        botaoTopo.style.display="block";


    }else{


        botaoTopo.style.display="none";


    }



});





botaoTopo.addEventListener("click",()=>{


    window.scrollTo({


        top:0,

        behavior:"smooth"


    });



});



}






// ==========================================
// WHATSAPP ANIMAÇÃO
// ==========================================


const whatsapp =
document.querySelector(".whatsapp");



if(whatsapp){


whatsapp.addEventListener("mouseenter",()=>{


    whatsapp.style.transform="scale(1.15)";


});



whatsapp.addEventListener("mouseleave",()=>{


    whatsapp.style.transform="scale(1)";


});


}