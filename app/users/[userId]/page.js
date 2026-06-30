export const revalidate = 30;

import React from 'react'
import Link from 'next/link'

// const allUsers = async () => {
//     var users = await fetch('http://localhost:3000/usersApi/getAllUsers');
//     users = await users.json();
//     return users;
// }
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
export default async function page(props) {
    var usersData = await allUsers();
    usersData = usersData.filter(user => user.id == props.params.userId);
    console.log(usersData);
  return (
    <div>
        <h1>Cricketer Info</h1>
      {usersData.map(function(user){
        return <div key={user.id}>
            <h1>
                Name : {user.name}
            </h1>
            <h1>
                Age : {user.age}
            </h1>
        </div>
      })}  
    </div>
  )
}

export async function generateStaticParams(){
    var users = await allUsers();   
    return users.map(function(user){
       return {userId : user.id.toString()}
    })
}
