const form = document.getElementById('paymentForm');

// Your WhatsApp link
const myWhatsAppLink = "https://wa.me/233531251651";

form.addEventListener('submit', function(e){
  e.preventDefault();

  const phone = document.getElementById('phone').value;
  const amount = document.getElementById('amount').value;

  if(phone && amount){
    // Build the message to send
    const waMessage = `${myWhatsAppLink}?text=Payment%20of%20$${amount}%20from%20${phone}`;

    // Open WhatsApp automatically
    window.open(waMessage, "_blank");

    // Optional: Show a popup confirmation
    alert(`Payment of $${amount} from ${phone} recorded! WhatsApp will open automatically.`);
    
    form.reset();
  } else {
    alert("Please fill in all fields.");
  }
});