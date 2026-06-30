export const revalidate = 30;

import React from 'react'
import Link from 'next/link'

const allUsers = async () => {
  console.log("fetching users data");
  const users = await fetch('https://restapi-employeedetails.org/api/Home');
  console.log(users, "usersdata");
  // const users = await fetch('http://localhost:3000/usersApi/getAllUsers', {
  //   cache: 'no-store',
  // });
  // const response = await fetch("https://restapi-employeedetails.org/api/Home");
  return users.json();
};

export default async function page() {
  const usersData = await allUsers();
  console.log(usersData);
  return (
    <div>
      <h1>Crickets List</h1>  
      {usersData.map((user, index) => (
        <div key={user.id}>
          <Link href={`/users/${user.id}`}>{index + 1}) {user.name}</Link>
        </div>
      ))}
    </div>
  );
}
