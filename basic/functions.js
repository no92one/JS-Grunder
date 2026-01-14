const person = {
    name: "Ben",
    sayHi() {
        let name = "Kalle"
        console.log(`Hi there ${this.name}! Hi there ${name}!`)
    },
    sayHi2() {
        this.sayHi()
        let name = "Bengt"
        console.log(`Hi there ${this.name}! Hi there ${name}!`)
    },
    sayHi3() {
        person.sayHi()
        let name = "Bengt"
        console.log(`Hi there ${this.name}! Hi there ${name}!`)
    }
}

// person.sayHi()

person.name = 20

// person.sayHi()

// person.sayHi2()

person.sayHi3()

