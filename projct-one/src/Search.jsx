import {useState} from 'react';
export default function Search(){

    const [find,setFind]=useState("");
    const name=["john","michael","susan","david","lisa"];
    const student=name.filter(names=>names.toLowerCase().includes(find.toLowerCase()));
    return(
        <div>
            <h2> demo to show search</h2>
            <input type="text"
            placeholder='enter key to search'
            value={find}
            onChange={(e)=>setFind(e.target.value)}/>
            <ul>
                {student.map((item,index)=>(
                    <li key={index}>
                        <span>{item}</span>
                        </li>)
                )}
            </ul>
        </div>
    )
}