// script.js

function calcular(){

    let area = Number(document.getElementById("area").value);
    
    let consumo = Number(document.getElementById("cultura").value);
    
    let dias = Number(document.getElementById("dias").value);
    
    if(area<=0 || dias<=0){
    
    document.getElementById("resultado").innerHTML="Preencha todos os campos.";
    
    return;
    
    }
    
    let total = area*consumo*dias;
    
    let nivel="";
    
    let dica="";
    
    if(total<50000){
    
    nivel="🟢 Baixo";
    
    dica="Excelente consumo de água.";
    
    }
    
    else if(total<150000){
    
    nivel="🟡 Moderado";
    
    dica="Considere irrigação por gotejamento.";
    
    }
    
    else{
    
    nivel="🔴 Alto";
    
    dica="Reduza o desperdício e reutilize água quando possível.";
    
    }
    
    document.getElementById("resultado").innerHTML=
    
    `
    Consumo estimado:<br><br>
    
    <b>${total.toLocaleString()} litros</b>
    
    <br><br>
    
    Classificação: ${nivel}
    
    <br><br>
    
    ${dica}
    
    `;
    
    }
    
    function quiz(correta){
    
    if(correta){
    
    document.getElementById("quizResultado").innerHTML="✅ Resposta correta!";
    
    }
    
    else{
    
    document.getElementById("quizResultado").innerHTML="❌ Resposta incorreta.";
    
    }
    
    }