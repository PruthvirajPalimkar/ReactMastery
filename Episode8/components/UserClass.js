import React from "react";
import ChildClass from "./ChildClass";

class UserClass extends React.Component{

    constructor(props){
        super(props);
        console.log(this.props.name+" Child constructor");

        // this.state ={
        //     count: 0,
        //     count1: 1,
        // }
        this.state ={
            userInfo: {
                name: "dummy",
                location: "dummy"
            }
        }
    }
    
 componentDidMount(){
            // const response = await fetch("https://api.github.com/users/pruthvirajpalimkar");
            // const json = await response.json();
            // this.setState({
            //     userInfo: json,
            // })
            // this.timer = setInterval(() => {
            //     console.log("Hellow world");
            // }, 1000)
            console.log(this.props.name+" child component did mount");
        }

    componentDidUpdate(){
        console.log(this.props.name,"component did Update!")
    }

    componentWillUnmount(){
        clearInterval(this.timer);
        console.log("cleared!!!!");
    }
    render() {
        const {name, location, avatar_url} = this.state.userInfo;

        return (
            <div>
                <img src = {avatar_url}/>
                <h1>{name}</h1>
                <h1>{location}</h1>
            </div>
        )
        // console.log(this.props.name+" Child Render ")
        // const {name, location, role} = this.props;
        // return (
        //     <div className="user-card">
        //         <h1>Count: {this.state.count}</h1>
        //         <h1>Count1: {this.state.count1}</h1>

        //         <button className="filter-btn" onClick={
        //             () => {
        //                 this.setState({
        //                     count: this.state.count + 1,
        //                     count1: this.state.count1 + 1,
        //                 })
        //             }
        //         }>Increment Count</button>
        //         <h1>Name: {name}</h1>
        //         <h1>Location {location}</h1>
        //         <h1>Role {role}</h1>
        //         <ChildClass name={this.props.name}/>
        //         <ChildClass name={this.props.name+"2"}/>
        //     </div>
        // )
    }
}

export default UserClass;














