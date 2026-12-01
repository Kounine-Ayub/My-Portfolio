$(document).ready(function() {

    // Display current year
    $("#year").text(new Date().getFullYear());

    // Highlight current navigation page
    $("nav a").each(function() {

        if (this.href === window.location.href) {
            $(this).css("color", "#ffd166");
        }

    });

});
