$(".info-item .btn").click(function(){
  $(".container").toggleClass("log-in");
});
$(".container-form .btn").click(function(){
  $(".container").addClass("active");
});
function auth(){
 var email = document.getElementById("text").value;
 var password = document.getElementById("Password").value;
 if(email=="siva123@gmail.com" && password=="12345678")
 {
    window.location.assign('abcd.html');
alert("Login successfully");
}
else{ 
alert("invalid information");
return;
}
}