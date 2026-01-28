class User {
  constructor(tz, username, type, moshaled) {
    this.tz = tz;
    this.username = username;
    this.type = type;
    this.moshaled = moshaled;
  }
  getdiscreption() {
    return `tz:${this.tz} username: ${this.username} type:${this.type} moshaled:${this.moshaled}`;
  }
}
module.exports = User;
