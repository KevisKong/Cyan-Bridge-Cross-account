/* eslint-disable @typescript-eslint/no-unused-vars */

class BaseUser {
  id: string;
  constructor(name: string) {
    this.id = name;
  }
}


class User extends BaseUser {
  name: string
  constructor(id: string, name: string) {
    super(id);
    this.name = name;
  }


}



