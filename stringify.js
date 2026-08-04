function updatePerson(obj,key,value){
    let newPerson = JSON.parse(JSON.stringify(obj));
    newPerson[key]=value;
    return newPerson;
}
let person={
    name:"abdullah",
    age:22,
    city:"lahore"
};
let updatedPerson = updatePerson(person,"age",31);
console.log("orignal object");
console.log(person);
console.log("updated object");
console.log(updatedPerson);