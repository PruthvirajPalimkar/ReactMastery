NPM & Parcel Notes (Hinglish)
1. Initialize NPM
npm init

Ye command package.json file create karti hai.

2. What is package.json?

package.json project ka configuration file hota hai.

Isme store hota hai:

Project name
Version
Dependencies
Scripts
Project configuration

Simple words mein:

package.json project ka blueprint hai.

3. Bundler Kya Hota Hai?

Hamari application ko production ke liye package aur optimize karta hai.

Popular bundlers:

Webpack
Parcel
Vite

Example:

Code → Bundler → Optimized Production Build
4. Dependencies Ke Types
Dev Dependency

Sirf development ke time required hoti hai.

Example:

npm install -D parcel

Ya

npm install --save-dev parcel

Parcel production server par run nahi hota, sirf build banata hai.

Isliye ye dev dependency hai.

Normal Dependency

Development aur Production dono mein required hoti hai.

Example:

npm install react
npm install react-dom

React application production mein bhi use hoti hai.

Isliye ye normal dependency hai.

5. Caret (^) vs Tilde (~)

Example:

"parcel": "^2.16.4"
Caret (^)

Allow karta hai:

✅ Patch Updates

2.16.4 → 2.16.5

✅ Minor Updates

2.16.4 → 2.17.0

❌ Major Updates

2.16.4 → 3.0.0

Most commonly used.

Tilde (~)

Example:

"parcel": "~2.16.4"

Allow karta hai:

✅ Patch Updates

2.16.4 → 2.16.5

❌ Minor Updates

2.16.4 → 2.17.0

❌ Major Updates

2.16.4 → 3.0.0
6. node_modules Mein Itni Saari Files Kyun Aati Hain?

Hum sirf Parcel install karte hain:

npm install -D parcel

Lekin Parcel bhi dusre packages use karta hai.

Aur wo packages bhi aur packages use karte hain.

Example:

Project
   ↓
Parcel
   ↓
Package A
   ↓
Package B
   ↓
Package C

Isko bolte hain:

Transitive Dependency

Isi wajah se node_modules bahut bada hota hai.

7. node_modules GitHub Par Push Kyun Nahi Karte?

node_modules bahut heavy folder hota hai.

Hum generally sirf ye files push karte hain:

package.json
package-lock.json

Aur .gitignore mein add karte hain:

node_modules

Baad mein dependencies dubara install kar sakte hain:

npm install

NPM package.json aur package-lock.json padhkar sab packages install kar deta hai.

8. NPX Kya Hai?

NPX package execute karne ke liye use hota hai.

Example:

npx parcel index.html

Meaning:

Parcel ko execute karo.

Simple yaad rakho:

npm = Install Package

npx = Execute Package
9. React Install Karna
npm install react
npm install react-dom
10. Parcel Features

Parcel provide karta hai:

Dev Build

Development build create karta hai.

Local Server

Application local machine par run karne deta hai.

HMR (Hot Module Replacement)

Page reload kiye bina changes update kar deta hai.

Bahut fast development experience.

File Watching

Files monitor karta rehta hai.

Change detect hote hi automatically rebuild karta hai.

Caching

Previous build cache karta hai.

Next build faster ho jati hai.

Image Optimization

Images optimize karta hai.

Minification

Extra spaces aur comments remove karta hai.

// Before

const name = "Pruthvi";

// After

const name="Pruthvi";
Bundling

Multiple files ko combine karta hai.

Compression

File size reduce karta hai.

Code Splitting

Sirf required code load karta hai.

Performance improve hoti hai.

Differential Bundling

Modern aur old browsers ke liye alag bundles create karta hai.

Error Diagnostics

Useful error messages deta hai.

HTTPS Support

Local HTTPS support karta hai.

Tree Shaking

Unused code remove karta hai.

Example:

function usedFunction(){}

function unusedFunction(){}

Production build mein:

function unusedFunction(){}

remove ho sakta hai.

Separate Dev & Production Builds

Development aur Production ke liye alag optimized bundles create karta hai.

11. Production Build

Production build generate karne ke liye:

npx parcel build index.html

Ye optimized build create karega.

12. Browserslist

Browserslist batata hai ki application kin browsers ko support karegi.

Example:

"browserslist": [
  "last 2 versions"
]

Meaning:

Chrome → Last 2 versions
Firefox → Last 2 versions
Edge → Last 2 versions
Safari → Last 2 versions

Parcel iske according bundle create karta hai.

Quick Revision
npm init
↓
Creates package.json

npm install
↓
Installs packages

