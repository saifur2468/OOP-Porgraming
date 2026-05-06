// Abstract class
abstract class Person {
  private _name: string;
  private _age: number;

  constructor(name: string, age: number) {
    this._name = name;
    this._age = age;
  }

  get name(): string {
    return this._name;
  }

  get age(): number {
    return this._age;
  }

  // Abstract method
  abstract getDescription(): string;
}

// Student class (Inheritance)
class Student extends Person {
  private _grade: number;

  constructor(name: string, age: number, grade: number) {
    super(name, age);
    this._grade = grade;
  }

  get grade(): number {
    return this._grade;
  }

  
  getDescription(): string {
    return `Student: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Teacher class (Inheritance)
class Teacher extends Person {
  private _subject: string;

  constructor(name: string, age: number, subject: string) {
    super(name, age);
    this._subject = subject;
  }

  get subject(): string {
    return this._subject;
  }

 
  getDescription(): string {
    return `Teacher: ${this.name}, Age: ${this.age}, Subject: ${this.subject}`;
  }
}

const student = new Student("Alice", 20, 90);
const teacher = new Teacher("Bob", 45, "Mathematics");

console.log(student.getDescription()); 
console.log(teacher.getDescription()); 


console.log(student.name); 
console.log(teacher.subject); 