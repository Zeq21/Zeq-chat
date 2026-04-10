const mural = document.getElementById('mural');
const campoTexto = document.getElementById('campo-texto');
const botao = document.getElementById('botao-enviar');

botao.onclick = function(event) {
    event.preventDefault();
    
    const mensagem = campoTexto.value;

    if (mensagem !== "") {
        const novoBalao = document.createElement('p');
        novoBalao.innerText = mensagem;
        
        // Garante que a letra seja preta para aparecer no fundo branco
        novoBalao.style.color = "black";
        novoBalao.style.margin = "10px";
        
        mural.appendChild(novoBalao);
        
        // Limpa a caixinha
        campoTexto.value = "";
    }
};

// O JS agora fica "ouvindo" o que você digita
campoTexto.addEventListener('keypress', function(e) {
    // Se a tecla apertada for o "Enter" (código 13)
    if (e.key === 'Enter') {
        // Ele simula um clique no botão de enviar
        botao.click();
    }
});