class Classroom {
  constructor(teacher) {
    this.teacher = teacher;
    this.students = [];
  }

  addStudent(student) {
    this.students.push(student);
  }

  listMembers() {
    console.log("Teacher:", this.teacher.getInfo());
    this.students.forEach((student) => {
      console.log(student.getInfo());
    });
  }

  findStudent(name) {
    return this.students.find((student) => student.name === name);
  }

  averageAge() {
    if (this.students.length === 0) return 0;
    const total = this.students.reduce((sum, s) => sum + s.age, 0);
    return total / this.students.length;
  }
}

export default Classroom;
