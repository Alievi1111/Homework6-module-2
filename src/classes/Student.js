import Person from "./Person";

class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
    this.subjects = [];
  }

  study(subject) {
    if (!this.subjects.includes(subject)) {
      this.subjects.push(subject);
    }
  }

  getInfo() {
    const subjects =
      this.subjects.length > 0 ? this.subjects.join(", ") : "None";
    return `Student: ${this.name}, Grade: ${this.grade}, Subjects: ${subjects}`;
  }
}

export default Student;
