function signup(userName) {
  const users = ["yuva", "arun", "cherry"];
  if (users.includes(userName)) {
    return "User Already Regsistered, Please Login";
  } else {
    users.push(userName);
    return "Signup Sucessfull, Please Login";
  }
}
module.exports = { signup };