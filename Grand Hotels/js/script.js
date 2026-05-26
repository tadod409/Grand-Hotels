
function calculateTotal() {
    let roomSelect = document.getElementById("roomSelect");
    
    if (!roomSelect) return; 

    let roomPrice = roomSelect.value;
    
    let nightsCount = document.getElementById("nightsCount").value;
    
    if (nightsCount < 1 || isNaN(nightsCount)) {
        alert("Please enter a valid number of nights (minimum 1).");
        return;
    }

    let totalPrice = parseFloat(roomPrice) * parseInt(nightsCount);
    
    document.getElementById("totalPriceResult").innerText = "$" + totalPrice;
}

function processBooking() {
    let roomType = document.getElementById("roomType");
    
    if (!roomType) return; 

    let roomPrice = roomType.value;
    
    let nightsCount = document.getElementById("nights").value;
    
    if (nightsCount < 1 || isNaN(nightsCount)) {
        alert("Please enter a valid number of nights.");
        return;
    }

    let checkInDate = document.getElementById("checkIn").value;
    if (checkInDate === "") {
        alert("Please select a check-in date.");
        return;
    }

    let total = parseFloat(roomPrice) * parseInt(nightsCount);
    
    document.getElementById("finalPrice").innerText = "$" + total;
    
    alert("Success! Your booking has been processed for " + nightsCount + " night(s). The total amount is $" + total + ".");
}