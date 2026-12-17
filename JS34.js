let person = {
    firstName: "Rahul",
    lastName: "Sharma",

    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

console.log(person.fullName());
