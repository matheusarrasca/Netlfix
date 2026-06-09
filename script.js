const botoes = document.querySelectorAll('.acc-btn');

botoes.forEach(function(botao){
    botao.addEventListener('click', function(){
    const conteudo = botao.nextElementSibling;
    const estaAberto = conteudo.classList.contains('open');

    document.querySelectorAll('.acc-content').forEach(function(c){
        c.classList.remove('open');
    });

    document.querySelectorAll('.acc-btn').forEach(function(b) {
        b.classList.remove('open');
});

if(!estaAberto){
    conteudo.classList.add('open')
    botao.classList.add('open')
}
});
});
