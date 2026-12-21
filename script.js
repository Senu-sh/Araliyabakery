// Add your WhatsApp number here, e.g. "94771234567"
var whatsappNumber = "";

// Show or hide the navigation on small screens
function toggleNav() {
  document.getElementById("nav").classList.toggle("open");
}

function openWhatsApp() {
  if (whatsappNumber === "") {
    alert("Our WhatsApp number is coming soon. Please call 0112 343 0000.");
  } else {
    window.open("https://wa.me/" + whatsappNumber + "?text=Hello Araliya Bakery, I would like to order.");
  }
}
