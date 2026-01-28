const User = require("./user.model");
class Usersers {
  constructor() {
    this.users = [];
  }
  getuserbyid(tz) {
    return this.users.find((user) => user.tz === tz);
  }
  getallusers() {
    return this.users;
  }
  adduserbyid(tz, username, type, moshaled) {
    const newuser = new User(tz, username, type, moshaled);
    this.users.push(newuser);
    return newuser;
  }
  deleteuser(tz) {
    const user = this.getuserbyid(tz);
    if (!user) return false;
    this.users = this.users.filter((b) => b.tz !== tz);
    return true;
  }
}
module.exports = Usersers;
