import React,{Component} from 'react';
class ClassCounter extends Component{
    constructor(){
        super();
        this.state={
            count:0,
        }
    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        if(this.state.count>0)
       { this.setState({count:this.state.count-1})}
    }
    render(){
        return(
            <div>
                <h2>Class Component</h2>
            <h1>Count:{this.state.count}</h1>
            <div>
            <button className='ml-2' onClick={()=>{this.increment()}}>+</button>
            <button onClick={()=>{this.decrement()}}>-</button>
            </div>
            </div>

        )
    }
} 
export default ClassCounter;