npm install -D parcel
↓
Installs Parcel as Dev Dependency

npm install react react-dom
↓
Installs React

npx parcel index.html
↓
Starts Development Server

npx parcel build index.html
↓
Creates Production Build
Interview One-Liners
package.json

Project ka blueprint/configuration file.

node_modules

Installed packages ka folder.

package-lock.json

Exact versions lock karta hai.

npm

Packages install karta hai.

npx

Packages execute karta hai.

Dev Dependency

Sirf development mein required.

Dependency

Development aur Production dono mein required.

Transitive Dependency

Dependency ki dependency.

Tree Shaking

Unused code remove karna.

HMR

Without page refresh UI update karna.

Parcel

Zero-configuration bundler jo fast builds, HMR, caching, code splitting aur production optimization provide karta hai.


<!-- ********************************************************************************* -->
Parcel fast kyu hai?
Short Answer

Parcel fast hai kyunki ye caching, parallel processing, aur Hot Module Replacement (HMR) use karta hai. Is wajah se code change hone par poora project rebuild nahi hota aur sirf affected files hi update hoti hain.

Detailed Interview Answer

Parcel ek zero-configuration bundler hai jo performance par focus karta hai. Ye caching use karta hai jisse repeated builds faster ho jati hain. Iska file-watching system bahut efficient hai (native code use karta hai), aur HMR ke through sirf changed modules ko update karta hai bina poora page reload kiye. Isliye development experience bahut fast hota hai.

Features Jo Parcel Ko Fast Banati Hain
1. Caching

Pehli build ke baad Parcel build information cache kar leta hai.

First Build  → 20 sec
Second Build → 3 sec

Kyuki unchanged files dobara process nahi hoti.

2. HMR (Hot Module Replacement)

Code change karte hi:

❌ Poora page reload nahi hota

✅ Sirf changed module update hota hai

Isse development bahut fast lagta hai.

3. Efficient File Watching

Parcel continuously files watch karta hai.

Jaise hi file save karte ho:

Save File
   ↓
Detect Change
   ↓
Rebuild Required Part
   ↓
Update Browser

Poora application rebuild nahi hota.

4. Parallel Processing

Parcel multiple CPU cores ka use kar sakta hai.

File 1 → Core 1
File 2 → Core 2
File 3 → Core 3

Isse build time reduce hota hai.

5. Incremental Builds

Agar ek file change hui hai:

App
 ├─ Header.js
 ├─ Footer.js
 └─ Home.js

Aur sirf Home.js change hui:

✅ Home.js rebuild hogi

❌ Header aur Footer dobara process nahi honge

One-Line Interview Answer

Parcel fast hai because it uses caching, efficient file watching, parallel processing, and Hot Module Replacement, which reduces rebuild time and improves development performance.

Ye answer interview mein kaafi strong mana jata hai kyunki isme caching + HMR + incremental builds teenon cover ho jate hain.

<!-- ***************************************************************************************** -->

React.createElement => Object => HTMLElement(render)

JSX - html like syntax (but not html in js)

React Functional Component - when fucntion return (JSX or reactElement)

what is component composition?
adding one component into another component <title/>

Config driven UI - from api we can make different background color different card item based on location or something it is config driven

we need to pass the key as well to avoid re-rendering of all the listItem, if there is a key and a new item is added so it will just render that new one instead of rendering the component for all again and again 
                    <RestaurantCard 
                    key={restaurant.card.card.info.id}
                    resData={restaurant.card.card.info}/>

Not recomended below (index)
                {restaurants.map((restaurant, index) => (
                    <RestaurantCard 
                    key={index}
                    resData={restaurant.card.card.info}/>
                ))}

Not using key (not acceptable) << not using index << using unique ids (best practice)

whenver state variable updates, react re-renders component

why react fast = efficient dom maninpulation because it has virtual dom

virtual dom - javascript representation of HTML elements like div h1 and all 


useEffect 

    useEffect(() => {
        console.log("Use Effect called!!!!");
    }) // this will run after every render

        useEffect(() => {
        console.log("Use Effect called!!!!");
    },[]) // this will run only on initial render

        useEffect(() => {
        console.log("Use Effect called!!!!");
    },[login]) // this will run only on changing the login state and others dependency which are listed 


useState - it is used for creating local state variable inside the functional component

>npm i react-router-dom

Routing two types:
1. server side routing (loading page from network call)
2. client side routing (loading page without network call)
react allows us to create a single page application via a client side routing 

why do we write super(props) inside the class based component 


what are react class based component lifeCycle

