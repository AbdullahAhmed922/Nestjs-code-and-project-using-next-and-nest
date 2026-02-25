import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' }, 
    ]
    getAllStudent(){
        return this.students
    }
    getStudentById(id:number){
        const student = this.students.find((student)=>student.id ===id)
        if(!student) throw new NotFoundException('Student not found')
            return student
    }

    createStudent(data:{name: string; age: number}){
        const newStudent ={
            id: Date.now(),
            ...data
        }
        this.students.push(newStudent)
        return newStudent
    }

    updateStudent(id: number, data: {name:string; age:number}){
        const index = this.students.findIndex((student)=> student.id === id)
        if(index === -1) throw new NotFoundException('Student NNot Found')
         this.students[index] = {id, ...data}
        return this.students[index]   
    }

    patchStudent(id:number,data:Partial<{name: string; age: number}>){
        const student = this.getStudentById(id)
        Object.assign(student, data);
        return student             
    }

    deleteStudent(id: number){
         const index = this.students.findIndex((student)=> student.id === id)
        if(index === -1) throw new NotFoundException('Student Not Found')
            const deleted =this.students.splice(index , 1 )
            return {message: 'Student Deleted',student: deleted[0]}
            
        }
}
