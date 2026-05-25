let imgs =document.querySelectorAll("img");

const oberver = new IntersectionObserver(function(entries, obserser){
  entries.forEach(function(entry){
    if (entry.isIntersecting) {
       const img= entry.target;
       img.src=img.dataset.src;
       img.classList.add("loaded");
        ResizeObserver.unobserver(entry);
    }
   
  });
},
  {
    root:null,
    threshold:0.1,
  }
);

imgs.forEach(function (img) {
  oberver.observe(img);
})