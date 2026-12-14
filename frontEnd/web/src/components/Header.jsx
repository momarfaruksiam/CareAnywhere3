import { IoMdMenu } from 'react-icons/io'
import { RiWifiOffLine } from "react-icons/ri";
import { FiUser } from "react-icons/fi";
import { MdInstallDesktop } from "react-icons/md";

import { Link } from 'react-router-dom'



export default function Header({ setOpenSideMenu, openSideMenu }) {
    return (
        <header className="flex flex-wrap items-center justify-between gap-1 border-b border-border p-4 text-xs font-medium md:gap-2 md:text-sm bg-bg select-none">
            <nav className='flex flex-wrap justify-between items-center w-full'>
                <div className="logo flex items-center gap-1">
                    <IoMdMenu
                        onClick={() => setOpenSideMenu(!openSideMenu)}
                        className='w-8 h-8 text-subtext' />
                    <Link
                        to={'/home'}>
                        <h1 className='font-bold text-lg'>CareAnywhere</h1>
                    </Link>
                </div>

                <div className='flex gap-4 items-center'>
                    <div className='flex gap-2 items-center font-semibold'>
                        <RiWifiOffLine size={20} />
                        <p className='hidden sm:block'>Offline</p>
                    </div>
                    <div className='flex gap-2 items-center  border-2 border-border rounded-lg p-1 font-semibold'>
                        <MdInstallDesktop size={20} />
                        <p >Models</p>
                    </div>
                    <div className='flex gap-2 items-center  border-2 border-border rounded-lg p-1'>
                        <FiUser size={20} />
                        <p className='hidden sm:block'>MD. Omar Faruk</p>
                    </div>
                </div>
            </nav>
        </header>
    )
}
