import { useReducer } from 'react'
function reducerFn(state: number, action: { type: string; payload?: number }) {
	switch (action.type) {
		case 'DEC':
			return (state -= 1)
		case 'INC':
			return (state += 1)
		case 'TWO_STEP':
			return (state += 2)
		case 'TWO_STEPMIN':
			return (state -= 2)
		default: {
			return state
		}
	}
}
const Counter = () => {
	const [state, dispatch] = useReducer(reducerFn, 0)
	return (
		<div>
			<h2 className='text-[30px] text-center font-bold mt-[100px]'>Counter</h2>
			<div className='flex items-center gap-5 justify-center mt-[30px]'>
				<button
					className='bg-red-500 text-white p-3 font-bold rounded-xl cursor-pointer'
					onClick={() => dispatch({ type: 'TWO_STEPMIN' })}
				>
					-2 STEP
				</button>
				<button
					className='bg-red-600 text-white p-3 font-bold rounded-xl cursor-pointer'
					onClick={() => dispatch({ type: 'DEC' })}
				>
					DEC
				</button>
				<button>{state}</button>
				<button
					className='bg-blue-600 text-white p-3 font-bold rounded-xl cursor-pointer'
					onClick={() => dispatch({ type: 'INC' })}
				>
					INC
				</button>
				<button
					className='bg-blue-500 text-white p-3 font-bold rounded-xl cursor-pointer'
					onClick={() => dispatch({ type: 'TWO_STEP' })}
				>
					+2 STEP
				</button>
			</div>
		</div>
	)
}

export default Counter
