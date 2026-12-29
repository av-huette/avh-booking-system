import {Category} from "./category.ts";
import {useCategoryStore} from "../store/CategoryStore.ts";

export interface Account {
  id?: number
  firstName: string
  lastName: string
  nickname?: string
  email: string
  phone?: string
  balance: number
  maxDebt: number
  category?: number
  enabled: boolean
  createdAt?: string
  getCategory(): Category | undefined;
}
export class Account implements Account{

  constructor(acc: Account){
    this.id = acc.id;
    this.firstName = acc.firstName;
    this.lastName = acc.lastName ;
    this.nickname = acc.nickname ;
    this.email = acc.email ;
    this.phone = acc.phone ;
    this.balance = acc.balance ;
    this.maxDebt = acc.maxDebt ;
    this.category = acc.category ;
    this.enabled = acc.enabled ;
    this.createdAt = acc.createdAt ;
  }

  public getShortName(): string{
    if(this.hasNickname()){
      return `${this.nickname}`;
    }
    return `${this.firstName} ${this.lastName[0]}.`;
  }

  public getFullName(): string {
    if(this.hasNickname()){
      return `${this.firstName} (${this.nickname}) ${this.lastName}`;
    }
    return `${this.firstName} ${this.lastName}`;
  }

  hasNickname(): boolean{
    return (
      this.nickname !== null &&
      this.nickname !== undefined &&
      this.nickname !== ""
    );
  }

  public copy(): Account{
    let newAccount = new Account(this);
    return newAccount;
  }

  public getCategory(): Category | undefined{
    return useCategoryStore().byId(this.category)
  }
}
