var Mv=["niña bonita 1.jpeg","niña bonita 2.jpeg","niña bonita 3.jpeg","niña bonita 4.jpeg"]
var Vn= 0
var Vt= document.getElementById("Nb1")
Vt.src=Mv[Vn]
setInterval(function(){
Vn=(Vn+1)%Mv.length;
Vt.src=Mv[Vn]
},1000) 