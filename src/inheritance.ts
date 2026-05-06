class person {
    name:string;

    constructor(name:string){
        this.name = name;
    }

    greet() : void{
        console.log(`hello,my name is saifur Rahman `);

    }
}

class student extends person {
    studentId: number;

    constructor(name:string,studentId:number){
       super(name);
       this.studentId = studentId;
    }
    showInfo():void{
        console.log(`ID:${this.studentId}`);
    }
}

const student1 = new student("saifur",101);
student1.greet();
student1.showInfo();