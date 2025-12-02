/* eslint-disable @typescript-eslint/no-unused-vars */

import type { Account } from "./account";

class BaseUser {
  id: string;
  constructor(name: string) {
    this.id = name;
  }
}


class User extends BaseUser {
  name: string;
  accounts: Account[] = [];
  constructor(id: string, name: string) {
    super(id);
    this.name = name;
  }


}



