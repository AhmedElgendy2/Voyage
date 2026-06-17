document
.getElementById("reservationForm")
.addEventListener("submit", function(e){

e.preventDefault();

alert(
"Your reservation request has been received. We will contact you shortly."
);

this.reset();

});