import './App.css';
import Home from './Home';
import About from './About';
import Contact from './Contact'
import LoginButton from './LoginButton';
import LogoutButton from './LogoutButton';
import { Routes, Route, Link } from 'react-router-dom';

import { useState, useRef } from 'react';
import ShowImage from './ShowImage';
import ReactPlayer from 'react-player'
import SimpleList from './SimpleList';
import MyForm from './MyForm';
import SignUpForm from './SignUpForm';
import { Component1, Component2, Component3} from './ReactContext';

function App() {

  //* Calculator App

  const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const [result, setResult] = useState(0); 
 
  function plus(e) { 
    e.preventDefault(); 
    setResult((result) => result + Number(inputRef.current.value)); 
  }; 
 
  function minus(e) { 
  	//* Add the code for the minus function 
    e.preventDefault(); //* prevent the form from submitting the data
    setResult((result) => result - Number(inputRef.current.value));
  };
 
  function times(e) { 
    //* Add the code for the plus function 
    e.preventDefault(); //* Prevent form submission
    setResult((result) => result * Number(inputRef.current.value));
  }; 
 
  function divide(e) { 
    //* Add the code for the divide function 
    e.preventDefault(); //* Prevent form submission
    setResult((result) => result / Number(inputRef.current.value));
  };
 
  function resetInput(e) { 
    //* Add the code for the resetInput function
    e.preventDefault();
    inputRef.current.value = "";
  }; 
 
  function resetResult(e) { 
  	// Add the code for the resetResult function 
    e.preventDefault();
    setResult(0);
  }; 

  function MyButton(){
    return(
      <button>I am a button</button>
    )
  }


  const myElement = <p>I love React JSX</p> //* Decleare js variable to be used inside react jsx

  //* Expression / Variables are written outside the return function.

  //* Using className instead of class
  let myApp = <p className='myApp'> Using className instead of class as in HTML </p>

  //* Conditional rendering in react
  const[loggedIn, setLoggedIn] = useState(false);
  const login = () => setLoggedIn(true);
  const logout = () => setLoggedIn(false);

  return ( //* Use Parenthesis to create multiple lines
    <div className="App">

      <div> {/* Use divs to create more than one paragrah */}

        {/* 
          REACT - Frontend javascript libray for buildig user interface or React is external library for easy creation of websites.

          Why react?
          Virtual DOM
          Reusable Web components
          Maintained by Facebook
          Hirable

          npx - package runner tool that comes with npm

          GETTING STARTED - npx create-react-app project-name

          or 
          npm init react-app . - initialize react without appName
          npm init react-app appName - initialize react app. 

          cd to the project name. 
          then
          RUN THE APP - npm start
      */}
      <h3>Hello world from React!</h3>
      </div>
      
      {/* FRAGMENT - You can also use fragment <></> to create multiple lines */}
      <>I am learning React Jsx </>
    
      <div>
        {/*
          REACT JSX - Allows writing HTML in js and place them in DOM without createElement() & appendChild.
          JSX is simple extension to JavaScript. JSX allow devlopers to write HTML directly inside js code. 

          JSX are placed inside return statement of react component.
          JSX has no semi-colons(;) in the end.

          
        */}
        { myElement } {/* Call the js variable inside React jsx with curcly brace */}
      </div>

      <div>
        {/* Attribute class - Use className instead of class */}
        { myApp }
      </div>
          <hr />
      <div>
        <p>Comments in React JSX is written with {/* */} </p>
      </div>

      <div>
          {/* React Jsx expression - are embed using curly braces {} */}
          <h4>My Car</h4>
          <p>My car has { 218 * 1.36 } horsepower </p>
      </div>


      <div>
        {/* 
          React components - React components are independent and reusable bits of code
          
          React components must always start with capital letter.
          They are just like js functions and return HTML.
          Component - Are the building block of react app, where each component manages its own structure and behavior.
          Component - function that returns jsx.
         *
          They are two react components
          Class Components
          Functional components 
          N/B - Component name MUST start with uppercase letter. 
         /}
        
        {/* Call / render the Car component here */}
      < Car />

      </div>

      <div>
      {/* Call props arugment here */}
        < OurCar color='Blue' model= 'Mustang' brand='Ford'/>
      </div>
    
    <div>
      {/* Component inside an other componenet */}
      <Garage />
    </div>
      <hr />
    <div>
      {/* Destructuring ...rest */}
      <Motorcylce makeup='Honda' owner='Animeri' color='red'/>
    </div>

    <div>
      {/* Call the children props - the parent component* /}
      <Parent />
    </div>
      <hr />

    <div>
        {/* React events */}
        <Football />
    </div>

    <div>
      {/* React List */}
      <Mycars />
    </div>

      <hr />

        {/* CREATING NAVIGATIONS IN REACT */}
      <div className='nav'>

        {/* Navigation */}
         <Link to="/" className='nav-item'>Home</Link>
         <Link to="/about" className='nav-item'>About Me</Link>
         <Link to="/contact" className='nav-item'>Contact</Link>
        
        {/* ROUTES */}
        <Routes>
          <Route path='/' element={< Home />}></Route>
          <Route path='/about' element={< About />}></Route>
          <Route path='/contact' element={< Contact />}></Route>
        </Routes>

        <hr />
      </div>

        {/* Conditional Rendering in React */}
        <div>
          {loggedIn ? (
            <div>
              <Home />
              <LogoutButton logout={logout}/>
            </div>
          ) : (
            <LoginButton login={login}/>
          )}

          <hr />
        </div>

        {/* Working with React Assets */}
        <div>
          <ShowImage />
          <hr />
        </div>
    
    <div>
      {/* Working with react videos */}
      {/* <VideoPlay /> */}

    </div>

      <div style={{ maxWidth: 800, margin: "24px auto" }}>
        <ReactPlayer src='https://youtu.be/suHOf4Noq7c?si=7u79OYPAssXnsaf3' controls={true}/>
        <hr />
      </div>

      <div>
        {/* Calculator App */}
        <h1>Simplest Working Calculator</h1> 
        <form> 
        <p ref={resultRef}> 
          {/* add the value of the current total */}
          result = {result};
        </p>
        
        <input
          pattern="[0-9]" 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        /> 
        <button onClick={plus}>add</button>

        {/* Add the subtract button */} 
        <button onClick={minus}>substract</button>

        {/* Add the multiply button */} 
        <button onClick={times}>multiply</button>

        {/* Add the divide button */} 
        <button onClick={divide}>divide</button>

        {/* Add the resetInput button */} 
        <button onClick={resetInput}>reset input</button>
        
        {/* Add the resetResult button */}
        <button onClick={resetResult}>reset result</button>
      </form> 
      </div>
        <hr />
      <div>
        {/* Transforming list data using map() method */}
        <SimpleList />
      </div>
      <hr />

      <div>
        {/* Performing Forms in React*/}
        <MyForm />
        <hr />
      </div>

      <div>
        {/* Create Sign Up Form */}
          <SignUpForm />
          <hr />
      </div>

      <div>
        {/* Working with Context APIs */}
        <Component1 />

      </div>

      <div>
        {/* Call the MyButton* function */}
        <h1>This is the button!</h1>
        <MyButton />
      </div>

    </div>

  );
}


