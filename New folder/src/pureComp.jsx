
 import React, { memo } from 'react';


const PureComp=memo((props)=>{
return (
    <div>
    <div>Name:{props.name}</div>
    <div>Name:{props.age}</div>
    </div>
)
})
export default PureComp