Loading the component == Mounting the component in the webpage 

when about is loading it loads the parent component and when it finds class component(UserClass) it creates the instance of that class component > contructor() is called and then > render()

lifecyle: Contructoer()  > Render() > componentDidMount 

parent constructor
parent Render
Child constructor
Child Render 
child component did mount
Parent component did mount

incorrect
parent constructor 
parent render
child1 constructor
child1 render 
child1 component did mount
child 2 contructor 
child 2 render 
child 2 component did mount 
parent component did mount

correct
parent constructor 
parent render

child1 constructor
child1 render 
child 2 contructor 
child 2 render 

<!-- DOM Update happens in the SINGLE BATCH -->
child1 component did mount
child 2 component did mount 

parent component did mount

react tries to batch the mount 

updating dom is expensive react tries to batch up the task,  
https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/

parent constructor
parent Render
first Child constructor
first Child Render 
first Grand child contructor
 first Grand child Render
first2 Grand child contructor
first2 Grand child Render
second Child constructor
second Child Render 
second Grand child contructor
second Grand child Render
second2 Grand child contructor
second2 Grand child Render
third Child constructor
 third Child Render 
third Grand child contructor
ChildClass.js:13 third Grand child Render
ChildClass.js:6 third2 Grand child contructor
ChildClass.js:13 third2 Grand child Render
ChildClass.js:10 first component did mount
ChildClass.js:10 first2 component did mount
UserClass.js:17 first child component did mount
ChildClass.js:10 second component did mount
ChildClass.js:10 second2 component did mount
UserClass.js:17 second child component did mount
ChildClass.js:10 third component did mount
ChildClass.js:10 third2 component did mount
UserClass.js:17 third child component did mount
About.js:26 Parent component did mount


Never compare react lifecycle methods to function component 


>>  useEffect !== componentDidMount

why componentDidUnmount ? can be explained better with 
            this.timer = setInterval(() => {
                console.log("Hellow world");
            }, 1000)


Here's a cleaner, README-friendly version of your notes.

# React Fundamentals

## React Rendering Flow

```js
React.createElement()
        ↓
   React Element (Object)
        ↓
ReactDOM.render()
        ↓
    HTML Elements (DOM)
```

### JSX

JSX is a syntax that looks like HTML but is **not HTML**.

It gets transpiled into `React.createElement()` calls.

```jsx
const heading = <h1>Hello World</h1>;
```

Equivalent:

```js
const heading = React.createElement("h1", {}, "Hello World");
```

---

## Functional Components

A Functional Component is simply a JavaScript function that returns JSX or a React Element.

```jsx
function Header() {
  return <h1>Welcome</h1>;
}
```

---

## Component Composition

Component Composition means using one component inside another component.

```jsx
const Title = () => <h1>Title</h1>;

const Header = () => {
  return (
    <div>
      <Title />
    </div>
  );
};
```

---

## Config-Driven UI

A Config-Driven UI changes its appearance or behavior based on configuration data (often from APIs).

Examples:

* Different background colors based on location
* Different card layouts for different users
* Showing/hiding sections based on user roles

```js
{
  theme: "dark",
  showOffers: true
}
```

The UI adapts according to the configuration received.

---

# Lists and Keys

## Why Keys Are Important

Keys help React identify which items have changed, been added, or removed.

### Recommended

```jsx
{
  restaurants.map((restaurant) => (
    <RestaurantCard
      key={restaurant.card.card.info.id}
      resData={restaurant.card.card.info}
    />
  ));
}
```

### Not Recommended

```jsx
{
  restaurants.map((restaurant, index) => (
    <RestaurantCard
      key={index}
      resData={restaurant.card.card.info}
    />
  ));
}
```

### Worst Option

```jsx
{
  restaurants.map((restaurant) => (
    <RestaurantCard
      resData={restaurant.card.card.info}
    />
  ));
}
```

## Key Priority

```txt
Unique ID        ✅ Best Practice
Index            ⚠️ Avoid if list changes dynamically
No Key           ❌ Not Acceptable
```

### Why?

When a new item is inserted:

* With unique keys → React updates only the affected item.
* Without keys or using indexes → React may unnecessarily re-render multiple items.

---

# State

## useState

`useState` is used to create local state inside Functional Components.

```jsx
const [count, setCount] = useState(0);
```

### Important

Whenever a state variable updates, React re-renders the component.

```jsx
setCount(count + 1);
```

This triggers a re-render.

---

# Why React Is Fast

React is fast because it uses a **Virtual DOM**.

## Virtual DOM

