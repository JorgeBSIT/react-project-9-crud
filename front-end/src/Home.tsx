import axios from 'axios';
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone: string
}

function Home() {
    const [student, setStudent] = React.useState<Student[]>([]);

    useEffect(() => {
        axios.get("http://localhost:8800/student")
        .then(res => setStudent(res.data))
        .catch(err => console.log(err));
    }, []);

    const handleDelete = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    axios
      .delete(`http://localhost:8800/delete/${id}`)
      .then(() => {
        setStudent(prev =>
          prev.filter(student => student.id !== id)
        );
      })
      .catch(err => console.error(err));
  };

    return (
        <>
        <div>
            <h1>Student List</h1>
        </div>

        <div>
            <button>
                <Link to="/Create">Create</Link>
            </button>
        </div>

        <div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        student.map((data) => (
                            <tr key={data.id}>
                                <td>{data.id}</td>
                                <td>{data.name}</td>
                                <td>{data.course}</td>
                                <td>{data.email}</td>
                                <td>{data.phone}</td>
                                <td>
                                    <Link to={`/read/${data.id}`}>
                                        <button>Read</button>
                                    </Link>
                                    <Link to={`/update/${data.id}`}>
                                        <button>Update</button>
                                    </Link>
                                    <button onClick={() => handleDelete(data.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
        </>
    )
}

export default Home