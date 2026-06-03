import {User} from "./User"
import UserClass from "./UserClass"
import {useEffect} from "react"

const About = () => {

    useEffect(() =>{
        const timer = setInterval(() => {
            console.log("hellow!!!!");
        }, 1000);

    return() =>{
        clearInterval(timer);
        console.log("cleared!!!!!")
    }
    },[])
    return (
        <div className='about'>
        <h1>About</h1>
        <h2>this is about page</h2>
        {/* <User name={"pruthvi Raj function"} location={"zahirabad function"} role={"SDE function"}/>
        <UserClass name={"pruthvi Raj Class"} location={"zahirabad class"} role={"SDE class"}/> */}
        </div>
    )
}

export default About;

// import {User} from "./User"
// import UserClass from "./UserClass"
// import React from "react";

// class About extends React.Component{
//     constructor(props){
//         super(props);
//         console.log("parent constructor");
//     }

//     componentDidMount(){
//         console.log("Parent component did mount")
//     }
//     render(){
//         console.log("parent Render")
//         return (
//             <div className='about'>
//             <h1>About</h1>
//             <h2>this is about page</h2>
//             <UserClass name={"first"} location={"zahirabad class"} role={"SDE class"}/>
//             {/* <UserClass name={"second"} location={"zahirabad class"} role={"SDE class"}/>
//             <UserClass name={"third"} location={"zahirabad class"} role={"SDE class"}/> */}
//             </div>
//         )
//     }
// }

// export default About;