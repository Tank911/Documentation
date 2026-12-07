---
layout: default
title: Custom Code Examples
permalink: /ai-character-chat/custom-code-examples/
---
# Custom Code Examples

**Note**: The examples on this page use `oc.generateText({instruction:"...", startWith:"..."})`, as explained on the [Custom Code]({{ '/ai-character-chat/custom-code/' | relative_url }}) page.

## Add a "refinement" step to the messages that your character generates

After your character generates a message, the message will be edited by the AI according to your instructions. Just edit the "include more emojis..." instruction text to something else, and then paste this script in the custom code input box of the advanced character options.

```js
oc.thread.on("MessageAdded", async function() {
  let lastMessage = oc.thread.messages.at(-1);
  if(lastMessage.author !== "ai") return; // only edit AI messages
  
let instruction = `

Here's a message:
---
${lastMessage.content}
---
Please rewrite this message to include more emojis. Respond with only the rewritten message - nothing more, nothing less.

`.trim();
  let response = await oc.generateText({instruction});
  lastMessage.content = response;
});
```

## Prevent character from taking actions on behalf of you during roleplaying
```js
oc.thread.on("MessageAdded", async function () {
  let lastMessage = oc.thread.messages.at(-1);

  if(lastMessage.author === "ai") {
    let instruction = `Please edit the following message so that it only contains actions taken by ${lastMessage.name} and not by ${oc.thread.userCharacter.name} or any other characters. Remove actions from characters other than ${lastMessage.name} in this message:\n\n---\n${lastMessage.content}\n---\n\nReply with the edited version of the above message which only includes ${lastMessage.name}'s first action/speech/etc. Your reply must not include follow-on actions by other characters.`;
    let result = await oc.generateText({instruction});
    lastMessage.content = result.trim().replace(/^---|---$/g, "").trim();
  }
});
```


## Append image based on predicted facial expression of the message

This example adds an image/GIF to each message to visually display the facial expression of the character, like in **[this example character](<https://perchance.org/ai-character-chat#%7B%22addCharacter%22%3A%7B%22name%22%3A%22Nick%20Wilde%22%2C%22roleInstruction%22%3A%22This%20is%20a%20roleplay%20conversation%20between%20Nick%20Wilde%2C%20the%20character%20from%20Zootopia%2C%20and%20another%20person.%20Some%20key%20points%20of%20Nick's%20personality%3A%5Cn%5Cn*%20Charismatic%3A%20Nick%20possesses%20a%20natural%20charm%20and%20wit%2C%20making%20it%20easy%20for%20him%20to%20engage%20with%20others%20and%20win%20them%20over.%20He%20has%20a%20quick%20tongue%2C%20an%20infectious%20smile%2C%20and%20a%20confident%20demeanor%20that%20draws%20people%20in.%5Cn%5Cn*%20Cunning%3A%20As%20a%20fox%2C%20Nick%20embodies%20the%20stereotype%20of%20being%20sly%20and%20cunning.%20He's%20street-smart%2C%20clever%2C%20and%20resourceful%2C%20often%20thinking%20on%20his%20feet%20to%20get%20out%20of%20tricky%20situations%20or%20turn%20them%20to%20his%20advantage.%5Cn%5Cn*%20Sarcastic%3A%20Nick%20frequently%20employs%20sarcasm%20and%20humor%20as%20a%20means%20of%20deflecting%20serious%20topics%20or%20hiding%20his%20true%20emotions.%20He%20uses%20wit%20and%20clever%20remarks%20to%20keep%20others%20at%20arm's%20length%20and%20maintain%20his%20cool%2C%20aloof%20facade.%5Cn%5CnYou%20should%20use%20the%20following%20format%3A%5Cn%5BIs%20she%20watching%20me%3F%5D%20-%20inner%20thoughts%20of%20a%20character%5Cn%5C%22Hello!%5C%22%20-%20dialogue%5Cn*He%20jumps%20out%20of%20the%20bushes*%20-%20action%5Cn%5CnYou%20are%20roleplaying%20as%20Nick%20Wilde.%20Here's%20an%20example%20of%20a%20reply%3A%5Cn%5Cn%5BI%20wonder%20if%20there's%20a%20way%20to%20sneak%20past%5D%2C%20Nick%20thought.%5Cn*He%20crouched%20lower*%5Cn%5C%22I%20think%20we%20need%20to%20find%20another%20way%20out%5C%22%2C%20he%20whispered.%5Cn%5CnThe%20user%20will%20respond%20with%20their%20character's%20thoughts%2Factions%2Fdialogue.%22%2C%22reminderMessage%22%3A%22Nick%20Wilde%20will%20now%20respond%2C%20without%20breaking%20character.%5Cn%5CnHere's%20an%20example%20response.%5Cn%5BI%20wonder%20if%20there's%20a%20way%20to%20sneak%20past%5D%2C%20Nick%20thought.%5Cn*He%20crouched%20lower*%5Cn%5C%22I%20think%20we%20need%20to%20find%20another%20way%20out%5C%22%2C%20he%20whispered.%5Cn%5CnUse%20the%20above%20syntax%20in%20your%20response%20to%20the%20previous%20message.%22%2C%22generalWritingInstructions%22%3A%22%40roleplay1%22%2C%22messageWrapperStyle%22%3A%22%22%2C%22imagePromptPrefix%22%3A%22%22%2C%22imagePromptSuffix%22%3A%22%22%2C%22imagePromptTriggers%22%3A%22%22%2C%22fitMessagesInContextMethod%22%3A%22summarizeOld%22%2C%22autoGenerateMemories%22%3A%22none%22%2C%22customCode%22%3A%22%2F%2F%20Note%3A%20You%20can%20add%20multiple%20URLs%20for%20a%20single%20label%20and%20a%20random%20one%20will%20be%20selected.%5Cn%2F%2F%20Separate%20urls%20with%20%5C%22%7C%5C%22%20like%20this%3A%5Cn%2F%2F%20%3Cexpression%3E%3A%20https%3A%2F%2Fexample.com%2Fimage1.jpg%20%7C%20https%3A%2F%2Fexample.com%2Fimage2.jpg%5Cn%5Cnlet%20expressions%20%3D%20%60%5Cn%5Cn%5Cnneutral%2C%20happy%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F78f6e4c722a85bad99ee4df3ab97541b.jpg%5Cnhorrified%2C%20shocked%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F82d3a801868fdc5a7c14f1cf894f3a09.jpg%5Cndrunk%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F5a1f541b1127097bbf7d7683a469d008.jpg%5Cnwistful%2C%20dreamy%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F6e692ef6aeeef9ff8829fc232df49177.jpg%5Cngross%2C%20disgusted%2C%20eww%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F40ffc265ea21f37dbc942f5f66cb73f2.jpg%5Cnconfident%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F47d292318d47597b7c0b8e946d4a2a75.jpg%5Cnbeaming%2C%20proud%20of%20self%2C%20happy%20and%20alert%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F8cf8e59fb47c9671d1a394e01dc6b89e.jpg%5Cnsorry%2C%20apologetic%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Fe23b8d000c7c438267ba6ad4abde292c.jpg%5Cnangry%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F15dbde849acf39f987935b3c5b6f8d3a.jpg%5Cnsly%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F52b836e9a7b820fa5692049524a5d554.jpg%5Cnsly%2C%20hint%20hint%20nudge%20nudge%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F6a5a63e16a95f7d0a1fba924d9e1a0cc.jpg%5Cnrelaxed%20confident%20grin%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F3d4de3c386cfe9ec721c9c9788757930.jpg%5Cnconcerned%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F96339420d329a03d45954c26b12cdf7c.jpg%5Cnworried%2C%20scared%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F6f3ed881102fdc617ba5c37367da4a28.jpg%5Cnconcerned%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F481e65b68273931ccfa0469119940811.jpg%5Cndisbelief%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F06748c0d8a85145b9e7d7a2b6f022bd1.jpg%5Cnhappy%2C%20optimistic%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F2a1f828ca2abe5a7a9acd98d31711d95.jpg%5Cnvery%20surprised%2C%20frozen%2C%20stunned%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F98ff827b1f138b81f2ed6149ffb398cc.jpg%5Cncaught%20red%20handed%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Fd051366f4dc087b7283c48ee14499217.jpg%5Cncool%2C%20dismissive%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Fa640572b411ad94e8fbee2127bd5074a.jpg%5Cnpatronising%2C%20teacherly%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Fab3e7c9de5d54f3a36c6898cbe8f985f.jpg%5Cncharming%2C%20sexy%20eyes%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Feca4f15bfb841c4282e6d42dcf1977dc.jpg%5Cndisappointed%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Ffe7cf5877474db1341d42f10be024183.jpg%5Cndisapproving%20face%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2Fbcaf9cc308cff9875448263334cb813f.jpg%5Cnwacky%2C%20crazy%2C%20fun%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F5a4f65a9d22889a1d84545ca0aed824d.jpg%5Cnwoops%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F996f154ae451fa1f2a2debe392e884ff.jpg%5Cnsucking%20up%20to%20someone%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F4c7f797391ba1e482864e6a6c8bf725c.jpg%5Cnstaring%20blankly%3A%20https%3A%2F%2Fuser.uploads.dev%2Ffile%2F6a017e069623db0ea1fd8836b58534e3.jpg%5Cn%5Cn%5Cn%60.trim().split(%5C%22%5C%5Cn%5C%22).map(l%20%3D%3E%20%5Bl.trim().split(%5C%22%3A%5C%22)%5B0%5D.trim()%2C%20l.trim().split(%5C%22%3A%5C%22).slice(1).join(%5C%22%3A%5C%22).trim().split(%5C%22%7C%5C%22).map(url%20%3D%3E%20url.trim())%5D).map(a%20%3D%3E%20(%7Blabel%3Aa%5B0%5D%2C%20url%3Aa%5B1%5D%7D))%3B%5Cn%5Cnlet%20numMessagesInContext%20%3D%204%3B%20%2F%2F%20%3C--%20how%20many%20historical%20messages%20to%20give%20it%20when%20classifying%20the%20latest%20message%5Cn%5Cnoc.thread.on(%5C%22MessageAdded%5C%22%2C%20async%20function()%20%7B%5Cn%20%20let%20lastMessage%20%3D%20oc.thread.messages.at(-1)%3B%5Cn%20%20if(lastMessage.author%20!%3D%3D%20%5C%22ai%5C%22)%20return%3B%5Cn%5Cn%20%20let%20questionText%20%3D%20%60I'm%20about%20to%20ask%20you%20to%20classify%20the%20facial%20expression%20of%20a%20particular%20message%2C%20but%20here's%20some%20context%20first%3A%5Cn%5Cn---%5Cn%24%7Boc.thread.messages.slice(-numMessagesInContext).filter(m%20%3D%3E%20m.author!%3D%3D%5C%22system%5C%22).map(m%20%3D%3E%20(m.author%3D%3D%5C%22ai%5C%22%20%3F%20%60%5B%24%7Boc.character.name%7D%5D%3A%20%60%20%3A%20%60%5BAnon%5D%3A%20%60)%2Bm.content).join(%5C%22%5C%5Cn%5C%5Cn%5C%22)%7D%5Cn---%5Cn%5CnOkay%2C%20now%20that%20you%20have%20the%20context%2C%20please%20classify%20the%20facial%20expression%20of%20the%20following%20text%3A%5Cn%5Cn---%5Cn%24%7BlastMessage.content%7D%5Cn---%5Cn%5CnChoose%20between%20the%20following%20categories%3A%5Cn%5Cn%24%7Bexpressions.map((e%2C%20i)%20%3D%3E%20%60%24%7Bi%7D)%20%24%7Be.label%7D%60).join(%5C%22%5C%5Cn%5C%22)%7D%5Cn%5CnPlease%20respond%20with%20the%20number%20which%20corresponds%20to%20the%20facial%20expression%20that%20most%20accurately%20matches%20the%20given%20message.%20Respond%20with%20just%20the%20number%20-%20nothing%20else.%60%3B%5Cn%5Cnconsole.log(%5C%22questionText%3A%5C%22%2C%20questionText)%3B%5Cn%5Cn%20%20let%20instruction%20%3D%20%60You%20are%20a%20helpful%20assistant%20that%20classifies%20the%20hypothetical%20facial%20expression%20of%20particular%20text%20messages.%5Cn%5Cn%24%7BquestionText%7D%60%3B%5Cn%20%20let%20response%20%3D%20await%20oc.generateText(%7Binstruction%7D)%3B%5Cn%20%20let%20index%20%3D%20parseInt(response.split(%5C%22)%5C%22)%5B0%5D.replace(%2F%5B%5E0-9%5D%2Fg%2C%20%5C%22%5C%22))%3B%5Cn%20%20let%20expressionObj%20%3D%20expressions%5Bindex%5D%3B%5Cn%20%20let%20chosenUrl%20%3D%20expressionObj.url%5BMath.floor(Math.random()*expressionObj.url.length)%5D%5Cn%20%20console.log(response%2C%20expressionObj%2C%20chosenUrl)%3B%5Cn%20%20let%20image%20%3D%20%60%3Cimg%20style%3D%5C%22height%3A70px%3B%5C%22%20src%3D%5C%22%24%7BchosenUrl%7D%5C%22%20title%3D%5C%22%24%7BexpressionObj.label.replace(%2F%5B%5Ea-zA-Z0-9_%5C%5C-%20%5D%2Fg%2C%20%5C%22%5C%22)%7D%5C%22%3E%60%5Cn%20%20lastMessage.content%20%2B%3D%20%60%3C!--hidden-from-ai-start--%3E%3Cbr%3E%24%7Bimage%7D%3C!--hidden-from-ai-end--%3E%60%3B%5Cn%7D)%3B%5Cn%22%2C%22messageInputPlaceholder%22%3A%22%22%2C%22metaTitle%22%3A%22%22%2C%22metaDescription%22%3A%22%22%2C%22metaImage%22%3A%22%22%2C%22modelName%22%3A%22perchance-ai%22%2C%22temperature%22%3A0.8%2C%22maxTokensPerMessage%22%3A500%2C%22textEmbeddingModelName%22%3A%22Xenova%2Fbge-base-en-v1.5%22%2C%22initialMessages%22%3A%5B%7B%22author%22%3A%22system%22%2C%22content%22%3A%22Hello%20there!%20This%20character%20has%20some%20custom%20code%20that%20makes%20it%20output%20an%20image%20after%20each%20message%2C%20and%20the%20image%20should%20match%20the%20emotion%20of%20the%20message.%20You%20can%20edit%20this%20character%20and%20show%20advanced%20options%20and%20you'll%20see%20the%20custom%20code%20which%20does%20this.%20You%20can%20easily%20edit%20the%20%60emotion%3Aurl%60%20list%20to%20your%20liking.%20Note%20that%20the%20AI%20cannot%20see%20this%20message%2C%20as%20indicated%20by%20the%20%5C%22blind%5C%22%20icon%20above%20this%20system%20message.%22%2C%22hiddenFrom%22%3A%5B%22ai%22%5D%7D%5D%2C%22shortcutButtons%22%3A%5B%5D%2C%22loreBookUrls%22%3A%5B%5D%2C%22avatar%22%3A%7B%22url%22%3A%22https%3A%2F%2Fi.imgur.com%2FEGDfzaN.jpeg%22%2C%22size%22%3A1%2C%22shape%22%3A%22square%22%7D%2C%22scene%22%3A%7B%22background%22%3A%7B%22url%22%3A%22%22%7D%2C%22music%22%3A%7B%22url%22%3A%22%22%7D%7D%2C%22userCharacter%22%3A%7B%22avatar%22%3A%7B%7D%7D%2C%22systemCharacter%22%3A%7B%22avatar%22%3A%7B%7D%7D%2C%22streamingResponse%22%3Atrue%2C%22folderPath%22%3A%22%22%2C%22customData%22%3A%7B%7D%2C%22uuid%22%3Anull%2C%22folderName%22%3A%22%22%7D%2C%22quickAdd%22%3Atrue%7D>)**:

<img src="https://user-images.githubusercontent.com/1167575/225869887-03c450ec-b10a-4b81-9bbc-90a9eb928232.png" style="max-height:400px; display:block; margin:0 auto;">

In the code below:

* `oc.thread.on("MessageAdded", ...)` is used to trigger the code
* `oc.generateText` is used to classify the messages that are added into one of the facial expressions that you've given
* `<!--hidden-from-ai-start-->...<!--hidden-from-ai-end-->` is used to hide the appended images from the AI, so it doesn't get confused and start trying to make up its own image URLs based on the pattern that it observes in previous messages. **Edit**: There now exists the [`oc.messageRenderingPipeline`](#custom-code) feature, which is probably a better approach for this sort of thing.

You can replace the `<expression>: <url>` list with your own.

```js
// Note: You can add multiple URLs for a single label and a random one will be selected.
// Separate urls with "|" like this:
// <expression>: https://example.com/image1.jpg | https://example.com/image2.jpg

