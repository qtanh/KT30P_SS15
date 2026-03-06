let blankSignIn = [];
function showUp(){
    console.log(blankSignIn);
    
}
function clickSignIn(){
    let checkCheck = blankSignIn.find((value)=>{
        return value.email==document.getElementById("email").value;
    })
    if(checkCheck){
        alert("Email is already existed");
    }else if(document.getElementById("email").value==""){
        alert("Email should not be empty");
    } else if(document.getElementById("pass").value == ""){
        alert("Password should not be empty");
    }else if(document.getElementById("rePass").value == ""){
        alert("You should re-enter password too");
    }else if( document.getElementById("pass").value!= document.getElementById("rePass").value){
            alert("Password is not match");
        }else{
            let information = {
                email: document.getElementById("email").value,
                password: document.getElementById("pass").value,
                reenteredpassword: document.getElementById("rePass").value,
            }
            blankSignIn.push(information);

        }
    showUp();
}