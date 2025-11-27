// import logo from './logo.svg';

import './App.css';
// import { ComponenetE } from './component/ComponenetE';
// import ClassWithprops from './component/ClassWithprops';
// import { Welcome,Greet} from './component/Welcome';
// import { Greet1 } from './component/Greet1';
// import { PropsWithFun,PrintName } from './component/propsWithFun';
// import ClassComponent from './component/Film';
// import ClassWithprops from './component/ClassWithprops';
// import Course from './component/Course';
// import Mycar from './component/mycar';










// import EventDemo from './component/evenDemo';
// import Calculator from './component/calculator';
// import { CounterNew } from './component/CounterNew';
// import Classcounter from './component/CounterNewClass';
// import { Counter } from './component/Counter';
// import Personal from './component/Personal';
// import React from 'react';
// import Pra from './component/Home';
// import{ComponentC} from './component/ComponenetC';

// export const UserContext=React.createContext()
// export const AddressContext=React.createContext()
// import ControlledForm from './component/ControlledForm';
// import UnControlled from './component/Uncontrolled';
// import { Navbar } from './routing/Navbar';
// import { Route,Routes } from 'react-router-dom';
// import Home from './routing/Home';
// import Nomatch from './routing/Nomatch';
// import About from './routing/About';
// function App() {
//   return(
//     <div className="App">
//       <h1>Welcome to ReactJs</h1>
//       <Navbar/>
//       <Routes>
//         <Route path='/' element={<Home/>}></Route>
//         <Route path='about' element={<About/>}></Route>
//         <Route path='*' element={<Nomatch/>}></Route>
//       </Routes><br/>
    
          {/* <h2>-----output of useContext hook-----</h2>
        <UserContext.Provider value={"prashant"}>
          <AddressContext.Provider value={"pune"}>
            <ComponenetC/>
          </AddressContext.Provider>
        </UserContext.Provider>  */}
       
      {/* <hr></hr>
      <Welcome/>
      <hr></hr>
      <Greet/>
      <hr></hr>
      <Greet1/>
      <hr></hr>
     <PropsWithFun num1='9' name="ram" state="mh" edu="12thpass"/>  
     <hr></hr> 
     <PropsWithFun num1='10' name="radha" state="goa" edu="12thpass"/>
     <hr>
     </hr> 
     <PrintName/> */}
    //  <hr></hr>
     {/* <ClassComponent/> */}
     {/* <ClassWithprops name="JAVA" tool="JVK"/> */}
     {/* <Course/> */}
     {/* <Mycar/> */}
     {/* <EventDemo/> */}
     {/* <Calculator/> */}
     {/* <CounterNew/>
         */}
         {/* <Classcounter/> */}
         {/* <Counter/> */}
        {/* //  <Personal/> */}
        {/* <Pra/> */}
        {/* <ControlledForm/> */}
        {/* <UnControlled/> */}
        import react from 'react';
        import { useSelector,useDispatch } from 'react-redux';
        import { increment,decrement,reset,twice } from './Redux/counterSlice';
        function App(){
          const count =
          useSelector((state)=>state.counter.value);
          const dipatch=useDispatch();
          return(
            <div>
                <h1>counter:{count}</h1>
                <button onClick={()=>
                  dipatch(increment())}>increment</button>
                  <button onClick={()=>
                  dipatch(decrement())}>decrement</button>
                  <button onClick={()=>
                  dipatch(reset())}>reset</button>
                  <button onClick={()=>
                  dipatch(twice())}>twice</button>
                
            </div>
          );
        }
        

        
  
//   );
// }

export default App;
