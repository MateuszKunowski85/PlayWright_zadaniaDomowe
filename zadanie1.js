//Zadanka


//Exercise 1

const arra = [2,'a', false, null];

const arrLast = arra[arra.length -1];

console.log(arrLast);

//Exercise 2

const temperutra = 12;

if (temperutra < 0) {
    console.log("Mróz! Ubierz się ciepło!")
} else if (temperutra <= 15) {
    console.log("Chłodno. Przyda się kurtka.")
} else {
    console.log("Ciepło! Zostaw kurtkę w domu.")
};

//Exercise 3

//first

for (let i = 0; i <= 20; i++) {
    console.log(i++)
}

//second 

for (let i = 0; i <= 20; i+=2) {
    console.log(i)
}
