import { BaseClient } from "./base.client";
import { Booking,CreateBookingResponse } from "../schemas/booking.schema";
import { APIRequestContext } from "@playwright/test";

export class BookingClient extends BaseClient{
    constructor(request:APIRequestContext, private readonly token:string){
        super(request);
    }
    private get authHeaders(){
        return {cookie:`token=${this.token}`};
    }

    getAll(params?:{firstname?:string,lastname?:string}){
        return this.send<{bookingid:number}[]>('GET','/booking',{params})
    }

    getByID(id:number){
        return this.send<Booking>('GET',`/booking/${id}`)
    }

    create(payload:Booking){
        return this.send<CreateBookingResponse>('POST','/booking',{data:payload});
    }

    update(id: number, payload: Booking) {
    return this.send<Booking>('PUT', `/booking/${id}`, { data: payload, headers: this.authHeaders });
     }
  partialUpdate(id: number, payload: Partial<Booking>) {
    return this.send<Booking>('PATCH', `/booking/${id}`, { data: payload, headers: this.authHeaders });
  }
  delete(id: number) {
    return this.send<string>('DELETE', `/booking/${id}`, { headers: this.authHeaders });
  }
  deleteWithoutAuth(id: number) {
    return this.send<string>('DELETE', `/booking/${id}`);
  }
}