//* An other component / Function
function Kwtohp(kw){ //* kw is an arugment - as props which stand for properties. 
  return kw * 1.36;
}

//* Passing props in component - props - data passed into component, same as arugment in functions during function call. Name of object can be anything not necessarily props.

//* React props can be any data type, variables, numbers, strings, objects, and arrays
//* Strings are send inside quotes, while numbers, variables and objects in curly braces.
//* Array props can be access using bracket
//* props - special react object that works in similar way to JavaScript objects. Its property can be access using dot notation.

//* LIMITATIONS OF PROPS
//* props are read-only, you can not change their values once declared.
//* You can not send data from child to parent using props.

//* props.children - 

function OurCar(props){
  return (
    <div>

      <div>
        <h4>I am {props.color } {props.model} {props.brand} car </h4>

         {/* 
          Destructuring props - use to limit the properties componenet should receive.
          Use curly brace to destructure props.
         */}
         <p>This is {props.brand} </p> 
      </div>

    </div>
  );
}

//* Motorcylce component - destructuring ...rest
function Motorcylce({makeup, owner, ...rest }){ //* You can set default value like year = '2023'
  return (
    <div>
      <div>
        <p>This {makeup} belongs to {owner} and is {rest.color} </p>
      </div>
    </div>
  );
}

//* Component inside an other component
function Garage(){
  return(
    <>
      <h4>Who lives in my garage </h4>
      < OurCar brand='BMI'/>
    </>
  );
}


