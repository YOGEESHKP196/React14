const users = [
  {id:1, name:'john', age:30},
  {id:2, name:'jane', age:25},
  {id:3, name:'doe', age:20}
]

function Userlist(){
  return(
    <>
    <ul>
      {users.map(user => <li>{user.name} is {user.age} years old</li>)}
    </ul>
    </>
  );
}

export default Userlist;