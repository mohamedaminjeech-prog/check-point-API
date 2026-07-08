import axios from 'axios';
import React, { useEffect, useState } from 'react'
import UserCard from './UserCard';

const UserList = () => {
    const [users, setUsers] =useState([])
    useEffect(() => {
      axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res) => {setUsers(res.data)})
        .catch((err) => {console.log(err)})

    }, [])
    console.log(users)
  return (
    <div className='container d-flex flex-wrap justify-content-center gap-5 mt-5'>
        {users.map((user) => (
            <UserCard key={user.id} user={user} />
        ))}
    </div>
)
}
export default UserList