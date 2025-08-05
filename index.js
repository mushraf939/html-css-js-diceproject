var randomnumber1 = Math.floor(Math.random()  *  6) + 1 ;

var randomDiceImage ="dice" + randomnumber1 +".png";

var randomImageSource ="images/"+ randomDiceImage
 
var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src",randomImageSource);



var randomNumber2=Math.floor(Math.random() * 6) + 1 ;

var randomImageSource2="images/dice" +randomNumber2 +".png";

var image2 = document.querySelectorAll("img")[1].setAttribute("src", randomImageSource2);

if (randomnumber1 > randomNumber2){
    document.querySelector("h1").innerHTML= "play 1 wins !"
}
else if(randomnumber1 < randomNumber2){
     document.querySelector("h1").innerHTML= "play 2 wins !"
}
else{
    document.querySelector("h1").innerHTML= "draw!"
}
