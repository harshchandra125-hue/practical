// create a like button via js attach event and show case alert on screen



const likeButton = document.createElement("button")

likeButton.innerText = "lovely"
 likeButton.style.padding = "10px"
 likeButton.style.fontSize = "16px"
 likeButton.style.cursor = "pointer"
  
 likeButton.addEventListener("click" , function(){
    alert("hello guys")
 })