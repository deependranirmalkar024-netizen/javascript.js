// // Data types //
// // %%%%%%%%%%% Primitive data type %%%%
// // 1. STRING -> (set of Character) = asdfghjkkl12345678 !@#$%^
"hello"
"123"
"@#$%"

let string = "123";
console.log(string);

let myname = "Aakash";
console.log(myname);

let number = "12345";
console.log(number);

let email = "deependranirmalkar024@gmail.com";
console.log(email);


// // 2. Number -> 0 to 9 ( Natural Number , Whole number) //
// 1223445;

let num = -12;
console.log(num);

let x = -300;
console.log(x);

let y = 400;
console.log(y);



// // 3. BOLEAN //

true / false
let studentofavish = true;
console.log(studentofavish)

let studentofschool = false;
console.log(studentofschool);

let studentofAvish = true;
console.log(studentofAvish);



// // 4. Undefined //

let score;
console.log(score)

let A;
console.log(x);
let B;
console.log(y);

// 5. Null //

let Temp = 0;
console.log(Temp);

let Temp3 = 45;
console.log(Temp3);

let Temp4 = null;
consolel.log(Temp4);

let Temp1 = 20;
console.log(Temp1)

let Temp2 = null;
console.log(Temp2)



//  2.  %%%%%%%%%%%%  Non-Primitive data type %%%%%%%%%% //


//  1. Array ( refrence data type) //
//    Index value []

let myArre = [1, 2, 3, 4, 5, 6]
console.log(myArre[3])

let myArre2 = [5, 6, 2, 3, 4]
console.log(myArre2[3])

let myArre3 = ["name"]
console.log(myArre3)

let myArre1 = ["a", "b", "c", "d"]
console.log(myArre1[3])

let myarre = [1, 3, 4, 6, 7, 8, 9];
console.log(myarre);

let myarre1 = ["a", "b", "c", "d", "e"];
console.log(myarre1);

let myarre2 = [12, 45, 67, 78, 57];
console.log(myarre2);

let myarre3 = ["Aakash", "Amit", "Siddharth", "Deependra"];
console.log(myarre3[0]);



//   2. Object //
//  . //
//   key = value //

const myobj = {
    username: "Deependra",
    password: 123,
    age: 22,
    Student: true,
    City: "Durg"
};
console.log(myobj.City);

const myobj1 = {
    Name: "Deependra Nirmalkar ",
    email: "deependranirmalkar024@gmail.com",
    Password: 123,
    Age: 24,
    Student: true,
    City: "Bemetara",
};

console.log(myobj.Student);

const myobj2 = {
    Name: "Anurag",
    contact: 1234567890,
    Age: 20,
    Student: true,
    City: "Durg",


};
console.log(myobj1.contact);
console.log(myobj1.Age);
console.log(myobj1.Name);
console.log(myobj1.City);


//  3. FUNCTION  //

//   1.  Normal Function //

function print(name) {

    console.log(name)
}
print("deependra");

function print(myname) {
    console.log(myname)
};
print("Deependra");

const print1 = (myname) => {
    console.log(myname)
};
print("deependra");

function add(num1, num2) {
    console.log(num1 + num2)
};
add(5, 7);

const add1 = (num1, num2) => {
    console.log(num1 + num2)
};
add1(6, 12);


//  2. Add two numbers

function  add(num1, num2, num3){

       console.log(num1 + num2 * num3)
 }

 add(12,13,14);

 const print = (name) => {

     console.log(name)
  }
  print("deependra");

  const add = (num1,num2) => {

     console.log(num1 + num2)
  }

  add(24,50);

  function print(num){

     console.log(num)
  }
  print("Avish");

  const sum = (studentofavish) => {
     console.log(studentofavish)
  }
  sum("false");

//   Function  

// 1. Normal function  (){}
// 2. errow function  expression function =()=>{}
// 3. IIFE function  (=()=>{})()