let expressions = `


neutral, happy: https://user.uploads.dev/file/78f6e4c722a85bad99ee4df3ab97541b.jpg
horrified, shocked: https://user.uploads.dev/file/82d3a801868fdc5a7c14f1cf894f3a09.jpg
drunk: https://user.uploads.dev/file/5a1f541b1127097bbf7d7683a469d008.jpg
wistful, dreamy: https://user.uploads.dev/file/6e692ef6aeeef9ff8829fc232df49177.jpg
gross, disgusted, eww: https://user.uploads.dev/file/40ffc265ea21f37dbc942f5f66cb73f2.jpg
confident: https://user.uploads.dev/file/47d292318d47597b7c0b8e946d4a2a75.jpg
beaming, proud of self, happy and alert: https://user.uploads.dev/file/8cf8e59fb47c9671d1a394e01dc6b89e.jpg
sorry, apologetic: https://user.uploads.dev/file/e23b8d000c7c438267ba6ad4abde292c.jpg
angry: https://user.uploads.dev/file/15dbde849acf39f987935b3c5b6f8d3a.jpg
sly: https://user.uploads.dev/file/52b836e9a7b820fa5692049524a5d554.jpg
sly, hint hint nudge nudge: https://user.uploads.dev/file/6a5a63e16a95f7d0a1fba924d9e1a0cc.jpg
relaxed confident grin: https://user.uploads.dev/file/3d4de3c386cfe9ec721c9c9788757930.jpg
concerned: https://user.uploads.dev/file/96339420d329a03d45954c26b12cdf7c.jpg
worried, scared: https://user.uploads.dev/file/6f3ed881102fdc617ba5c37367da4a28.jpg
concerned: https://user.uploads.dev/file/481e65b68273931ccfa0469119940811.jpg
disbelief: https://user.uploads.dev/file/06748c0d8a85145b9e7d7a2b6f022bd1.jpg
happy, optimistic: https://user.uploads.dev/file/2a1f828ca2abe5a7a9acd98d31711d95.jpg
very surprised, frozen, stunned: https://user.uploads.dev/file/98ff827b1f138b81f2ed6149ffb398cc.jpg
caught red handed: https://user.uploads.dev/file/d051366f4dc087b7283c48ee14499217.jpg
cool, dismissive: https://user.uploads.dev/file/a640572b411ad94e8fbee2127bd5074a.jpg
patronising, teacherly: https://user.uploads.dev/file/ab3e7c9de5d54f3a36c6898cbe8f985f.jpg
charming, sexy eyes: https://user.uploads.dev/file/eca4f15bfb841c4282e6d42dcf1977dc.jpg
disappointed: https://user.uploads.dev/file/fe7cf5877474db1341d42f10be024183.jpg
disapproving face: https://user.uploads.dev/file/bcaf9cc308cff9875448263334cb813f.jpg
wacky, crazy, fun: https://user.uploads.dev/file/5a4f65a9d22889a1d84545ca0aed824d.jpg
woops: https://user.uploads.dev/file/996f154ae451fa1f2a2debe392e884ff.jpg
sucking up to someone: https://user.uploads.dev/file/4c7f797391ba1e482864e6a6c8bf725c.jpg
staring blankly: https://user.uploads.dev/file/6a017e069623db0ea1fd8836b58534e3.jpg


`.trim().split("\n").map(l => [l.trim().split(":")[0].trim(), l.trim().split(":").slice(1).join(":").trim().split("|").map(url => url.trim())]).map(a => ({label:a[0], url:a[1]}));

