// console.log("hello from JS");
// alert();

document.getElementById("login-btn").addEventListener("click", 
    function (event){
        event.preventDefault();
        const AccountNumber =document.getElementById("account-number").value;
        const Pin =document.getElementById("pin-number").value;

        
        if(AccountNumber.length===11){
            if(parseInt(Pin)===1234){
                // console.log("Great");
                window.location.href="./main.html";
            }
            else{
                console.log("Wrong Pin");
            }
        }
        else{
            console.log("InValid Account");
        }

})