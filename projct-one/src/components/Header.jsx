import "./Header.css"
export default function Header(props){
    return(
        <div className="navclass">
        <h1 id="Welcome">Welcome to our first React app</h1>
        <h1>{props.title}</h1>
        <nav id="navBar">
            <a href="#">About us</a>
            <a href="#">Services</a>
            <a href="#">Blog</a>
            <a href="#">Gallery</a>
            <a href="#">Help</a>    
        </nav>
        
        </div>

    )
}