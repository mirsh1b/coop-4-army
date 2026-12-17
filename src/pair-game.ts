/** Campaign progression requires our live seat and the opposite seat from the same Room. */
export function pairedGameplay(loaded:boolean,localSeat:number,roomSeat:number|undefined,otherSeat:number|undefined){
 return loaded&&(localSeat===0||localSeat===1)&&roomSeat===localSeat&&otherSeat===1-localSeat
}
