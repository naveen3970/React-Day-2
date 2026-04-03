import { Component, lazy, Suspense, useState } from 'react'
import './App.css'
import Compile from './Compile'
import HeaderComp from './HeaderComp'
import ContentComp from './ContentComp'
import FooterComp from './FooterComp'
import FuncComp from './FuncComp'
import Greeting from './stateless'
import Fragments from './Fragments'
import Composition from './Composition'
import Counter from './statefull'
import { PureComponent } from 'react'
import PureComp from './pureComp'

import UserProfile, { UserDetails } from './Export'
import EnhancedGreeting from './HOC'

const Profile=lazy(()=> import ("./Lazyload"))

class ClassComp extends Component{
  render(){
    return(
      <div>
        <h4>Task 3</h4>
        <div >Class Component</div>
        <p>Name:Jhon</p>
        <p>Role:React Developer</p>
      </div>
    );
  }
}

class Fun extends PureComponent{
  render(){
    return(
      <>
      <h4>Task 7</h4>
      <p>Name:{this.props.name}</p>
      <p>Age:{this.props.age}</p>
      </>
      
    )
  }
}
function App() {


  return (
    <>

      <Compile />
      <HeaderComp/>
      <ContentComp/>
      <FooterComp/>
 <ClassComp/>
 <FuncComp/>
 <Greeting name={"laptop"} price={50000} brand={"Dell"}/>
 <Counter/>
 <Composition name="john" role="React Developer" company="Google"/>
 <Composition name="Sara" role="UI Developer" company="Amazon"/>
 <Composition name="Alex" role="Frontend Engineer" company="Netflix"/> 
 <Fragments/>
<Fun name="raj" age="25" />
<PureComp name={"ram"}  age={34}/>
<Suspense
fallback ={<div> loading please wait...</div>}>
<Profile/>
</Suspense>
<EnhancedGreeting/>
  <UserDetails/> 
  <UserProfile/>
    </>
  )
}

export default App
