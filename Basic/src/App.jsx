import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Reset, decrement, increment ,incrementByAmount} from './redux/features/counterSlice'

const App = () => {

  const dispatch = useDispatch()

  const count = useSelector((state) => state.counter.value)

  const [num, setNum] = useState(5)

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => {
        dispatch(Reset())
      }}>
        Reset
      </button>
      <button onClick={() => {
        dispatch(decrement())
      }}>
        Decrement
      </button>
      <button onClick={() => {
        dispatch(increment())
      }}>
        Increment
      </button>


      <input
        value={num}
        type="number"
        onChange={(e) => {
          setNum(e.target.value)
        }} />

       <button onClick={() => {
        dispatch(incrementByAmount(num))
      }}>
        Multiply by 5
      </button>
      {/* <button onClick={() => {
        dispatch(incrementByAmount(Number(num)))
      }}>
        Increase by Amount
      </button> */}
    </div>
  )
}

export default App