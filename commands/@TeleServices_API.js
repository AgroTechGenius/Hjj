/*CMD
  command: @TeleServices_API
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Give Your BB mail fast 🤧*

  <<KEYBOARD

  KEYBOARD
  aliases: @teleservices_api, @teleservices_api
  group: 
CMD*/

function validateEmail(email) {
  var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
return re.test(String(email).toLowerCase())
}

var mail = message 
if (validateEmail(message)) {
BBAdmin.installBot({
  email: mail,
  bot_id: bot.id
})
Bot.sendMessage(
  "*✳Bot Sent!\n\n🖨Email : " +
    mail+
    "\n\nℹ️ Join: @Osunhive For More*"
)
var text = "*New Bot Claimed\n\nUserId: "+user.telegramid+"\n\nFirst Name : "+user.first_name+"\n\nLast Name :"+user.last_name+"\n\nUsername:  @"+user.username+"\nMail: "+ mail +"\n\nBot : @"+bot.name+"*"

var cd= '5723455420'
Api.sendMessage({
  chat_id: cd,
  text: text,
  parse_mode: "Markdown"
})
}
else{
  Bot.sendMessage("*Hey bro , You giving wrong Mail 🤬*")
}
