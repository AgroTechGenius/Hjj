/*CMD
  command: !
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(options){
let msg_id = options.result.message_id
Bot.editMessage("*❌ Failed To Download song*",msg_id)
}
