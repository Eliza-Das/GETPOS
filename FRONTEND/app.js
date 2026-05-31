
    //Prototype
// let arr=[1,2,3];
// arr.sayHELO=()=>{
//     console.log("hello, I am arr");
// }
// Array.__proto__
// Array.prototype;

      //Factory function
// function personMaker(name,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`Hi my name is ${name} and my age is ${age}`);
//         }
//     }
//    return person;
// }

// let p1=personMaker("eliza",34);//p1 creates talk function copy
// let p2=personMaker("eli",32);//p2 also creates for itself
// p1.talk===p2.talk  . . >(error) //error aries bce when campare two function of diffrent object thats why the value become  false
      
                //CONSTUCTOR
 //  the work of constructor is to initialise blank object and assign value latteer when passed throw function call
// function Person(name,age){
//         this.name=name;
//         this.age=age;
// }
// Person.prototype. talk=function ( ) {
//     console.log(`Hi my name is ${name} and my age is ${age}`);
// }

// let p1=new Person("eliza1",21);
// let p2=new Person("adam",25);
// p1.talk===p2.talk  ( Gives true bcs it constructor it didn't create a any copy of method) they are not indivitual property they are prototype property
//new calls method person in which p1 object pass in this keyword


         //CLASS
//    class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;

//     }
//     talk(){
//         console.log(`Hi my name is ${this.name}`);
//     }
//    }
//    let p1=new Person("eliza",50);
//    let p2=new Person("eneb",24);

// p1.talk===p2.talk(true)
          //INHERITANCE

//           class Person{
//             constructor(name,age){
//                 console.log("Person class constructor")
//                 this.name=name;
//                 this.age=age;
//             }
//             talk(){
//                 console.log(`Hi i am ${this.name}`);
//             }
//           }
// class Studnet extends Person{
//     constructor(name,age,marks){
//         console.log("Student class constructor");
//         super(name,age);//parent class constructor being called
//         this.marks=marks;
//     }
// }

// let stud1=new Studnet("Eliza",25,96);
// class Teacher{
//     constructor(name,age,subject){
//         super(name,age);//Parent class constructor being called
//         this.subject=this.subject;
//     }
// }


//eg-2
  class Mamal{ //parent
    constructor(){
        this.type="warm-blooded";
    }
    eat(){
        console.log("I am eating");
    }
  }

  class Dog extends Mamal{  //child
    constructor(name){
        super(name);
    }

  break() 
  {
    console.log("woff...");
  }
  eat (){
    console.log("Dog is eating");
  }
}
  class Cat extends Mamal{ //child
    constructor(name){
        super(name);
    }
  meow(){
    console.log("woff...")
  }
}