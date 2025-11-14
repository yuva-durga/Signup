function signup(userName) {
  const users = ["yuva", "arun", "cherry"];
  if (users.includes(userName)) {
    return "User Already Regsistered, Please Login";
  } else {
    users.push(userName);
    return "Signup Sucessfull, Please Login";
  }
}


function login(userName, password) {
  const users = ["alice", "bob", "charlie"];
  if (!users.includes(userName)) {
    return "User Not Found, Please Signup";
  }
  if (password === "Emp@123") {
    return "Login Sucessfull...";
  } else {
    return "Wrong Password....";
  }

module.exports = { signup,login };