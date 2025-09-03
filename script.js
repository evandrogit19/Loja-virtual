$(document).ready(function(){
  // Botão adicionar ao carrinho
  $(".add-carrinho").click(function(){
    const produto = $(this).siblings("h3").text();
    alert(produto + " foi adicionado ao carrinho!");
  });

  // Scroll suave para as seções
  $("a[href^='#']").on("click", function(e) {
    e.preventDefault();
    const target = $(this.getAttribute("href"));
    if (target.length) {
      $("html, body").animate({
        scrollTop: target.offset().top - 60 // -60px para compensar a navbar fixa
      }, 600); // 600ms de duração
    }
  });
});
