var peoples = ["Duy", "Man","Cuong", "Dung"];
function loadPeoples(){
    document.getElementById('people').innerHTML=peoples;
}
function inPutPeople(){
    let x = prompt("Ai la nguoi dep tiep theo ?");
    peoples[peoples.length] = x;
    document.getElementById('people').innerHTML = peoples;
}

let storage = ["wave.jpg","xinzhao.jpg","Yasuo.jpg","Zed.jpg"];
function randomImage(){
    let random = "image/" + storage[Math.floor(Math.random()*storage.length)];
    let x = document.querySelector("#img");
    x.setAttribute("src", random);
    x.setAttribute("alt", "");
}
function randomManyImg(){
    let currentImage = document.querySelectorAll(".forIMG img");
    for(let i = 0;i<currentImage.length;i++){
        console.log("Image" + i);
        let random = "image/" + storage[Math.floor(Math.random()*storage.length)] ;

        currentImage[i].src = random;
        currentImage[i].setAttribute("tabindex", "0");
    }
}
function diChuot(previewPic){
    let x = document.getElementById('image');
    x.style.backgroundImage = `url('${previewPic.src}')`;
    document.getElementById('image').innerHTML = previewPic.alt;
}
function diChuotRa(){
    let x = document.getElementById('image');
    x.style.backgroundImage = "url('')";
    document.getElementById('image').innerHTML = "Hover over an image below to display here.";
}
function lamMO(previewPic){
    let x = document.getElementById('image');
    x.style.backgroundImage() = `url('${previewPic.src})`
}
function welcome(){
    alert("Welcome to the Leauge Of Legend");
}
function tabIndex() {
  console.log("Hàm tabIndex() ĐANG CHẠY!"); 
  let images = document.querySelectorAll(".preview");
  
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Đã gán tabindex cho:", images[i].alt); 
    images[i].addEventListener('focus', function(){
        diChuot(this);
    })
    images[i].addEventListener('blur',function(){
        diChuotRa();
    })
  }
}
window.addEventListener('load', function() {
  welcome();
  tabIndex();
});

let leauge=["jinx.jpg", "leesin.jpg", "MasterYi.jpg", "xinzhao.jpg", "Yasuo.jpg", "Zed.jpg"];
function chooseAgent(){
    let x = document.getElementById("kek");
    console.log("Clicked");
        let random = "image/" + leauge[Math.floor(Math.random()*leauge.length)];
        x.setAttribute("src", random);
}
