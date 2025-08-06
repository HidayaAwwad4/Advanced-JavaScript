import { fetchUsers } from './api.js';
fetchUsers()
  .then(users => {
    console.log("Fetched Users:");
    users.forEach(user => {
      console.log(`${user.name} - ${user.email}`);
    });
  })
  .catch(error => {
    console.error("Error fetching users:", error.message);
  });
