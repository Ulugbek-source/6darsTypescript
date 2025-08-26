import { Button, Input } from 'antd'
import axios from 'axios'
import { useEffect, useState, type ChangeEvent } from 'react'
import ProductItem from '../components/ProductItem'

export interface ProductsType {
	id: number
	title: string
	price: number
	description: string
	category: string
	image: string
	rating: {
		rate: number
		count: number
	}
}

const Products = () => {
	const [products, setProducts] = useState<ProductsType[]>([])
	const [refresh, setRefresh] = useState<boolean>(false)

	function handleSearchProduct(e: ChangeEvent<HTMLInputElement>) {
		if (!e.target.value) setRefresh(!refresh)
		const filterList = products.filter(item =>
			item.title.toLowerCase().includes(e.target.value.toLowerCase())
		)
		setProducts(filterList)
	}

	useEffect(() => {
		axios.get('https://fakestoreapi.com/products').then(res => {
			setProducts(res.data)
		})
	}, [refresh])
	return (
		<div className='p-5'>
			<div className='flex items-center justify-between mb-5'>
				<h2 className='font-bold text-[25px]'>Products</h2>
				<Button htmlType='submit' size='large' type='primary'>
					Create
				</Button>
			</div>
			<Input
				onChange={handleSearchProduct}
				allowClear
				className='!w-[400px]'
				size='large'
				placeholder='Search products'
			/>
			<div className='flex flex-wrap gap-[60px] justify-center mt-[30px]'>
				{products.map(item => (
					<ProductItem key={item.id} item={item} />
				))}
			</div>
		</div>
	)
}

export default Products
