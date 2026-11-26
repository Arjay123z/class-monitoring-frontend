import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import TopBar from './TopBar'
import Sidebar from './Sidebar'
import './InstructorLayout.css'

function InstructorLayout() {
    const[menuOpen, setMenuOpen] = useState(false)

    return (
        <div className='layout'>
            <header className='mobile-bar'>
                <button 
                    type="button"
                    className='mobile-menu-button'
                    aria-label='Open menu'
                    onClick={() => setMenuOpen(true)}
                >
                    <Menu size={22} />
                </button>
                <strong>CBIT Lab Monitor</strong>
            </header>

            <div 
                className={menuOpen ? 'layout-sidebar open' : 'layout-sidebar'}
                onClick={() => setMenuOpen(false)}
            >
            <Sidebar />
            </div>

            {menuOpen && (
                <div className='layout-overlay' onClick={() => setMenuOpen(false)} />
            )}

            <main className='layout-main'>
                <TopBar />
                <Outlet />
            </main>
        </div>
    )
}

export default InstructorLayout