import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'

const DonneUser = () => {
    const navigate = useNavigate()
    const {id}= useParams()
    const [user, setUser] = useState({})
    useEffect(() => {
       axios
         .get(`https://jsonplaceholder.typicode.com/users/${id}`)
         .then((req) => {
           setUser(req.data);
         })
         .catch((err) => {
           console.log(err);
         });
    }, [])
  return (
    <div>
      <Button onClick={() => navigate(-1)}>back</Button>
      <div className="d-flex flex-column align-items-center mt-4">
        <h1>{user?.name}</h1>
        <p>{user?.email}</p>
        <img src={user?.website} alt={user?.name} className="img-fluid" />
      </div>
    </div>
  );
}

export default DonneUser