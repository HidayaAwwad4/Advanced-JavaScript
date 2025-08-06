import greet, { getUser, isLoggedIn } from './userUtils.js';

const user = getUser();
console.log(greet(user.name)); 
console.log("Is Logged In?", isLoggedIn());  
