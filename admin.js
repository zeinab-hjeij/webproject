let btn = document.getElementById("btn");
btn.addEventListener("click", validateLogin);
const tureemail = "ayazorkot06@gmail.com";
const trueusername = "aya zorkot";
const truepassword = "1945";

function validateLogin(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const username = document.getElementById("email").value;

  if (
    ((email !== tureemail && username == trueusername) ||
      (email == tureemail && username !== trueusername)) &&
    password === truepassword
  ) {
    let members = JSON.parse(localStorage.getItem("members")) || [];
    if (members.length == 0) {
      document.getElementById("info").innerHTML = "there is no users yet";
    }
    for (let i = 0; i < members.length; i++) {
      document.getElementById("info").innerHTML += `
  <form>
    <label>Name:</label><br>
    <p>${members[i].fullName}</p><br><br>

    <label>Email:</label><br>
<p>${members[i].email}</p><br>

    <label>Phone:</label><br>
    <p>${members[i].phone}</p><br>

    <label>Date of birth:</label><br>
   <p>${members[i].dob}</p><br>

    <label>Age:</label><br>
    <p>${members[i].age}</p><br>

    <label>Membership:</label><br>
   <p>${members[i].membership} </p><br>

    <label>Interests:</label><br>
    <p>${members[i].interests.join(", ")}</p><br>
  </form>
  <hr>
`;
    }
    if (email !== tureemail && username !== trueusername) {
      document.getElementById("error").innerHTML = "Username or email is wrong";
    }
  } else {
    alert("access denied");
  }
}
