let users = [];

module.exports = {
  findByEmail: (email) => users.find(u => u.email === email),

  addUser: (user) => {
    users.push(user);
    return user;
  }
};