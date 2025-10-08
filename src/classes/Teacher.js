import Person from "./Person";

class Teacher extends Person {
  constructor(name, age, subject, salary) {
    super(name, age);
    this.subject = subject;
    this.salary = salary;
  }

  teach() {
    return `${this.name} is teaching ${this.subject}.`;
  }

  getInfo() {
    return `Teacher: ${this.name}, Subject: ${this.subject}, Salary: $${this.salary}`;
  }
}

export default Teacher;
