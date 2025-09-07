let randomUser;
let userInfo = {};

//id, full name , email, phone, street, city, state, country

fetch("https://randomuser.me/api")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    randomUser = data.results[0];

    // Populate userInfo object with user information
    userInfo.id = randomUser.id;
    userInfo.fullName = randomUser.name.first + " " + randomUser.name.last;
    userInfo.email = randomUser.email;
    userInfo.phone = randomUser.phone;
    userInfo.street =
      randomUser.location.street.number + " " + randomUser.location.street.name;
    userInfo.city = randomUser.location.city;
    userInfo.state = randomUser.location.state;
    userInfo.country = randomUser.location.country;

    console.log(userInfo);
  });

// fetch("https://randomuser.me/api")
//   .then((response) => {
//     return response.json();
//   })
//   .then((data) => {
//     randomUser = data.results[0];
//     console.log("Id: ", randomUser.id);
//     console.log("Full Name:", randomUser.name.first, randomUser.name.last);
//     console.log("Email: ", randomUser.email);
//     console.log("Phone: ", randomUser.phone);
//     console.log(
//       "Street: ",
//       randomUser.location.street.number,
//       randomUser.location.street.name
//     );
//     console.log("City:", randomUser.location.city);
//     console.log("State:", randomUser.location.state);
//     console.log("Country:", randomUser.location.country);
//   });

