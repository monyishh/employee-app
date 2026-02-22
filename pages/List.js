import { useNavigate } from "react-router-dom";

export default function List(){
  const nav=useNavigate();

  const data=[
    {name:"John",city:"Delhi",salary:50000},
    {name:"Aman",city:"Mumbai",salary:60000},
    {name:"Ravi",city:"Chennai",salary:45000},
  ];

  return(
    <div style={{padding:20}}>
      <h2>Employee List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th><th>City</th><th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e,i)=>(
            <tr key={i} onClick={()=>nav("/details",{state:e})}>
              <td>{e.name}</td>
              <td>{e.city}</td>
              <td>{e.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}