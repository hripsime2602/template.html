let a = false;
function round() {
  if (!a) {
    document.getElementById("ic1").style.transform = "rotate(180deg)";
    document.getElementById("ic1").style.transition = "1s";
    a = true;
    document.getElementById("p1").className="pp2"
    document.getElementById("col1").style.display="block"
  } else {
    document.getElementById("ic1").style.transform = "rotate(0deg)";
    document.getElementById("ic1").style.transition = "1s";
    a = false;
    document.getElementById("p1").className="p1"
    document.getElementById("col1").style.display="none"
  }
}
function round1() {
  if (!a) {
    document.getElementById("ic2").style.transform = "rotate(180deg)";
    document.getElementById("ic2").style.transition = "1s";
    document.getElementById("col2").style.display="flex"
    a = true;
     document.getElementById("p2").className="pp2"
  } else {
    document.getElementById("ic2").style.transform = "rotate(0deg)";
    document.getElementById("ic2").style.transition = "1s";
    document.getElementById("col2").style.display="none"

    a = false;
    document.getElementById("p2").className="p2"
  }
}
function round2() {
  if (!a) {
    document.getElementById("ic3").style.transform = "rotate(180deg)";
    document.getElementById("ic3").style.transition = "1s";
     document.getElementById("col3").style.display="flex"
    a = true;
    document.getElementById("p3").className="pp2"

  } else {
    document.getElementById("ic3").style.transform = "rotate(0deg)";
    document.getElementById("ic3").style.transition = "1s";
    a = false;
    document.getElementById("col3").style.display="none"

    document.getElementById("p3").className="p2"

  }
}

let q = 0;
function goRight() {
  if (q == 0) {
    document.getElementById("img1").style.transform = "translate(-100%)";
    document.getElementById("img2").style.transform = "translate(-100%)";
    document.getElementById("img3").style.transform = "translate(-100%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    q = 1;
  } else if (q == 1) {
    document.getElementById("img1").style.transform = "translate(-200%)";
    document.getElementById("img2").style.transform = "translate(-200%)";
    document.getElementById("img3").style.transform = "translate(-200%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    q = 2;
  } else if (q == 2) {
    document.getElementById("img1").style.transform = "translate(-300%)";
    document.getElementById("img2").style.transform = "translate(-300%)";
    document.getElementById("img3").style.transform = "translate(-300%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    q = 3;
  } else if (q == 3) {
    document.getElementById("img1").style.transform = "translate(-400%)";
    document.getElementById("img2").style.transform = "translate(-400%)";
    document.getElementById("img3").style.transform = "translate(-400%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    
  }
}

function goLeft() {
  
   if (q == 3) {
    document.getElementById("img1").style.transform = "translate(-200%)";
    document.getElementById("img2").style.transform = "translate(-200%)";
    document.getElementById("img3").style.transform = "translate(-200%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    q=2
  } else if (q == 2) {
    document.getElementById("img1").style.transform = "translate(-100%)";
    document.getElementById("img2").style.transform = "translate(-100%)";
    document.getElementById("img3").style.transform = "translate(-100%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    q = 1;
  } else if (q == 1) {
    document.getElementById("img1").style.transform = "translate(0%)";
    document.getElementById("img2").style.transform = "translate(0%)";
    document.getElementById("img3").style.transform = "translate(0%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    
    q = 0;
  }
}
let pop=1
function aj(){
  if(pop==1){
     document.getElementById("vd1").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd2").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd3").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd4").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd5").style="transform:translate(-100%);transition:1s"
    document.getElementById("slaq2").style="width:90px;transition:.5s" 
    document.getElementById("slaq1").style="width:30px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop++
  }
  else if(pop==2){
    document.getElementById("vd1").style="transform:translate(-200%);transition:1s"
    document.getElementById("vd2").style="transform:translate(-200%);transition:1s"
    document.getElementById("vd3").style="transform:translate(-200%);transition:1s"
    document.getElementById("vd4").style="transform:translate(-200%);transition:1s"
    document.getElementById("vd5").style="transform:translate(-200%);transition:1s"
      document.getElementById("slaq2").style="width:30px;transition:.5s" 
      document.getElementById("slaq1").style="width:30px;transition:.5s"
      document.getElementById("slaq3").style="width:90px;transition:.5s"
      document.getElementById("slaq4").style="width:30px;transition:.5s"
      document.getElementById("slaq5").style="width:30px;transition:.5s"
      pop++
  }
  else if(pop==3){
    document.getElementById("vd1").style="transform:translate(-300%);transition:1s"
    document.getElementById("vd2").style="transform:translate(-300%);transition:1s"
    document.getElementById("vd3").style="transform:translate(-300%);transition:1s"
    document.getElementById("vd4").style="transform:translate(-300%);transition:1s"
    document.getElementById("vd5").style="transform:translate(-300%);transition:1s"
      document.getElementById("slaq2").style="width:30px;transition:.5s" 
      document.getElementById("slaq1").style="width:30px;transition:.5s"
      document.getElementById("slaq3").style="width:30px;transition:.5s"
      document.getElementById("slaq4").style="width:90px;transition:.5s"
      document.getElementById("slaq5").style="width:30px;transition:.5s"
      pop++
  }
  else if(pop==4){
    document.getElementById("vd1").style="transform:translate(-400%);transition:1s"
    document.getElementById("vd2").style="transform:translate(-400%);transition:1s"
    document.getElementById("vd3").style="transform:translate(-400%);transition:1s"
    document.getElementById("vd4").style="transform:translate(-400%);transition:1s"
    document.getElementById("vd5").style="transform:translate(-400%);transition:1s"
      document.getElementById("slaq2").style="width:30px;transition:.5s" 
      document.getElementById("slaq1").style="width:30px;transition:.5s"
      document.getElementById("slaq3").style="width:30px;transition:.5s"
      document.getElementById("slaq4").style="width:30px;transition:.5s"
      document.getElementById("slaq5").style="width:90px;transition:.5s"
      pop++
  }
 else if(pop==5){
  document.getElementById("vd1").style="transform:translate(0%);transition:1s"
  document.getElementById("vd2").style="transform:translate(0%);transition:1s"
  document.getElementById("vd3").style="transform:translate(0%);transition:1s"
  document.getElementById("vd4").style="transform:translate(0%);transition:1s"
  document.getElementById("vd5").style="transform:translate(0%);transition:1s"
    document.getElementById("slaq2").style="width:30px;transition:.5s" 
    document.getElementById("slaq1").style="width:90px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop=1
 }
  }







