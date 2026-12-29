const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const dobError = document.getElementById("dob-error");
const submitError = document.getElementById("submit-error");

let fullName, email, phone, dob, age;

function validateName(){
    fullName = document.getElementById("fullName").value;
    
    if(fullName.length == 0){
        nameError.innerHTML = "Username is required";
        return false;
    }
    if(!/^[A-Za-z]+\s[A-Za-z]+$/.test(fullName)){     //name should contain 2 words separated by one space
        nameError.innerHTML = "Enter your full name";
        return false;
    }
    nameError.innerHTML = "";
    return true;
}



function validateEmail(){
    email = document.getElementById("email").value;
    if(email.length == 0){
        emailError.innerHTML = "Email is required";
        return false;
    }

    emailError.innerHTML = "";
    return true;
}



function validatePhone(){
    phone = document.getElementById("phone").value;
    if(phone.length == 0){
        phoneError.innerHTML = "Phone number is required";
        return false;
    }
    if(phone.length !== 8){
        phoneError.innerHTML = "Phone number should be 8 digits ";
        return false;
    }
    if(!/^[0-9]*$/.test(phone)){
        phoneError.innerHTML = "Phone number should be only digits";
        return false;
    }
    phoneError.innerHTML = "";
    return true;
}



function handleDOB(){
    dob = document.getElementById("dob").value;
    if (!dob) {
        dobError.innerHTML = "Date of birth is required";
        return false;
    }

    let todayString = new Date().toISOString().split("T")[0];
    if(dob > todayString){
        dobError.innerHTML = "Date of birth can't be in the future";
        return false;
    }
    dobError.innerHTML = "";
    calculateAge(dob);
    return true;
}



function calculateAge(dob){
    let birthDate = new Date(dob);
    let today= new Date();
    age = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    if(month < 0 || (month === 0 && today.getDate() < birthDate.getDate())){
        age--;
    }
    document.getElementById("age").value = age;
}






function validateForm(){
    const results = [validateName(), validateEmail(), validatePhone(), handleDOB()];
    if (results.includes(false)) {  
        submitError.style.display='block';
        submitError.innerHTML = "enternal error fix it to complete";
        setTimeout(function(){submitError.style.display='none';},3000);
        return false;
    }
    submitError.innerHTML = "";
    return true;
}


function clearErrors() {
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    phoneError.innerHTML = "";
    dobError.innerHTML = "";
    submitError.innerHTML = "";
}



function submitForm(event){
    if(event)
         event.preventDefault();
    if(!validateForm())
        return;
    //line runs when the user clicks submit, after they have filled everything in:
    let membership = document.querySelector('input[name = "membership"]:checked').value; //depends on what the user checked so its easier than to check each id by getelementbyid
    let selectedInterests = Array.from(
        document.querySelectorAll('input[name="interests"]:checked')
    ).map(item => item.value);
    let section = document.getElementById("books").value;
    let notes = document.getElementById("notes").value;
    
    const member = {
    fullName, email, phone, dob, age,
    membership,
    interests: selectedInterests,
    section, notes
    };
    let members = JSON.parse(localStorage.getItem("members")) || [];
    members.push(member);
    localStorage.setItem("members", JSON.stringify(members));
    alert(`Welcome to our library ${fullName}, we are waiting to your next visit`);
}
