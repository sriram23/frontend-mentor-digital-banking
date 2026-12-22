import { useState } from "react"
import DIGITAL_BANK from "../../assets/logo-dark.svg"

import "./Header.css"

type Tab = {
    id: number,
    name: string,
    active: boolean
}
const Header = () => {

    const TAB_DATA:Array<Tab> = [
        {
            id: 1,
            name: 'Home',
            active: true
        },
        {
            id: 2,
            name: 'About',
            active: false
        },
        {
            id: 3,
            name: 'Contact',
            active: false
        },
        {
            id: 4,
            name: 'Blog',
            active: false
        },
        {
            id: 5,
            name: 'Careers',
            active: false
        }
    ]

    const [tabs, setTabs] = useState<Array<Tab>>(TAB_DATA)

    const onTabClick = (tab:Tab) => {
        const tabData = TAB_DATA
        tabData.map(t => {
            if(t.active === true) t.active = false
            if(t.id === tab.id) t.active = true
        })
        setTabs(tabData)
    }

    return <div className="header-container">
        <div className="header-inner-container">
            {/* Start section */}
            <div className="header-logo-container">
                <img src={DIGITAL_BANK} alt="Digital Bank" />
            </div>
            {/* Middle section */}
            <div className="header-nav-links">
                {tabs.map(t => (
                    <div>
                        <nav onClick={() => onTabClick(t)} className={`header-nav-item ${t.active? 'header-active-nav-item':''}`} key={t.id}>{t.name}</nav>
                        {t.active && <div className="header-nav-active-bar" />}
                    </div>
                ))}
            </div>
            {/* End section */}
            <div className="header-cta-container">
                <button className="header-cta-button">Request Invite</button>
            </div>
        </div>
    </div>
}

export default Header