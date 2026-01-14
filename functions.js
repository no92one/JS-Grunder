const person = {
    name: "Ben",
    sayHi() {
        let name = "Kalle"
        console.log(`Hi there ${this.name}! Hi there ${name}!`)
    }
}

person.sayHi()

person.name = "Linus"

person.sayHi()

console.log(person.sayHi)