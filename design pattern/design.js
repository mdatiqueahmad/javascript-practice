// module pattern
// let Bank = (function (){
//     let bankbalance = 12000;

//     function checkBalance(){
//       console.log(bankbalance);
//     }

//     function setBalance(val) {
//       bankbalance=val;
//     }

//     function withdraw(val) {
//       if (val <=bankbalance) {
//         bankbalance-=val;
//         console.log(bankbalance); 
//       }
//     }

//     return {
//       checkBalance,
//       setBalance,
//       withdraw
//     };
// })();

// Bank.withdraw(1950);

// Relealing pattern 
// let Bank = (function (){
//     let bankbalance = 12000;

//     function checkBalance(){
//       console.log(bankbalance);
//     }

//     function setBalance(val) {
//       bankbalance=val;
//     }

//     function withdraw(val) {
//       if (val <=bankbalance) {
//         bankbalance-=val;
//         console.log(bankbalance); 
//       }
//     }

//     return {
//      check: checkBalance,
//     set:  setBalance,
//      with: withdraw
//     };
// })();

// Bank.with(1950);

//factory function pattern 
// function createProduct(name, price) {
//   let stock =10;
//   return {
//     name, 
//     price,
//     buy(qty) {
//       if (qty <=stock) {
//         stock-= qty;
//         console.log(`${qty} pieces booked -${stock} pieces left.`);
//       }
//       else {
//         console.error(`We only have ${stock} pieces left.`)
//       }
//     }, 
//     refill(qty) {
//       stock +=qty;
//       console.log( `refilled the stock - ${stock} pieces now.`);
//     },
//   };
// }

// let iphone=  createProduct("iphone" , 70000);
// iphone.buy( 6);
// let kitkat=  createProduct("kitkat" , 7000);
// kitkat.buy( 6);

//observer pattern
class YoutubeChannel {
  constructor() {
    this.subsribers=[];
  }

  subsribe(user){
    this.subsribers.push(user);
    user.update(`${user.name} You have subscribed the channel`)
  }
  unsubscribe(user){
     this.subsribers=this.subsribers.filter((sub)=> sub!==user);
    user.update(`You have unsubscribed the channel.`)
  }
  notify(message){
    this.subsribers.forEach((sub) => sub.update(message));
  }
}

class User{
  constructor(name){
    this.name = name;
  }
  update(data){
      console.log(`${this.name}, ${data}`);
  }
}

let sheryians = new YoutubeChannel();
let user1 = new User("Harsh");
let user2 = new User("Amit");

sheryians.subsribe(user1);
sheryians.subsribe(user2);

sheryians.notify("new video is live on the channel..")