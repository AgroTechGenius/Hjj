/*CMD
  command: @@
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


var url2 = "https://api.teleservices.io/Broadcast/adduser/";

   HTTP.post({
    url: url2,
    headers: { "content-type": "application/json" },
        body: {
          access_token: "Teleservice_cd7014d661b2e00469b6fc3dede3b502da8cb4e337f66b1a91dc4054b053c912",// generate from @tele_servicebot must change if you wanna add broadcast feature 
          bot_token: bot.token,
          user_id: user.telegramid
        },
})
