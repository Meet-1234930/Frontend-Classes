export default function Registration(){
    return(
        <div>
        <form action="onSubmit">
            <label>Enter your Name: </label>
            <input type="text" placeholder="First Name" />
            <br></br>
            <label>Enter your Email: </label>
            <input type="email" placeholder="Email" />
            <br></br>
            <label>Enter your Password: </label>
            <input type="password" placeholder="Password" />
            <br></br>
            <button type="submit">Register</button>
        </form>
        </div>
        
    )
}