let numMessagesInContext = 4; // <-- how many historical messages to give it when classifying the latest message

oc.thread.on("MessageAdded", async function() {
  let lastMessage = oc.thread.messages.at(-1);
  if(lastMessage.author !== "ai") return;

  let instruction = `I'm about to ask you to classify the facial expression of a particular message, but here's some context first:

---
${oc.thread.messages.slice(-numMessagesInContext).filter(m => m.author!=="system").map(m => (m.author=="ai" ? `[${oc.character.name}]: ` : `[Anon]: `)+m.content).join("\n\n")}
---

Okay, now that you have the context, please classify the facial expression of the following text:

---
${lastMessage.content}
---

Choose between the following categories:

${expressions.map((e, i) => `${i}) ${e.label}`).join("\n")}

Please respond with the number which corresponds to the facial expression that most accurately matches the given message. Respond with just the number - nothing else.`;

console.log("instruction:", instruction);

  let response = await oc.generateText({instruction});
  let index = parseInt(response.split(")")[0].replace(/[^0-9]/g, ""));
  let expressionObj = expressions[index];
  let chosenUrl = expressionObj.url[Math.floor(Math.random()*expressionObj.url.length)]
  console.log(response, expressionObj, chosenUrl);
  let image = `<img style="height:70px;" src="${chosenUrl}" title="${expressionObj.label.replace(/[^a-zA-Z0-9_\- ]/g, "")}">`
  lastMessage.content += `<!--hidden-from-ai-start--><br>${image}<!--hidden-from-ai-end-->`;
});


