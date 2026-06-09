class Vehicle {
  // Add appropriate types for all current Vehicle properties and method parameters.
  make: string;
  model: string;
  wheels: number;


//   For "status," use a union of literals to declare valid status options:

// "started" or "stopped"
  status: "started" | "stopped" = "stopped";
  // status = "stopped";

  constructor(make: string, model: string, wheels: number) {
    this.make = make;
    this.model = model;
    this.wheels = wheels;
  }
  start() {
    this.status = "started";
  }
  stop() {
    this.status = "stopped";
  }
}
// Adjust the Car and MotorCycle classes, as needed according to any TypeScript errors.

class Car extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 4);
  }
}

class MotorCycle extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 2);
  }
}
// Change the printStatus function to accept a parameter of type Vehicle.
function printStatus(vehicle: Vehicle) {
  if (vehicle.status === "started") {
    console.log("The vehicle is running.");
  } else {
    console.log("The vehicle is stopped.");
  }
}

const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);
console.log(myBuick.model);



// Part 3
// Copy the existing Vehicle class definition as a starting point for NCycle.

// Modify NCycle to accept a generic type.

// class NCycle {
  
//   // Add appropriate types for all current Vehicle properties and method parameters.
//   make: string;
//   model: string;
//   wheels: number;


// //   For "status," use a union of literals to declare valid status options:

// // "started" or "stopped"
//   status: "started" | "stopped" = "stopped";
//   // status = "stopped";

//   constructor(make: string, model: string, wheels: number) {
//     this.make = make;
//     this.model = model;
//     this.wheels = wheels;
//   }
//   start() {
//     this.status = "started";
//   }
//   stop() {
//     this.status = "stopped";
//   }
// }

// Modify NCycle to accept a generic type.

class Ncycle<T> {
  make: T | T[]; //Or Array of that type 
  model: T | T[];
  wheels: number;
  // val: T

constructor(make: T, model: T, wheels: number) {
    this.make = make;
    this.model = model;
    this.wheels = wheels;
  }
  getMake(): T | T[] {
    return this.make;
  }
  getModel(): T | T[] {
    return this.model;
  }
  getWheels(): number {
    return this.wheels;
  }
set(newMake: T, newModel: T, newWheels: number) {
    this.make = newMake 
    this.model = newModel 
    this.wheels = newWheels;
}
// Create a new method print, which returns nothing and has a single 
// number parameter (either optional or defaulted to 0)
print(number: number = 0) {
  // console.log(number);
  // if(!typeof this.make === "array" && !typeof this.model ==="array"){

}
}

// typof this.make ===
// const b = new Ncycle<string>
// (  "Trek",  "FX", 2);




// class Entity<T> {
//   val: T;
//   constructor(val: T) {
//     this.val = val;
//   }
//   get(): T {
//     return this.val;
//   }
//   set(newVal: T) {
//     this.val = newVal;
//   }
// }
