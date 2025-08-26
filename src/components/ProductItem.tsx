import { Button, Card } from 'antd'
import type { FC } from 'react'
import type { ProductsType } from '../pages/Products'
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons'

const { Meta } = Card

const ProductItem: FC<{ item: ProductsType }> = ({ item }) => (
	<Card
		hoverable
		style={{ width: 300 }}
		cover={
			<img
				className='w-[300px] pt-[10px] h-[200px] object-contain '
				alt='Product image'
				src={item.image}
			/>
		}
	>
		<Meta
			title={item.title}
			description={<p className='line-clamp-3'>{item.description}</p>}
		/>
		<div className='mt-3 flex justify-evenly'>
			<Button
				className='w-[50%] !bg-blue-900'
				size='large'
				type='primary'
				icon={<ShoppingCartOutlined />}
			></Button>
			<Button
				className='w-[50%] !bg-red-900'
				size='large'
				type='primary'
				icon={<DeleteOutlined />}
			></Button>
		</div>
	</Card>
)

export default ProductItem
