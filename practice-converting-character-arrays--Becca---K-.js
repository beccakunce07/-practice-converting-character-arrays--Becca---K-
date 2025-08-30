/*
Tasks
Task 1: Decode the Following Reversed Messages
Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
arrays dynamically. Then log the messages.


1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
gnidoC"

*/
let messageOne = "!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";

let translatedMessageOne = messageOne.split('').reverse().join('');

console.log("The translated message is " + translatedMessageOne);
/*


2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
gnitirw edoc tuB"

*/
let messageTwo = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let translatedMessageTwo = messageTwo.split('').reverse().join('');
console.log("The second translated message is " + translatedMessageTwo);

/*

3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
.lanoisseforp a ekil leef ot evah t'nod uoY"

*/
let messageThree = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let translatedMessageThree = messageThree.split('').reverse().join('');
console.log("The third translated message is " + translatedMessageThree);

/*
4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
tcefrep eht rof tiaw t'noD .yadot trats tsuJ"
*/
let messageFour = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemomtcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let translatedMessageFour = messageFour.split('').reverse().join('');
console.log("The fourth translated message is " + translatedMessageFour);

/*

Task 2: Write your own reverse messages
1. First, write your own short messages of inspiration (without reversing them).
2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between
strings and arrays dynamically so that you have a reverse output.
3. Then log the messages.
*/

let myOwnMessageOne = "I am doing a great job and trying my best and that's what matters!";
let myOwnReversedMessageOne = myOwnMessageOne.split('').reverse().join('');
console.log("My reversed message is " + myOwnReversedMessageOne);
console.log("My original message is " + myOwnMessageOne);
