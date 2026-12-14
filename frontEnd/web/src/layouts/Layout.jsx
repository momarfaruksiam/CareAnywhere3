import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import SideMenu from '../components/SideMenu'
import { useState } from 'react'

export default function Layout() {
    const [openSideMenu, setOpenSideMenu] = useState(false)

    return <>
        <Header openSideMenu={openSideMenu} setOpenSideMenu={setOpenSideMenu} />
        <main className='flex flex-1 relative'>
            <SideMenu
                className={`absolute sm:relative bg-bg ${openSideMenu ? 'sm:max-w-80 w-full' : 'w-0'} border-r h-full overflow-hidden`} />
            <Outlet />
        </main>
    </>
}
