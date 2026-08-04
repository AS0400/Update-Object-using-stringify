function update(obj , key , value) {
let newPerson={
        ...obj
    };
    newPerson[key]=value;
    return newPerson;
}
    let person={
        name:"abdullah",
        age:22,
        city:"lahore"
    };
    let UpdatePerson = update(person , "age" , 31 );
    
    console.log("orignal object");
    console.log(person);

    console.log("updated object");
    console.log(UpdatePerson);