function dzax(){
  if(pop==3){
    document.getElementById("vd1").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd2").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd3").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd4").style="transform:translate(-100%);transition:1s"
  document.getElementById("vd5").style="transform:translate(-100%);transition:1s"
    document.getElementById("slaq2").style="width:90px;transition:.5s" 
    document.getElementById("slaq1").style="width:30px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop--
}
else if(pop==2){
  document.getElementById("vd1").style="transform:translate(0%);transition:1s"
  document.getElementById("vd2").style="transform:translate(0%);transition:1s"
  document.getElementById("vd3").style="transform:translate(0%);transition:1s"
  document.getElementById("vd4").style="transform:translate(0%);transition:1s"
  document.getElementById("vd5").style="transform:translate(0%);transition:1s"
    document.getElementById("slaq2").style="width:30px;transition:.5s" 
    document.getElementById("slaq1").style="width:90px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop--
}
else if(pop==4){
  document.getElementById("vd1").style="transform:translate(-200%);transition:1s"
  document.getElementById("vd2").style="transform:translate(-200%);transition:1s"
  document.getElementById("vd3").style="transform:translate(-200%);transition:1s"
  document.getElementById("vd4").style="transform:translate(-200%);transition:1s"
  document.getElementById("vd5").style="transform:translate(-200%);transition:1s"
    document.getElementById("slaq2").style="width:30px;transition:.5s" 
    document.getElementById("slaq1").style="width:30px;transition:.5s"
    document.getElementById("slaq3").style="width:90px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop--
}
else if(pop==5){
  document.getElementById("vd1").style="transform:translate(-300%);transition:1s"
  document.getElementById("vd2").style="transform:translate(-300%);transition:1s"
  document.getElementById("vd3").style="transform:translate(-300%);transition:1s"
  document.getElementById("vd4").style="transform:translate(-300%);transition:1s"
  document.getElementById("vd5").style="transform:translate(-300%);transition:1s"
    document.getElementById("slaq2").style="width:30px;transition:.5s" 
    document.getElementById("slaq1").style="width:30px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:90px;transition:.5s"
    document.getElementById("slaq5").style="width:30px;transition:.5s"
    pop--
}
else if(pop==1){
  document.getElementById("vd1").style="transform:translate(-400%);transition:1s"
  document.getElementById("vd2").style="transform:translate(-400%);transition:1s"
  document.getElementById("vd3").style="transform:translate(-400%);transition:1s"
  document.getElementById("vd4").style="transform:translate(-400%);transition:1s"
  document.getElementById("vd5").style="transform:translate(-400%);transition:1s"
    document.getElementById("slaq2").style="width:30px;transition:.5s" 
    document.getElementById("slaq1").style="width:30px;transition:.5s"
    document.getElementById("slaq3").style="width:30px;transition:.5s"
    document.getElementById("slaq4").style="width:30px;transition:.5s"
    document.getElementById("slaq5").style="width:90px;transition:.5s"
    pop=5
}
}
// let b,c,d
// function fun30(){
//   b=document.getElementById("inp").value
//   c=b.slice(0,5)
//   d=b.slice(b.length-5,b.length)
//   console.log(d);
//   if(d=="hello" || c=="hello"){
//     alert("yes")
//   }

// }


  let blue="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
  let brown="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
  let red="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
  let white="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
  let black="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90";
 let nkar=document.getElementById("img87")