The Virtual DOM is a JavaScript representation of the real DOM.

Example:

```html
<div>
  <h1>Hello</h1>
</div>
```

React keeps a lightweight JavaScript version of this structure in memory.

When state changes:

1. React creates a new Virtual DOM.
2. Compares it with the previous Virtual DOM (Diffing).
3. Updates only the changed parts in the real DOM.

This process is called **Reconciliation**.

---

# useEffect

`useEffect` runs after React has updated the DOM.

## Run After Every Render

```jsx
useEffect(() => {
  console.log("Use Effect called!");
});
```

Runs:

* Initial render
* Every subsequent re-render

---

## Run Only Once (Initial Render)

```jsx
useEffect(() => {
  console.log("Use Effect called!");
}, []);
```

Runs only when the component mounts.

---

## Run When Dependencies Change

```jsx
useEffect(() => {
  console.log("Use Effect called!");
}, [login]);
```

Runs:

* Initial render
* Whenever `login` changes

---

# React Router

Install:

```bash
npm install react-router-dom
```

## Types of Routing

### 1. Server-Side Routing

Every route change requests a new HTML page from the server.

```txt
Browser → Server → New HTML Page
```

### 2. Client-Side Routing

Route changes happen in the browser without reloading the page.

```txt
Browser → React Router → New View
```

React enables **Single Page Applications (SPA)** through client-side routing.

---

# Class Components

## Why Do We Use super(props)?

```jsx
class User extends React.Component {
  constructor(props) {
    super(props);
  }
}
```

`super(props)` calls the parent class (`React.Component`) constructor.

Without it:

* `this.props` is unavailable inside the constructor.
* React cannot properly initialize the component.

---

# Component Lifecycle

## Mounting Phase

Mounting means adding a component to the webpage.

### Lifecycle Order

```txt
Constructor()
    ↓
Render()
    ↓
componentDidMount()
```

Example:

```jsx
class User extends React.Component {
  constructor() {
    super();
  }

  componentDidMount() {}

  render() {
    return <h1>User</h1>;
  }
}
```

---

# Parent and Child Lifecycle Order

Consider:

```jsx
<Parent>
  <Child />
</Parent>
```

Execution order:

```txt
Parent Constructor
Parent Render

Child Constructor
Child Render

Child componentDidMount
Parent componentDidMount
```

---

# Multiple Children Lifecycle

React first completes rendering the entire tree.

```txt
Parent Constructor
Parent Render

Child1 Constructor
Child1 Render

Child2 Constructor
Child2 Render

DOM Update (Single Batch)

Child1 componentDidMount
Child2 componentDidMount

Parent componentDidMount
```

### Why?

Updating the DOM is expensive.

React batches DOM operations to improve performance.

---

# Deep Component Tree Example

For a nested tree:

```txt
Parent
 ├── Child1
 │     ├── GrandChild1
 │     └── GrandChild2
 ├── Child2
 │     ├── GrandChild1
 │     └── GrandChild2
 └── Child3
       ├── GrandChild1
       └── GrandChild2
```

The general rule is:

### Constructor Phase

Runs Top → Bottom

```txt
Parent
Child
GrandChild
```

### componentDidMount Phase

Runs Bottom → Top

```txt
GrandChild
Child
Parent
```

---

# Lifecycle Diagram

Useful reference:

[React Lifecycle Methods Diagram](https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/?utm_source=chatgpt.com)

---

# Important Note

Avoid directly comparing Class Component lifecycle methods with Functional Components.

### Incorrect

```txt
useEffect === componentDidMount
```

### Reality

`useEffect` is more flexible.

Depending on dependencies, it can behave like:

* componentDidMount
* componentDidUpdate
* componentWillUnmount

or combinations of these.

---

# componentWillUnmount

`componentWillUnmount()` runs just before a component is removed from the DOM.

### Why Is It Needed?

To clean up resources:

* Timers
* Event listeners
* WebSocket connections
* API subscriptions

Example:

```jsx
class User extends React.Component {
  componentDidMount() {
    this.timer = setInterval(() => {
      console.log("Hello World");
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return <h1>User Component</h1>;
  }
}
```

### What Happens Without Cleanup?

```txt
User visits page
    ↓
Timer starts
    ↓
User leaves page
    ↓
Timer continues running
    ↓
Memory leak and unnecessary work
```

### With Cleanup

```txt
User visits page
    ↓
Timer starts
    ↓
User leaves page
    ↓
componentWillUnmount()
    ↓
Timer stops
```

This prevents memory leaks and improves application performance.
