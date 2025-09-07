class Vehicle {
  constructor(brand, name) {
    this.name = name;
    this.brand = brand
  }

  showName() {
    console.log('Name:', this.name);
  }
}
const myCar1 = new Vehicle("Merc", 'amg');
myCar1.showName();

// Thừa kế
class Moto extends Vehicle {
  constructor(brand, name, vehicleDisplacement) {
    super(brand, name);
    this.vehicleDisplacement = vehicleDisplacement
  }

  showName() { // ghi đè showName của class cha
    console.log('Brand:', this.brand, 'Name:', this.name, this.vehicleDisplacement);
  }
}

const harley = new Moto('harley davidson', 'FAT BOY', 1868);
harley.showName();
harley.hello();