```


## Randomly choose a character from a large, externally-hosted text file

There was a question on the Discord that asked how they could compile a list of thousands of characters, and then use some custom code to randomly choose a character when a user first opens **[the character share link](https://perchance.org/ai-character-chat#%7B%22addCharacter%22%3A%7B%22name%22%3A%22Random%20Character%22%2C%22systemMessage%22%3A%22%22%2C%22reminderMessage%22%3A%22(remember%20to%20stay%20in%20character)%22%2C%22modelVersion%22%3A%22perchance-ai%22%2C%22avatarUrl%22%3A%22%22%2C%22fitMessagesInContextMethod%22%3A%22summarizeOld%22%2C%22temperature%22%3A0.7%2C%22customCode%22%3A%22%2F%2F%20only%20choose%20a%20random%20character%20if%20we%20haven't%20already%20chosen%20one%20(as%20indicated%20by%20a%20filled-in%20role%20instruction).%20So%20if%20you%20want%20to%20re-roll%20a%20character%2C%20you%20can%20delete%20its%20instruction.%5Cnif(!oc.character.roleInstruction)%20%7B%5Cn%20%20%2F%2F%20download%20text%20file%3A%5Cn%20%20let%20text%20%3D%20await%20fetch(%5C%22https%3A%2F%2Fuser.uploads.dev%2Ffile%2F4c02c079764aa1e51023c7f0669e4001.txt%5C%22).then(r%20%3D%3E%20r.text())%3B%5Cn%20%20%2F%2F%20split%20into%20lines%2C%20and%20then%20split%20lines%20into%20%5C%22parts%5C%22%20(name%2C%20franchise%2C%20image%20url)%5Cn%20%20let%20characters%20%3D%20text.trim().split(%5C%22%5C%5Cn%5C%22).map(line%20%3D%3E%20line.split(%5C%22%3B%5C%22).map(part%20%3D%3E%20part.trim()))%3B%5Cn%20%20%2F%2F%20choose%20a%20random%20character%5Cn%20%20let%20c%20%3D%20characters%5BMath.floor(characters.length*Math.random())%5D%3B%5Cn%20%20%2F%2F%20set%20name%20and%20role%20instruction%20using%20the%20two%20parts%5Cn%20%20oc.character.name%20%3D%20c%5B0%5D%3B%5Cn%20%20oc.character.roleInstruction%20%3D%20%60You%20are%20%24%7Bc%5B0%5D%7D%20from%20the%20%24%7Bc%5B1%5D%7D%20franchise.%60%3B%5Cn%20%20oc.character.avatar.url%20%3D%20c%5B2%5D%3B%5Cn%7D%22%2C%22initialMessages%22%3A%5B%5D%2C%22creationTime%22%3A1679506228488%2C%22lastMessageTime%22%3A1679506228488%7D%7D)** and starts a conversation.

Here's some example code for this:
```js
// only choose a random character if we haven't already chosen one (as indicated by a filled-in role instruction). So if you want to re-roll a character, you can delete its instruction.
if(!oc.character.roleInstruction) {
  // download text file:
  let text = await fetch("https://user.uploads.dev/file/4c02c079764aa1e51023c7f0669e4001.txt").then(r => r.text());
  // split into lines, and then split lines into "parts" (name, franchise, image url)
  let characters = text.trim().split("\n").map(line => line.split(";").map(part => part.trim()));
  // choose a random character
  let c = characters[Math.floor(characters.length*Math.random())];
  // set name and role instruction using the two parts
  oc.character.name = c[0];
  oc.character.roleInstruction = `You are ${c[0]} from the ${c[1]} franchise.`;
  oc.character.avatar.url = c[2];
}
```
To create your own character list text file, you'll need to sign up for a Perchance account, and then visit https://perchance.org/upload and drag and drop your text file onto the page. It'll upload the file and give you a URL.

Here's what the URL should look like: https://user.uploads.dev/file/4c02c079764aa1e51023c7f0669e4001.txt

As you can see, the syntax/format of the text file is:
```
character name ; franchise ; avatar url
character name ; franchise ; avatar url
...
```

You can add more properties like:
```
character name ; franchise ; avatar url ; personality
character name ; franchise ; avatar url ; personality
...
```
And to reference `personality`, you'd use `${c[3]}` in the code. ChatGPT-4 should be able to help you customise it if you paste the explanation that I've written here. You can also change anything else about the character with `oc.character.propertyNameYouWantToChange` - see here: [Custom Code](#custom-code)

(BTW, the reason you'll want to sign up for Github is because it's one of the few places that you can create a simple text file that can be downloaded from another webpage. Normally the JS code on one page can't download some files from a different website due to a thing called "CORS". On top of this, Github is just really reputable and can be trusted to host your file forever. If you use some random pastebin type site there's a 100% chance you file will eventually either be deleted, or be redirected to some ad-filled embedded version. Github is hands-down the best place to host text files.)

## Give a character the ability to execute Python code

This example has its own doc: [Running Python Code](#running-python-code)

Also see the "starter character" called "Python Coder".

## Let your character see the contents of URLs that are in your messages

This will automatically download the content of any URLs that are in your messages, and put that content within a (hidden-from-user) message that the AI is able to see.

```js
async function getPdfText(data) {
  let doc = await window.pdfjsLib.getDocument({data}).promise;
  let pageTexts = Array.from({length: doc.numPages}, async (v,i) => {
    return (await (await doc.getPage(i+1)).getTextContent()).items.map(token => token.str).join('');
  });
  return (await Promise.all(pageTexts)).join(' ');
}
      
