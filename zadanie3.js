// Klasa bazowa (rodzic)
class Device {
    constructor(name, brand) {
      this.name = name;
      this.brand = brand;
    }
  
    info() {
      console.log(`Urządzenie: ${this.name}, producent: ${this.brand}.`);
    }
  }
  
  // Klasa pochodna (dziecko)
  class Laptop extends Device {
    constructor(name, brand, ram) {
      super(name, brand);
      this.ram = ram;
    }
  
    start() {
      console.log(`Laptop uruchomiony. Pamięć RAM: ${this.ram} GB.`);
    }
  }
  
  // Obiekt klasy Laptop
  const laptop = new Laptop("ThinkPad", "Lenovo", 16);
  
  // Metoda klasy Device
  laptop.info();
  
  // Metoda klasy Laptop
  laptop.start();