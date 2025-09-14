document.getElementById("Cash-Out").addEventListener("click" , 
    function (event){
        event.preventDefault();
        const Pin = document.getElementById("pin-number").value;
        const amount = document.getElementById("cashOut-amount").value;
        const convertAmunt = parseFloat(amount);
        const balance = document.getElementById("main-balance").innerText;
        const convertBalance = parseFloat(balance);


        if(amount && Pin){
            if (parseInt(Pin) === 1234) {
                const sum = convertBalance - convertAmunt;
                document.getElementById("main-balance").innerText = sum;
    
            }
            else {
                console.log("Wrong Pin");
            }
        }
        else{
            alert("Enter Amount");
        }

    }
)