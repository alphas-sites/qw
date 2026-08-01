// =================================
// CLIENTE FÁCIL - ORÇAMENTO
// =================================


let itensOrcamento = [];

let totalOrcamento = 0;



// =================================
// ADICIONAR ITEM NO ORÇAMENTO
// =================================


function adicionarItemOrcamento(){


    const descricao =

    document.getElementById("descricaoOrcamento").value;



    const valor = Number(

        document.getElementById("valorOrcamento").value

    );



    if(descricao === "" || valor <= 0){


        alert("Preencha descrição e valor!");


        return;


    }



    itensOrcamento.push({


        descricao: descricao,


        valor: valor


    });



    atualizarOrcamento();



    document.getElementById("descricaoOrcamento").value = "";


    document.getElementById("valorOrcamento").value = "";



}




// =================================
// ATUALIZAR LISTA E TOTAL
// =================================


function atualizarOrcamento(){


    const lista =

    document.getElementById("listaOrcamentos");



    lista.innerHTML = "";



    totalOrcamento = 0;




    itensOrcamento.forEach(item => {



        totalOrcamento += item.valor;




        const li =

        document.createElement("li");



        li.innerHTML =


        `${item.descricao} - R$ ${item.valor.toFixed(2)}`;



        lista.appendChild(li);



    });




    const total =

    document.createElement("h3");



    total.innerHTML =


    `Total: R$ ${totalOrcamento.toFixed(2)}`;



    lista.appendChild(total);



}// =================================
// SALVAR ORÇAMENTO
// =================================


function salvarOrcamento(){


    const cliente =

    document.getElementById("clienteOrcamento").value;



    if(cliente === ""){


        alert("Digite o nome do cliente!");


        return;


    }



    if(itensOrcamento.length === 0){


        alert("Adicione pelo menos um item!");


        return;


    }





    const orcamento = {


        cliente: cliente,


        itens: itensOrcamento,


        total: totalOrcamento,


        data: new Date().toLocaleDateString()


    };





    let orcamentos =


    JSON.parse(localStorage.getItem("orcamentos")) || [];





    orcamentos.push(orcamento);





    localStorage.setItem(

        "orcamentos",

        JSON.stringify(orcamentos)

    );





    alert("Orçamento criado com sucesso!");





}





// =================================
// GERAR PDF PROFISSIONAL
// =================================


function gerarPDF(){


    const { jsPDF } = window.jspdf;



    const pdf = new jsPDF();




    let empresa = JSON.parse(

        localStorage.getItem("configuracoesEmpresa")

    ) || {};




    const cliente =


    document.getElementById("clienteOrcamento").value;




    const logo =


    localStorage.getItem("logoEmpresa");






    function montarPDF(){





        if(logo){


            pdf.addImage(

                logo,

                "PNG",

                20,

                10,

                35,

                35

            );


        }






        pdf.setFontSize(16);



        pdf.text(

            empresa.nome || "Minha Empresa",

            65,

            25

        );






        pdf.setFontSize(10);



        pdf.text(

            "Telefone: " + (empresa.telefone || ""),

            65,

            33

        );




        pdf.text(

            "Email: " + (empresa.email || ""),

            65,

            40

        );




        pdf.text(

            "Endereço: " + (empresa.endereco || ""),

            65,

            47

        );






        pdf.line(

            20,

            55,

            190,

            55

        );





        pdf.setFontSize(14);



        pdf.text(

            "ORÇAMENTO DE SERVIÇO",

            20,

            70

        );






        pdf.setFontSize(11);



        pdf.text(

            "Cliente: " + cliente,

            20,

            85

        );





        let y = 105;



        pdf.text(

            "Serviços:",

            20,

            y

        );



        y += 10;





        itensOrcamento.forEach(item => {



            pdf.text(

                item.descricao +

                " - R$ " +

                item.valor.toFixed(2),

                20,

                y

            );



            y += 10;



        });





        pdf.line(

            20,

            y,

            190,

            y

        );





        pdf.text(

            "Total: R$ " +

            totalOrcamento.toFixed(2),

            20,

            y + 15

        );        pdf.text(

            "Obrigado pela preferência!",

            20,

            y + 35

        );




        pdf.save(

            "orcamento-cliente-facil.pdf"

        );



    }




    // Aguarda a logo carregar

    if(logo){


        let imagem = new Image();



        imagem.src = logo;



        imagem.onload = montarPDF;



    }else{


        montarPDF();


    }



}





// =================================
// ENVIAR WHATSAPP
// =================================


function enviarWhatsApp(){



    const cliente =


    document.getElementById("clienteOrcamento").value;





    let empresa = JSON.parse(

        localStorage.getItem("configuracoesEmpresa")

    ) || {};





    let mensagem =



    `*${empresa.nome || "Cliente Fácil"}*%0A`;



    mensagem +=



    `Olá ${cliente}, segue seu orçamento:%0A%0A`;







    itensOrcamento.forEach(item => {



        mensagem +=



        `${item.descricao} - R$ ${item.valor.toFixed(2)}%0A`;



    });







    mensagem +=



    `%0A*Total: R$ ${totalOrcamento.toFixed(2)}*`;






    if(empresa.telefone){



        mensagem +=



        `%0A%0AContato: ${empresa.telefone}`;



    }







    window.open(


        "https://wa.me/?text=" + mensagem,


        "_blank"


    );



}
