import React from 'react';
import ReactDOM from 'react-dom/client';
import {Header} from '../components/Header';
import Header from'../components/Header';
import {Body} from '../components/Body';
import About from '../components/About';
import {Contact} from '../components/Contact';
import Error from '../components/Error';
import RestaurantMenu from '../components/RestaurantMenu';
import {createBrowserRouter, RouterProvider, Outlet} from "react-router-dom";

// const heading = React.createElement("h1", {id: "heading", xyz: "abc"}, "Hellow World from React!!!!");
// console.log("heading: ",heading)
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(heading);

{/* <div id="parent">
    <div id="child">
        <h1>I'm h1 tag</h1> 
        <h2>I'm h2 tag</h2>
    </div>
     <div id="child2">
        <h1>I'm h1 tag</h1>
        <h2>I'm h2 tag</h2>
    </div>
</div> */}

// const parent = React.createElement("div", {id: "parent"}, 
//     [
//     React.createElement("div", {id: "child", key: "child-1"}, 
//         [
//             React.createElement("h1", {key: "h1-1"}, "I am a H1 tag namaste"), 
//             React.createElement("h2", {key: "h2-1"}, "I am a H2 tag")
//         ]),
//     React.createElement("div", {id: "child", key: "child-2"}, 
//         [
//             React.createElement("h1", {key: "h1-2"}, "I am a H1 tag"), 
//             React.createElement("h2", {key: "h2-2"}, "I am a H2 tag")
//         ])        
// ]);

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(parent);

// jsx is not a valid js (transpiled before it reaches JS) - PARCEL - BABEL

// JSX => React.createElement => Object => HTMLElement(render)
// Babel convert JSX to react code 
// const jsxHeading = <h1>Namaste React using the JSX</h1>

// React Element
// const heading = (
//     <h1 className="head" tabIndex="">Namaste React using JSX</h1>
// );

// const Title = () => (
//     <h1 className="title">I am title component for testing component composition</h1>
// )
// React Functional Component
// const HeadingComponent = () => {
//     return <h1 className="heading">Namaste React Functional Component</h1>;
// };

// const HeadingComponent2 = () => (
//     <h1 className="heading">Namaste react Functional Component</h1>
// )
//this both are considered as React Function component both are same

//component composition
// const HeadingComponent2 = () => (
//     <div id="container">
//         <Title/>
//         <h1 className="heading">Namaste react Functional Component</h1>
//     </div>
// )
// const number = 1000;
// const data = api.getData(); // fake api 
// const HeadingComponent2 = () => (
//     <>
//     <h1>{console.log(number)}</h1>
//         <Title/>
//         <Title></Title>
//         {Title()}
//         {heading}
//         {/* {data}  for eg if that api giving some maliscious data which may steal access and get cookies, session storage, local storage, So JSX doesn't blindly run that it sanitizes all the data and then it runs so it prevents cross side scripting attacks for you */}
//         <h1 className="heading">Namaste react Functional Component</h1>
//     </>
// )
// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(jsxHeading);
// root.render(<HeadingComponent2/>)  //this is how you render functional component

/** Planning
* Header
*   -Logo
    -Nav Items
  Body
    -Search
    -RestaurantContainer
     -Restaurant Card
  Footer
   -Copy right
   -Links
   -Address
   -Contact
*/

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Outlet />
        </div>

    )
}

const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout/>,
        children: [
                {
                    path: '/',
                    element: <Body/>
                },            
                {
                    path: '/about',
                    element: <About/>
                },
                {
                    path: '/contact',
                    element: <Contact/>
                },
                {
                    path: 'restaurants/:resId',
                    element: <RestaurantMenu/>
                }
            ],
                errorElement: <Error/>
            },

])
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<RouterProvider router={appRouter}/>)