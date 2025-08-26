import { useReducer, type FormEvent } from 'react'

interface TodoType {
	id: number
	value: string | null
}

type Action =
	| { type: 'ADD_TODO'; payload: TodoType }
	| { type: 'DELETE'; payload: number }
	| { type: 'EDIT_TODO'; payload: TodoType }

function reducerFn(state: TodoType[], action: Action): TodoType[] {
	switch (action.type) {
		case 'ADD_TODO': {
			return [...state, action.payload]
		}
		case 'DELETE': {
			const newState = [...state]
			newState.splice(action.payload, 1)
			return newState
		}
		case 'EDIT_TODO': {
			const newValue = prompt(action.payload.value ?? '')
			return state.map(item =>
				item.id === action.payload.id ? { ...item, value: newValue } : item
			)
		}
		default:
			return state
	}
}

const Todo = () => {
	const [todos, dispatch] = useReducer(reducerFn, [])

	function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const form = e.target as HTMLFormElement & {
			todo: { value: string }
		}
		const data: TodoType = {
			id: todos.length + 1,
			value: form.todo.value,
		}
		dispatch({ type: 'ADD_TODO', payload: data })
		form.reset()
	}

	return (
		<div>
			<h2 className='text-center font-bold text-[30px] mt-[100px]'>Todo</h2>
			<div className='mt-[10px]'>
				<form
					onSubmit={handleSubmit}
					autoComplete='off'
					className='w-[500px] flex items-center gap-2 justify-between p-2 rounded-2xl bg-slate-400 mx-auto mt-5'
				>
					<input
						required
						className='p-2 rounded-2xl w-[80%] bg-white outline-none'
						name='todo'
						placeholder='Enter todo...'
						type='text'
					/>
					<button className='bg-green-500 text-white font-semibold w-[20%] p-2 rounded-2xl'>
						Create
					</button>
				</form>
				<ul className='w-[500px] flex items-center flex-col gap-2 justify-between p-2 rounded-2xl bg-slate-400 mx-auto mt-2'>
					{todos.map((item, index) => (
						<li
							key={item.id}
							className='bg-white p-2 rounded-2xl flex items-center justify-between w-full'
						>
							<p className='w-[80%]'>{item.value}</p>
							<div className='flex gap-2'>
								<button
									onClick={() => dispatch({ type: 'EDIT_TODO', payload: item })}
									className='bg-violet-600 text-white p-2 cursor-pointer rounded-2xl'
								>
									E
								</button>
								<button
									onClick={() => dispatch({ type: 'DELETE', payload: index })}
									className='bg-red-500 text-white p-2 cursor-pointer rounded-2xl'
								>
									D
								</button>
							</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}

export default Todo
