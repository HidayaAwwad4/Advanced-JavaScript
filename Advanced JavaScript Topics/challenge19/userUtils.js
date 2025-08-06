import { users } from './userData.js';

export function getUserById(id) {
  return users.find(user => user.id === id);
}

export function listUserNames() {
  return users.map(user => user.name);
}
