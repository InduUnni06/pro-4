const button = document.getElementById("loadBtn");
const output = document.getElementById("output");

function fetchUserData(){

  return new Promise((resolve, reject) => {

    output.innerHTML = "Loading user data...";

    setTimeout(() => {

      const success = true;

      if(success){

        const user = {
          name: "Indu",
          age: 20,
          city: "Ernakulam"
        };

        resolve(user);

      }else{

        reject("Failed to fetch data");

      }

    }, 2000);

  });

}

button.addEventListener("click", () => {

  fetchUserData()
    .then((user) => {

      output.innerHTML = `
        <h3>User Data</h3>
        <p>Name: ${user.name}</p>
        <p>Age: ${user.age}</p>
        <p>City: ${user.city}</p>
      `;

    })

    .catch((error) => {

      output.innerHTML = error;

    });

});