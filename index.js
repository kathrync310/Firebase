// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
    import { 
        getDatabase,
        ref,
        child,
        get,
        push,
        set,
        onValue,
        serverTimestamp,
     } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAdM1JO4uP_r8UqmYQpqycnhyX45GZQ9s4",
    authDomain: "fir-36838.firebaseapp.com",
    projectId: "fir-36838",
    storageBucket: "fir-36838.firebasestorage.app",
    messagingSenderId: "857808797960",
    appId: "1:857808797960:web:e8383c00759ec3af2e2cbd"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase();

  const comments = ref(database, '/comments');

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {
      
        const chat = document.getElementById('chat');

        chat. replaceChildren();

        snapshot.forEach((childSnapshot) => {

            const childkey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log (childData.name);

            chat.innerHTML += `<li>
                ${childData.name} : ${childData.comment}
            </li>`;

        });

    }

)

const add = document.getElementById("add");

add.addEventListener("click", function() {

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    const newMessage = push(comments);
    
    set(newMessage, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    })

});
         

