let example = 20;

let x ;

let my_cat;

x = 30;

console.log(example)

console.log(x)

console.log(my_cat)

my_cat = 50;

console.log(my_cat)

const coding = 80;

console.log(coding)

let greetings = "hello"

let isim = 'alice'

let space = " "

let migger = "100"

let superr = "54"

let supermigger = superr + migger

console.log(supermigger)

console.log(example + my_cat)

let total = example + my_cat

console.log(total)

let h = greetings + space + isim

console.log(h)

//array komutları

let bastards = ["jon snow", "ramsay bolton"]; 

console.log(bastards[0]);// output: "jon snow" cünkü 0 dan başlıyor liste

bastards.push("bastards of north");// adds it end of it 

bastards.pop(); //sonuncuyu siler

//declaring an object

let person = {
    firstname: " jon",
    lastname: "snow",
    age: 21,
    hobbies:["king in the north"],
    address:["winterfell", "bolton"],

};
let stanis = {
    rights:"iron throne",
    lostbattles:["black water","battle of winter fell"]
    
};
//accessing properties

console.log(person.firstname);//outputjon
console.log(person.address.city);//output:"winterfell"

//modifying properties

for(let i=0;i<5;i++) {
    console.log(i);
}
//declaring an array
let lords = ["jon snow","ramsay bolton"]
//iterating through an array
for(let i=0; i<lords.army; i++){
    console.log(lords[i]);
}
let bastardsnumber = 22;
if(bastardsnumber > 3){
    console.log("baratheons name live on");
}else{
    console.log("only blacksmith live on");
}
let loose= 3;
if (loose>=2){
    if(loose<1){
        console.log("a conguer young wolf")
    }else{
        console.log("still can get iron throne")
    }
}else{
    console.log("are u from iron island")
}
function e() {
    let y= "hello"
    console.log(y)
}

function greet(name) {
    console.log(`Hello, ${name}!`);
}
greet(`ece`);
//outputs:hello fatma!

const add= function(a,b) {
    return a+b;
};
console.log(add(5,3));
//8 verir

let baseprice=50;

let discount=0.2;

let finalprice = baseprice - (baseprice * discount);

console.log(finalprice);

const multiply = (x,y) => x*y;

console.log(multiply(4,6));

//24 verir

let elementbyld = document.getElementById(`myelement`);
let elementsbyclass = document.getElementsByClassName(`myclass`);
let elementsbytag = document.getElementsByTagName(`div`);
let elementbyquery = document.queryselector(`.myclass`);

let myelement = document.getElementById(`myelement`);

myelement.innerHTML= `<p> bune la</p>`;

function changeimagesource(){
    let myimage= document.getElementById(`myimage`)
    
    let newimagesource =`image/R.jpg`

    myimage.setAttribute(`src`, newimagesource);

    myimage.setAttribute(`alt`, `new imgae alt next`);
}

function additalic() {
    // ID içindeki boşluğa dikkat, HTML ile aynı olmalı
    let myparagraph = document.getElementById('my paragraph');

    // 'italic' bir CSS sınıfı olduğu için tırnak içinde yazılmalı
    myparagraph.classList.toggle('italic'); 
}