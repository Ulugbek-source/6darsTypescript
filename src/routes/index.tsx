import { Route, Routes } from 'react-router-dom'
import { Cart, Counter, Home, Products, Todo, Users } from '../pages'

const PageRoute = () => {
	return (
		<div className='w-[80%] h-[100vh] overflow-y-auto'>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/products' element={<Products />} />
				<Route path='/users' element={<Users />} />
				<Route path='/cart' element={<Cart />} />
				<Route path='/todo' element={<Todo />} />
				<Route path='/counter' element={<Counter />} />
			</Routes>
		</div>
	)
}

export default PageRoute
