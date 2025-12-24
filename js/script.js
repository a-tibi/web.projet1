let mobile_menu_icon = document.getElementById('mobile-menu-icon');
let mobile_menu = document.getElementById('mobile-menu');

mobile_menu_icon.onclick = function(){
    mobile_menu.classList.toggle("mobile-nav");
}