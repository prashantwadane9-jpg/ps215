import { useState, useEffect } from "react";

function Personal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobNo, setMobNo] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    setName("Prashant");
    setEmail("prashantwadane@gmail.com");
    setMobNo("9970915414");
    setCourse("JAVA");
  }, []);

  return (
    <div>
      <table border="2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mob No</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{name}</td>
            <td>{email}</td>
            <td>{mobNo}</td>
            <td>{course}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Personal;
