import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

interface CreateProps {
  name: string;
  course: string;
  email: string;
  phone: string;
}


function Create() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        course: "",
        email: "",
        phone: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        axios
        .post("http://localhost:8800/create", formData)
        .then(() => {
            navigate("/");
        })
        .catch(err => console.error(err));
    };

    return (
    <div style={{ padding: "20px" }}>
        <h1>Add Student</h1>

        <form onSubmit={handleSubmit}>
        <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
        />
        <br /><br />

        <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
        />
        <br /><br />

        <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
        />
        <br /><br />

        <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Save</button>
        </form>
    </div>
    );
}

export default Create;
