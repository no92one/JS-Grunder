const todolist = []

function addToList(item){
    todolist.push(item)
}

function addToTopOfList(item){
    todolist.unshift(item)
}

function removeFromBottomOfList() {
    todolist.pop()
}

function removeFromTopmOfList() {
    todolist.shift()
}

function removeFromListByIndex(index){
    return todolist.splice(index, 1)
}

function removeFromListByName(name) {
    const index = todolist.indexOf(name)

    if(index === -1){
        console.log(`Tyvärr, "${name}" fanns inte i listan.`)
    } else {
        return removeFromListByIndex(index)
    }
}

addToList("Handla mjölk")
addToList("Hämta barn")
addToList("Lämna barnen hos mormor")
addToList("Sälj bilen")

console.log(todolist)

addToTopOfList("Avsluta parkering")

console.log(todolist)

removeFromBottomOfList()

console.log(todolist)

removeFromTopmOfList()

console.log(todolist)

console.log(removeFromListByIndex(1))

console.log(todolist)

removeFromListByName("Handla godis.")

console.log(removeFromListByName("Handla mjölk"))

console.log(todolist)
