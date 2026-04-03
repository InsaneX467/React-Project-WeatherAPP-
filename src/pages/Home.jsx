import { useState } from "react";

export default function Home(){

const [Home , setHome ]=useState(0);

    return(
        <div className="home">
            <div className="Heading">
                <h1>ABOUT ME</h1>
            </div>
            <br/>
            <div className="text">
            <p>
                Hi , I'm Prantik Niloy Bayan. I am a CSE student who loves coding , editing , and learning new technologies . My goal is to become a skilled developer and earn through my skills .
            </p>
            </div>
            <br/>
            <div>
            <pre>Like Count :  {Home}</pre>
                <button onClick={()=> setHome(Home+1)}>
                    Tap to Like
                </button>
            </div>
        </div>
    );
}