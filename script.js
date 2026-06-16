function bookSlot(slot){

    if(slot.classList.contains("booked")){
        alert("This slot is already booked!");
        return;
    }

    slot.classList.add("booked");

    document.getElementById("message").innerHTML =
    "✅ Booking Confirmed for " + slot.innerHTML;
}