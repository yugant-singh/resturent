import MenuCard from '../components/MenuCard';
import {getAllItems} from '../data/menuData'
import './menus.scss'

const Menu = () => {
  const allItems = getAllItems();
  
  
  
  return (
    <div className='item-card'>

     {allItems.map((item)=>{
      return <MenuCard {...item} key={item.id} />
     })}

    </div>
  )
}

export default Menu