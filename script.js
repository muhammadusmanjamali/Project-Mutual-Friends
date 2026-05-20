let users={
Ali:["Sara","Bilal","Ahmed"],
Usman:["Sara","Bilal","Hamza"],
Ahmed:["Ali","Hamza"],
Sara:["Ali","Usman"],
Bilal:["Ali","Usman"],
Hamza:["Usman","Ahmed"]
};
function findMutualFriends(){
let user1=document.getElementById("user1").value.trim(),
user2=document.getElementById("user2").value.trim(),
result=document.getElementById("result");
if(user1=="" || user2==""){
result.innerHTML="Enter both names";
return;
}
if(!users[user1] || !users[user2]){
result.innerHTML="User not found";
return;
}
let mutual=users[user1].filter(f=>users[user2].includes(f));
result.innerHTML=mutual.length?
"Mutual Friends: "+mutual.join(", ")
:"No Mutual Friends Found";
}