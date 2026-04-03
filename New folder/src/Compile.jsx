import { createElement } from "react";

function Compile(){


    let text1 =createElement('p', { key: 'p1' }, 'using createElement: react learning');
    let  text2=createElement('p', { key: 'p2' }, 'using createElement: understanding react element');

  return(
    <>
    <h4>Task 1</h4>
{text1}
{text2}
     <div>using JSX: react learning</div>
    <p>using JSX: understanding react element</p>
    </>
  )
}

export default Compile
 
// in JSX it will perform the createElement for each html element automatically 