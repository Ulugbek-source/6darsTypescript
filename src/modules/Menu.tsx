import {
	AccountBookOutlined,
	DotChartOutlined,
	ProductOutlined,
	ScheduleOutlined,
	ShoppingCartOutlined,
	UserOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import { Link } from 'react-router-dom'

type MenuItem = Required<MenuProps>['items'][number]

const items: MenuItem[] = [
	{
		key: '1',
		icon: <ProductOutlined className='!text-[20px]' />,
		label: (
			<Link className='text-[18px]' to={'/products'}>
				Products
			</Link>
		),
	},
	{
		key: '2',
		icon: <UserOutlined className='!text-[20px]' />,
		label: (
			<Link className='text-[18px]' to={'/users'}>
				Users
			</Link>
		),
	},
	{
		key: '3',
		icon: <ShoppingCartOutlined className='!text-[20px]' />,
		label: (
			<Link className='text-[18px]' to={'/cart'}>
				Cart
			</Link>
		),
	},
	{
		key: '4',
		icon: <ScheduleOutlined className='!text-[20px]' />,
		label: (
			<Link className='text-[18px]' to={'/todo'}>
				Todo
			</Link>
		),
	},
	{
		key: '5',
		icon: <AccountBookOutlined className='!text-[20px]' />,
		label: (
			<Link className='text-[18px]' to={'/counter'}>
				Counter
			</Link>
		),
	},
]

const MenuCustom: React.FC = () => {
	return (
		<div style={{ width: '20%', height: '100vh', background: '#001529' }}>
			<div className='border-b-[1px] text-white border-white p-5 flex items-center gap-3'>
				<DotChartOutlined className='!text-[24px]' />
				<h2 className='text-white font-bold text-[22px]'>Kamalak</h2>
			</div>
			<Menu className='h-[100%]' mode='inline' theme='dark' items={items} />
		</div>
	)
}

export default MenuCustom