//* An other component / Function
function Car(){ //* The Car Componenet

  //* object properties
  const myObject = {
    name: 'Fiat',
    model: '500',
    color: 'white'
  }

  //* Perform operation inside component
  const brand = "Ford";
  const model = "Mustang";

  //* Event Attribute using arrow functions.
  //* Arrow function - is the replacement of function keyword. Parameters are listed before it.
  
  //* When you write arrow functions, for any number of parameters other than a single parameter, using parentheses around parameters is compulsory.


  const myfunc = () => {
    alert ('Button Click')
  }

  //* Arrow function implicit return - It only works if entire component is in a single line of code.
  const Home = () => <ul><li>Home</li></ul>

  //* Style attribute - accept only objects with carmelCased CSS property names rather than normal CSS strings

  //* style object literal
  const myStyle = {
          color: 'red',
          fontSize: '20px',
          backgroundColor: 'lightyellow',
        }
 
  //* JSX if statement - should be outside jsx or use ternary operator
  const x = 5;
  let y = 'Mango Juice';
  if(x < 10 ){
    y = 'Banana Drinks';
  }

  return (
    <div>

      <div>
      <h4>My Car</h4>
      <p>It is Mustang</p>

      <p>My car is { brand } { model }</p>
      <p>My car has { Kwtohp (318 )} horsepower </p> {/* function call with {} */}

      <p>My car is a { myObject.color } { myObject.name } { myObject.model }</p> {/* Refer to object property inside JSX */}
      </div>
     
     <hr />

      <div>
        {/* Event Atttributes - They are written in carmelCase */}
        <button onClick={myfunc}> Click Here!</button>

      <br />
        {/* Boolean Attribute - If no value is passed for attribute, JXS treat it as true */}
        <button onClick={myfunc} disabled >Click Here</button> {/* Will make the button disabled */}
        <br />
        <button onClick={myfunc} disabled={true}>Click Here</button> {/* Will make the button disabled */}
        <br />
        <button onClick={myfunc} disabled={false}>Click Here</button> {/* will not disable the button */}
      </div>
       <hr />

       <div>
        {/* The style attribute - accept only js objects with carmelCased css property rather than CSS string */}
        <h4 style={ myStyle }>This is style attribute. It uses carmelCased Css & I love it!</h4>
       </div>

      <div>
        {/* Jsx if statment - should be outside jsx or use ternary operator */}
          <p>{ y }</p>

        {/* You can also use the && logical operator */}
        {/* Use ternary Operator */}

          <p>{ (x) < 18 ? 'Not eligible to Vote' : 'Eligible to Vote '}</p>
      </div>

    </div>
    
  );
}

//* React props children - allow sending content between opening and closing tags of a component to an other component

function Son(props){
  return (
    <div style={{ background: 'lightgreen' }}> {/* Inline styling */}
      <h2 style={{ fontSize: '20px', color: 'red' }}>Son</h2>
      <div>{ props.children }</div>
    </div>
  );
}

function Daughter(props){
  {/* const {brand, model } = props;  This is destructuring */}
  return (
    <div style={{ background: 'lightblue' }}> {/* Inline styling */}
      <h2>Daughter</h2>
      <div>{ props.children }</div>
    </div>
  );
}

function Parent(){
  return (
    <div>
      <h1>My two Children </h1>
      <Son >
      <p>
        This is written in the parent componenet but displayed as part of the Son component
      </p>
      </Son>
      <Daughter>
        <p>This is written in the parent componenet, but displayed as part of the Daughter component</p>
      </Daughter>
    </div>
  );
}

//* React events - They are written in carmelCase syntax. onClick instead of onclick
//* React event handlers are written inside curly braces. Eg onClick={shoot}

function Football (){
  //* const shoot = () =>{
  
  //* Use arrow function to pass argument to event handler
  const shoot = (a) => {
    alert(a);
  }
    //* alert('Great Shot!')
  //* }
  return (
    <div>
      {/* <button onClick={shoot}>Take the Shot!</button> */}

      <button onClick={() => shoot('Goal!')}>Take the Shot!</button>
    </div>
   
  );
}

//* React list - Will be rendered using the man() method
function Mycars(){
  //* const cars = ['Ford', 'BMW', 'Audi', 'Range Rover'];

  //* Keys in React - Allows react to keep track of elements. This allow only updated or removed item to be re-rendered instead of entire list.
  const cars = [
    {id: 1001, brand: 'Ford'},
    {id: 1002, brand: 'BMW'},
    {id: 1003, brand: 'Audi'},
    {id: 1004, brand: 'Range Rover'}
  ];
  return(
    <div>
      <div>
        <h4>My Cars: </h4>
        <ul>
          {/* {cars.map((car) => <li>I am a { car }</li>)} */}

          {cars.map((car) => <li key={car.id}>I am {car.brand}</li>)}
        </ul>
      </div>


    </div>

  );
}


export default App; //* Js defualt export