function kapuyt(){
  nkar.src=blue
  document.getElementById("bord1").className="div87b"
  document.getElementById("bord2").className="div872"
  document.getElementById("bord3").className="div872"
  document.getElementById("bord4").className="div872"
  document.getElementById("bord5").className="div872"
  document.getElementById("name87").innerHTML='Storm Cloud'
}
function karich(){
  nkar.src=brown
  document.getElementById("bord1").className="div872"
  document.getElementById("bord2").className="div87b"
  document.getElementById("bord3").className="div872"
  document.getElementById("bord4").className="div872"
  document.getElementById("bord5").className="div872"
    document.getElementById("name87").innerHTML='Bronze Age'
}

function karmir(){
  nkar.src=red
  document.getElementById("bord1").className="div872"
  document.getElementById("bord2").className="div872"
  document.getElementById("bord3").className="div87b"
  document.getElementById("bord4").className="div872"
  document.getElementById("bord5").className="div872"
    document.getElementById("name87").innerHTML='Finish Line Red *'
}
function spitak(){
  nkar.src=white
  document.getElementById("bord1").className="div872"
  document.getElementById("bord2").className="div872"
  document.getElementById("bord3").className="div872"
  document.getElementById("bord4").className="div87b"
  document.getElementById("bord5").className="div872"
    document.getElementById("name87").innerHTML='Oxygen White *'
}

function sev(){
  nkar.src=black
  document.getElementById("bord1").className="div872"
  document.getElementById("bord2").className="div872"
  document.getElementById("bord3").className="div872"
  document.getElementById("bord4").className="div872"
  document.getElementById("bord5").className="div87b"
    document.getElementById("name87").innerHTML='Black'
}
let nkarblue=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/33.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/22.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/7.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]
let nkarbr=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/34.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/23.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/7.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]
let nkarred=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/33.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/22.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/7.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]
let nkarwhite=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/33.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/23.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/6.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]
let nkarblack=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/34.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/22.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/7.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90",]


let guyn
let guynred
function aj87(){
  guyn=0

  if(guynred==0){
  if(guyn==0){
  for(let i=0;i<nkarblue.length;i++){
    if(nkar.src==nkarblue[i]){
      nkar.src=nkarblue[i+1]
      guyn++
      break;
    }
  }
  }
}

if(guyn==0){
  for(let i=0;i<nkarbr.length;i++){
    if(nkar.src==nkarbr[i]){
      nkar.src=nkarbr[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarred.length;i++){
    if(nkar.src==nkarred[i]){
      nkar.src=nkarred[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarwhite.length;i++){
    if(nkar.src==nkarwhite[i]){
      nkar.src=nkarwhite[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarblack.length;i++){
    if(nkar.src==nkarblack[i]){
      nkar.src=nkarblack[i+1]
      guyn++
      break;
    }
  }
}
}
function dzax87(){
  guyn=0
  if(guyn==0){
      for(let i=nkarblue.length-1;i>0;i--){
    if(nkar.src==nkarblue[i]){
      nkar.src=nkarblue[i-1]
      guyn++
      break;
    }
  }
  }
  if(guyn==0){
     for(let i=nkarbr.length-1;i>0;i--){
    if(nkar.src==nkarbr[i]){
      nkar.src=nkarbr[i-1]
      guyn++
      break
    }
  }
  }
  if(guyn==0){
    for(let i=nkarred.length-1;i>0;i--){
   if(nkar.src==nkarred[i]){
     nkar.src=nkarred[i-1]
     guyn++
     break
   }
 }
 }
 if(guyn==0){
  for(let i=nkarwhite.length-1;i>0;i--){
 if(nkar.src==nkarwhite[i]){
   nkar.src=nkarwhite[i-1]
   guyn++
   break
 }
}
}
if(guyn==0){
  for(let i=nkarblack.length-1;i>0;i--){
 if(nkar.src==nkarblack[i]){
   nkar.src=nkarblack[i-1]
   guyn++
   break
 }
}
}
}

function gop2(){
  document.getElementById("gop1").style.background="grey"
  document.getElementById("gop2").style.background="black"
  document.getElementById("vdd1").style.display="none"
  document.getElementById("vdd2").style.display="block"
  }
  
  function gop1(){
    document.getElementById("gop1").style.background="black"
    document.getElementById("gop2").style.background="grey"
     document.getElementById("vdd2").style.display="none"
  document.getElementById("vdd1").style.display="block"
    }
    
      





var swiper = new Swiper(".mySwiper", {
  slidesPerView: 2.5,
  centeredSlides: false,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var appendNumber = 4;
var prependNumber = 1;
document
  .querySelector(".prepend-2-slides")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.prependSlide([
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>",
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>",
    ]);
  });
document
  .querySelector(".prepend-slide")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.prependSlide(
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>"
    );
  });
document
  .querySelector(".append-slide")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.appendSlide(
      '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>"
    );
  });
document
  .querySelector(".append-2-slides")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.appendSlide([
      '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>",
      '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>",
    ]);
  });