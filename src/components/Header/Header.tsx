import DIGITAL_BANK from "../../assets/logo-dark.svg"

import "./Header.css"

type Tab = {
    id: number,
    name: string,
}
const Header = () => {

    const TAB_DATA:Array<Tab> = [
        {
            id: 1,
            name: 'Home',
        },
        {
            id: 2,
            name: 'About',
        },
        {
            id: 3,
            name: 'Contact',
        },
        {
            id: 4,
            name: 'Blog',
        },
        {
            id: 5,
            name: 'Careers',
        }
    ]


    const onTabClick = (tab:Tab) => {
        console.log("This nav is clicked: ", tab)
        // Funtion to be implemented
    }

    return <div className="header-container">
        <div className="header-inner-container">
            {/* Start section */}
            <div className="header-logo-container">
                <img src={DIGITAL_BANK} alt="Digital Bank" />
            </div>
            {/* Middle section */}
            <div className="header-nav-links">
                {TAB_DATA.map(t => (
                    <div className="header-nav-item-container">
                        <nav onClick={() => onTabClick(t)} className="header-nav-item" key={t.id}>{t.name}</nav>
                        <div className="header-nav-active-bar" />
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