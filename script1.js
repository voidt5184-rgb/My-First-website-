
let form = document.getElementById("myform");
form.addEventListener("submit" , function (event){

  event.preventDefault();

  let nameInput = document.getElementById("text");
  let name = nameInput.value;
  let ageInput = document.getElementById("age");
  let age = ageInput.value;

  if ( name =="" || age == ""){
    
    let username = prompt("Enter your name , Sir ");
    let userage = prompt("Enter your age , Sir ");

    ageInput.value = userage;
    nameInput.value = username;
    alert(" Hello " + username +" your age is " +  userage );
  }
  else {
    alert(" Hello " + name +" your age is " +  age );
  }
})
