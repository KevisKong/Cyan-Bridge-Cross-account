/* eslint-disable @typescript-eslint/no-unused-vars */
abstract class BaseAccount {
  id: number;
  moneyCount: number;
  items: AccountItem[] = [];
  constructor(id: number, money = 0) {
    this.id = id;
    this.moneyCount = money;
  }


}

class CashAccount extends BaseAccount {
  constructor(id: number, money = 0) {
    super(id, money)
  }
}

class FinancialAccount extends BaseAccount {
  constructor(id: number, money = 0) {
    super(id, money)
  }
}

class VirtualAccount extends BaseAccount {
  constructor(id: number, money = 0) {
    super(id, money)
  }
}

class debtAccount extends BaseAccount {
  constructor(id: number, money = 0) {
    super(id, money)
  }
}

export type Account = debtAccount | CashAccount | FinancialAccount;

class AccountItem {
  name: string
  _money: number = 0;
  constructor(name: string) {
    this.name = name;

  }

  set money(val: number) {
    this._money = val;
  }

  get money() {
    return this._money;
  }
}
