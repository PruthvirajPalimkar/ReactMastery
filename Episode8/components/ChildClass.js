import React from "react"

class ChildClass extends React.Component{
    constructor(props){
        super(props);
        console.log(this.props.name+" Grand child contructor");
    }

    componentDidMount(){
        console.log(this.props.name+" component did mount");
    }
    render(){
        console.log(this.props.name+" Grand child Render");
        return(
            <>
            <h1>
                Grand child
            </h1>
            </>
        )
    }
}


export default ChildClass;