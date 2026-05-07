$(function() {
  // jQueryを記述
  
});
$(function() {
  $(window).scroll(function() {
    $("p").html("Scroll:" + $(window).scrollTop() + "px");
  });
});