
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { dicrement, incriment } from './redux/feature/counter/counterSlice'
import { RootState } from './redux/store'
import { useAppDispatch, useAppSelector } from './redux/hook'

function App() {
  const dispatch = useAppDispatch()

  const {count} = useAppSelector((state)=>state.counter) 
  // console.log(count);
  const handleIncrement = (count :number)=>{
    
    dispatch(incriment(count))
  }
  const handleDicrement = ()=>{
    dispatch(dicrement())
  }

  return (
    <>
      <h1>counter with redux</h1>
      <button onClick={()=>handleIncrement(1)}>increment</button>
      <button onClick={()=>handleIncrement(5)}>increment 5</button>
      <div>{count}</div>
      <button onClick={handleDicrement}> decriment</button>
    </>
  )
}

export default App
