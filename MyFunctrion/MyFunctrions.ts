function addTwo(num: number): number{
    return num + 2
    //return "2";
} 

//let a = addTwo("5")
export{}

function ToUpper(val: string) {
    return val.toUpperCase()
    
}

ToUpper("5")

function ToUppers(name: number, email: string, login: boolean){

}
ToUppers(1, "2", true)

let loginUser = (name: string, email: number, ispaid: boolean = false) => {
}
loginUser("1", 2)


function getValue(myVal: number){
 if(myVal >5){
    return true
 }
    return "200"
}

const getHeloo = (h : string): string =>{
return " "
}


//const hero = [ "A", "B", "C"]
const hero = [ 1,2,3]
hero.map((hero):string =>{
    return `he is a ${hero}` 
})


function consolErr(err: string): void{
console.log(err)
}

function handleErr(err: string): never{
throw new Error(err)
}



