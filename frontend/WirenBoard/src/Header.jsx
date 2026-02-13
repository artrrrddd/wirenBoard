import fullLogo from '../public/fullLogo.svg'
import s from './Header.module.css'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


const Header = () => {

    const navigate = useNavigate();

    return (

        <div className={s.Header}>
            <img className={s.logo} src={fullLogo} alt="logo" />
        <div className={s.buttons}>
            <button className={s.btn} onClick={() => navigate('/shop')}>Портфолио работ</button>
        </div>
        </div>
    )
}

export default Header