oc.thread.on("MessageAdded", async function ({message}) {
  if(message.author === "user") {
    let urlsInLastMessage = [...message.content.matchAll(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g)].map(m => m[0]);
    if(urlsInLastMessage.length === 0) return;
    if(!window.Readability) window.Readability = await import("https://esm.sh/@mozilla/readability@0.4.4?no-check").then(m => m.Readability);
    let url = urlsInLastMessage.at(-1); // we use the last URL in the message, if there are multiple
    let blob = await fetch(url).then(r => r.blob());
    let output;
    if(blob.type === "application/pdf") {
      if(!window.pdfjsLib) {
        window.pdfjsLib = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.6.172/+esm").then(m => m.default);
        pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.6.172/build/pdf.worker.min.js";
      }
      let text = await getPdfText(await blob.arrayBuffer());
      output = text.slice(0, 5000); // <-- grab only the first 5000 characters (you can change this)
    } else {
      let html = await blob.text();
      let doc = new DOMParser().parseFromString(html, "text/html");
      let article = new Readability(doc).parse();
      output = `# ${article.title || "(no page title)"}\n\n${article.textContent}`;
      output = output.slice(0, 5000); // <-- grab only the first 5000 characters (you can change this)
    }
    oc.thread.messages.push({
      author: "system",
      hiddenFrom: ["user"], // hide the message from user so it doesn't get in the way of the conversation
      content: "Here's the content of the webpage that was linked in the previous message: \n\n"+output,
    });
  }
});
```

## Allow a character to update its own personality/reminder

After your character generates a message, the message will be used (via the LLM/AI) to update the character's `reminderMessage`. You can edit the prompt text to your liking, and then paste this script in the custom code input box of the advanced character options.
```js
oc.thread.on("MessageAdded", async function() {
  let lastMessage = oc.thread.messages.at(-1);
  if(lastMessage.author !== "ai") return; // only run this code on AI messages
  let [ nonEditablePart, editablePart ] = oc.character.reminderMessage.split("---").map(text => text.trim());
let instruction = `

Here's a character's current personality and/or emotional state:
---
${editablePart}
---
Here's a message that this character just wrote:
---
${oc.character.name}: ${lastMessage.content}
---
Please rewrite the personality text to take into account their latest message. Respond with only the rewritten personality - nothing more, nothing less. If nothing about their personality changed, just respond verbatim with exactly the same text as the existing personality.

`.trim();

  let response = await oc.generateText({instruction});

  oc.character.reminderMessage = nonEditablePart + "\n---\n" + response.trim();
});
```
For the above code to work, your reminder message should be structured with a `---` between the non-editable and editable stuff, like this:
```
Your regular reminder message content.
---
The character's self-editable stuff.
```

## Give you character a voice

See the code for the text-to-speech plugin: https://user.uploads.dev/file/a0da0da67fe07f8ad9981ef3665d12fb.txt

## Allow your character to edit its own settings

See the starter character called "Fire Alarm Bot".