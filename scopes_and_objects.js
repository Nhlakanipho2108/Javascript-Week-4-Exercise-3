
// TODO: Create a global variable called globalCount
let globalCount = 10;


// TODO: Create a function that demonstrates local scope
function localScopeExample() {
    let localCount = 5; // Local variable

    console.log("Inside function:");
    console.log("Global Count:", globalCount);
    console.log("Local Count:", localCount);
}

localScopeExample();


// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    let localCount = 20; // Local variable

    globalCount += 5; // Modifies global variable
    localCount += 5;  // Modifies local variable

    console.log("Modified Global Count:", globalCount);
    console.log("Modified Local Count:", localCount);
}

modifyVariables();

console.log("Global Count Outside Function:", globalCount);

// This would cause an error because localCount only exists inside the function
// console.log(localCount);



// TODO: Create a Student constructor function
function Student(firstName, lastName, age, course) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.course = course;

    this.introduce = function () {
        console.log(
            "Hi, my name is " +
            this.firstName +
            " " +
            this.lastName +
            " and I study " +
            this.course
        );
    };
}


// TODO: Create several student instances
let student1 = new Student("Nhlakanipho", "Luthuli", 25, "Software Development");
let student2 = new Student("Sarah", "Johnson", 21, "Cyber Security");
let student3 = new Student("David", "Smith", 23, "Data Science");

student1.introduce();
student2.introduce();
student3.introduce();



// TODO: Create an object literal with nested properties
let school = {
    name: "Tech Academy",
    location: "Durban",

    principal: {
        firstName: "John",
        lastName: "Doe"
    },

    students: {
        total: 500,
        topStudent: {
            firstName: "Nhlakanipho",
            course: "Software Development"
        }
    }
};

console.log(school);

// Access nested properties
console.log(school.principal.firstName);
console.log(school.students.topStudent.course);