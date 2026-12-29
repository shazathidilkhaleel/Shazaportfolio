
$(document).ready(function() {

    // Smooth welcome animation
    $(".home h2").hide().fadeIn(1200);

    $(".home h3").hide().delay(300).fadeIn(1200);

    $(".home p").hide().delay(500).fadeIn(1200);

    // Navigation hover effect
    $("nav a").hover(
        function() {
            $(this).css("color", "#d4af37");
        },
        function() {
            $(this).css("color", "white");
        }
    );

    // Welcome message
    $(".home-buttons .btn").click(function() {
        console.log("Portfolio page navigation selected");
    });

});
