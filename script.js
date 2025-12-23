function hello(callback){
    console.log("how r u")
    callback()
}
function hii(){
    console.log("i am fine")
}
hello(hii)
for(let i = 0; i<10; i++){
    console.log(i)
}
let i = 0;
while(i<10){
    console.log(i)
    i++
}

