"use client";

import { useEffect, useState } from "react";

type Student = {
  id: number
  name: string
  course: string
}

export default function StudentsPage() {

  const [students,setStudents] = useState<Student[]>([])
  const [name,setName] = useState("")
  const [course,setCourse] = useState("")

  const [editId,setEditId] = useState<number | null>(null)
  const [originalStudent,setOriginalStudent] = useState<Student | null>(null)


  async function loadStudents(){

    const res = await fetch("/api/students")
    const data = await res.json()

    setStudents(data)
  }

  useEffect(()=>{
    loadStudents()
  },[])


  async function addStudent(){

    await fetch("/api/students",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ name,course })
    })

    setName("")
    setCourse("")

    loadStudents()
  }


  function startEdit(student:Student){

    setEditId(student.id)
    setOriginalStudent({...student})
  }


  function updateCell(index:number,field:keyof Student,value:string){

    const updated=[...students]

    updated[index]={
      ...updated[index],
      [field]:value
    }

    setStudents(updated)
  }


  async function saveStudent(student:Student){

    await fetch("/api/students",{
      method:"PUT",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify(student)
    })

    setEditId(null)
    setOriginalStudent(null)

    loadStudents()
  }


  function cancelEdit(){

    if(!originalStudent) return

    const restored = students.map((s)=>{

      if(s.id === originalStudent.id){
        return originalStudent
      }

      return s
    })

    setStudents(restored)

    setEditId(null)
    setOriginalStudent(null)
  }


  async function deleteStudent(id:number){

    await fetch("/api/students",{
      method:"DELETE",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ id })
    })

    loadStudents()
  }


  return (

    <div className="container">

      <h1 className="title">Student Management</h1>

      <div className="form">

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Course"
          value={course}
          onChange={(e)=>setCourse(e.target.value)}
        />

        <button className="addBtn" onClick={addStudent}>
          Add Student
        </button>

      </div>


      <table className="studentTable">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((s,index)=>(
            <tr
              key={s.id}
              className={editId===s.id ? "editingRow" : ""}
            >

              <td>{s.id}</td>

              <td
                contentEditable={editId===s.id}
                suppressContentEditableWarning
                onBlur={(e)=>updateCell(index,"name",e.currentTarget.textContent || "")}
              >
                {s.name}
              </td>

              <td
                contentEditable={editId===s.id}
                suppressContentEditableWarning
                onBlur={(e)=>updateCell(index,"course",e.currentTarget.textContent || "")}
              >
                {s.course}
              </td>

              <td>

                {editId===s.id ? (

                  <>
                    <button className="saveBtn" onClick={()=>saveStudent(s)}>
                      Save
                    </button>

                    <button className="cancelBtn" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>

                ) : (

                  <>
                    <button className="editBtn" onClick={()=>startEdit(s)}>
                      Edit
                    </button>

                    <button className="deleteBtn" onClick={()=>deleteStudent(s.id)}>
                      Delete
                    </button>
                  </>

                )}

              </td>

            </tr>
          ))}

        </tbody>

      </table>


      <style jsx>{`

        .container{
          max-width:900px;
          margin:auto;
          font-family:Arial;
        }

        .title{
          text-align:center;
          margin-bottom:20px;
        }

        .form{
          display:flex;
          gap:10px;
          margin-bottom:20px;
        }

        input{
          padding:8px;
          border:1px solid #ccc;
          border-radius:5px;
        }

        .studentTable{
          width:100%;
          border-collapse:collapse;
        }

        .studentTable th{
          background:#2c3e50;
          color:white;
          padding:10px;
        }

        .studentTable td{
          padding:10px;
          border-bottom:1px solid #ddd;
        }

        /* Hover row highlight */

        .studentTable tr:hover{
          background:#1e40af;
          color:white;
        }

        /* Editing row highlight */

        .editingRow{
          background:#1e40af;
          color:white;
          font-weight:500;
        }

        .editingRow td{
          color:white;
        }

        /* Editable cell styling */

        .editingRow td[contenteditable="true"]{
          outline:2px solid white;
          background:#1e3a8a;
        }

        button{
          padding:6px 10px;
          border:none;
          border-radius:5px;
          margin-right:5px;
          cursor:pointer;
        }

        .addBtn{
          background:#27ae60;
          color:white;
        }

        .editBtn{
          background:#2980b9;
          color:white;
        }

        .deleteBtn{
          background:#c0392b;
          color:white;
        }

        .saveBtn{
          background:#27ae60;
          color:white;
        }

        .cancelBtn{
          background:#7f8c8d;
          color:white;
        }

      `}</style>

    </div>
  )
}