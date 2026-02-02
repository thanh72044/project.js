const User = {
    name: "John",
    age: 30,
    isAdmin: true
}

function getUser(){
    return "my name is:" + User.name
}


function getUsers(person:{name2: "thanh", age2: 11}){
    return person.age2
}

function createUser({name3, age}: {name3: string, age: number}){}
createUser({name3: "thanh", age: 11})



export{}


function createCourse():{name3: string, age: number} {
    return {name3: "thanh", age: 11}
    
}