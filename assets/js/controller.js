const exploreBtn = document.getElementById("exploreBtn")

exploreBtn.onclick = function(){

const wilaya = document.getElementById("wilayaSelect").value

if(wilaya === ""){

alert("Choisissez une wilaya")

return

}

localStorage.setItem("wilaya", wilaya)

window.location.href = "categories.html"

}