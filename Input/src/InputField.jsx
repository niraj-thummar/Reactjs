import React, { useState } from 'react'

function InputField() {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    city: "",
    collage: "",
    mobile: ""
  });

  const [studentList, setStudentList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddEdit = () => {
  if (!student.name || !student.roll || !student.city || !student.mobile || !student.collage) {
    alert("Enter all fields");
  } else {
    if (editIndex == null) {
      setStudentList([...studentList, student]);
    } else {
      const copyList = [...studentList];  
      copyList[editIndex] = student;       
      setStudentList(copyList);
      setEditIndex(null);
    }
    setStudent({ name: "", roll: "", city: "", collage: "", mobile: "" });
  }
};



      const handleDelete = (index) => {
        const list1 = studentList.slice(0,index);
        const list2 = studentList.slice(index+1);
        setStudentList([...list1, ...list2]);
    };

  return (
    <div>
      <input placeholder='enter name' type="text" value={student.name}
        onChange={(e) => setStudent({ ...student, name: e.target.value })} /> <br />

      <input placeholder='enter roll' type="text" value={student.roll}
        onChange={(e) => setStudent({ ...student, roll: e.target.value })} /> <br />

      <input placeholder='enter city' type="text" value={student.city}
        onChange={(e) => setStudent({ ...student, city: e.target.value })} /> <br />

      <input placeholder='enter collage' type="text" value={student.collage}
        onChange={(e) => setStudent({ ...student, collage: e.target.value })} /> <br />

      <input placeholder='enter mobile' type="tel" value={student.mobile}
        onChange={(e) => setStudent({ ...student, mobile: e.target.value })} /> <br />

      <button onClick={handleAddEdit}>
        {
          editIndex == null ? "Add" : "edit"
        }
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>City</th>
            <th>Collage</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {studentList.map((stu, index) => (
            <tr key={index}>
              <td>{stu.name}</td>
              <td>{stu.roll}</td>
              <td>{stu.city}</td>
              <td>{stu.collage}</td>
              <td>{stu.mobile}</td>
              <td><button
               onClick={
                ()=>{
                  setEditIndex(index)
                  setStudent(stu)
                }
                 
              }
              >edit</button></td>
              <td><button onClick={()=>{handleDelete(index)}}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default InputField
