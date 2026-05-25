const users =[

{
    name: "ananya kapoor",
    pic: "https://i.pinimg.com/736x/1a/2b/3c/pic1.jpg",
    bio: "sunsets, playlists & overthinking ✨"
  },

  {
    name: "vivaan mehta",
    pic: "https://i.pinimg.com/736x/4d/5e/6f/pic2.jpg",
    bio: "too rare to be regular 😌"
  },

  {
    name: "kiara malhotra",
    pic: "https://i.pinimg.com/736x/7g/8h/9i/pic3.jpg",
    bio: "chaotic soul with soft feelings 🌸"
  },

  {
    name: "aditya raj",
    pic: "https://i.pinimg.com/736x/2j/3k/4l/pic4.jpg",
    bio: "living silently, dreaming loudly 🚀"
  },

  {
    name: "sana khan",
    pic: "https://i.pinimg.com/736x/5m/6n/7o/pic5.jpg",
    bio: "not perfect but original 💫"
  },

  {
    name: "ishaan verma",
    pic: "https://i.pinimg.com/736x/8p/9q/1r/pic6.jpg",
    bio: "mind full of stories 📖"
  },

  {
    name: "mehak arora",
    pic: "https://i.pinimg.com/736x/2s/3t/4u/pic7.jpg",
    bio: "soft heart, savage mind 🖤"
  },

  {
    name: "kabir singh",
    pic: "https://i.pinimg.com/736x/5v/6w/7x/pic8.jpg",
    bio: "creating my own peace 🌊"
  },
{
    name: "ananya kapoor",
    pic: "https://i.pinimg.com/736x/1a/2b/3c/pic1.jpg",
    bio: "sunsets, playlists & overthinking ✨"
  },

  {
    name: "vivaan mehta",
    pic: "https://i.pinimg.com/736x/4d/5e/6f/pic2.jpg",
    bio: "too rare to be regular 😌"
  },

  {
    name: "kiara malhotra",
    pic: "https://i.pinimg.com/736x/7g/8h/9i/pic3.jpg",
    bio: "chaotic soul with soft feelings 🌸"
  },

];

function showUsers(arr){
  arr.forEach(function (user) {
    //Create outer card div
    const card =document.createElement("div");
    card.classList.add("card");

    //Crate image
    const img=document.createElement("img");
    img.scr =user.pic;
    img.classList.add("big-img");
    

  })
}