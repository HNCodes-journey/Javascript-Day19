//Function Declaration
function abcd(){
    console.log();
}
abcd();

//Function Expression

let a = function(){

}

//Fat arrow function
let abcde = ()=>{

}

//Parameters & Arguments
function add(v1,v2){  //v1 & v2 are paramters
    console.log(v1 + v2);
    
}
add(1,2);  //1 & 2 are arguments
add(33,44);

// Default value of parameters
function add(v1= 0, v2= 0){
    console.log(v1 + v2);
    
}
add(2 , 4);

//Rest 
function add(a,b,c,d,...val){
    console.log(a,b,c,d,val);
    
}
add(1 ,2 ,3 ,4 ,5,6,7,8);

