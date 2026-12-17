export class WebGLStartupError extends Error {
 constructor(cause:unknown){
  super('Не удалось создать контекст WebGL',{cause})
  this.name='WebGLStartupError'
 }
}

export type StartupFailure='graphics'|'startup'

export async function launchGame(start:()=>Promise<unknown>,onFailure:(kind:StartupFailure,error:unknown)=>void){
 try{
  await start()
 }catch(error){
  onFailure(error instanceof WebGLStartupError?'graphics':'startup',error)
 }
}
