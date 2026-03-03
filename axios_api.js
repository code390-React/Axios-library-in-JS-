//GET

import axios from "axios";

axios.get("https://jsonplaceholder.typicode.com/users")
  .then(res => console.log(res.data))
  .catch(err => console.log(err));

  /////////////////////////////////////////////////////////////////////////////////////////

  //POST

  axios.post("https://jsonplaceholder.typicode.com/users", {
  name: "Rahul",
  age: 25
})
.then(res => console.log(res.data))
.catch(err => console.log(err));

//👉 No need for JSON.stringify()
//Axios does it automatically 👍

//////////////////////////////////////////////////////////////////////////////////////////////

//PUT

axios.put("https://jsonplaceholder.typicode.com/users/1", {
  name: "Rahul Updated",
  age: 26
})
.then(res => console.log(res.data));

//////////////////////////////////////////////////////////////////////////////////////////

//PATCh

axios.patch("https://jsonplaceholder.typicode.com/users/1", {
  age: 27
})
.then(res => console.log(res.data));

/////////////////////////////////////////////////////////////////////////////////////////

//DELETE

axios.delete("https://jsonplaceholder.typicode.com/users/1")
  .then(res => console.log("Deleted"));