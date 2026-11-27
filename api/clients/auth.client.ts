import { BaseClient } from "./base.client";

export class AuthClient extends BaseClient{
   login(username:string,password:string){
    return this.send<{token?:string,reason?:string}>('POST','/auth',{
         data:{username,password},
    });
   }
}