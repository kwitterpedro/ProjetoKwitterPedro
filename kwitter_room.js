const firebaseConfig = {
 apiKey: "AIzaSyAj-GOyoBUK4KjXCtljlPPxdWZp8Atul6U",
  authDomain: "kwitter-pedro.firebaseapp.com",
  databaseURL: "https://kwitter-pedro-default-rtdb.firebaseio.com",
  projectId: "kwitter-pedro",
  storageBucket: "kwitter-pedro.firebasestorage.app",
  messagingSenderId: "592471645247",
  appId: "1:592471645247:web:47a7ccc8c4603337a0ac8a"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

user_name = localStorage.getItem("user_name");

document.getElementById("user_name").innerHTML = "Bem-Vindo(a)" + user_name +"!";

//função para criar a sala do firebase
function addRoom()
{
 room_name = document.getElementById("room_name").value;
 
 firebase.database().ref("/").child(room_name).update({
 purpose : "adiciona-do nome da sala"   
 });

 localStorage.setItem("room_name", room_name);

 window.location = "kwitter_page.html";
} 

function getData() {
  firebase.database().ref("/").on('value', function (snapshot) {
    document.getElementById("output").innerHTML = ""; snapshot.forEach(function (childSnapshot) {
      childKey = childSnapshot.key;
      Room_names = childKey;
      console.log("Nome da Sala - " + Room_names);
      row = "<div class='room_name' id=" + Room_names + " onclick='redirectToRoomName(this.id)' >#" + Room_names + "</div><hr>";
      document.getElementById("output").innerHTML += row;
    });
  });

}

getData()

//função que redireciona o usuário para sala escolhida

function redirectToRoomName(name)
{
  console.log(name)
  localStorage.setItem("Room_name", name);
  window.location = 'kwitter_page.html'
}

function logout(){
localStorage.removeItem("user_name");
localStorage.removeItem("room_name");
window.location = "index.html";
}