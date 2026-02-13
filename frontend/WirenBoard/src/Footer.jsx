import React, { useState } from 'react'
import s from './Footer.module.css'

const Footer = () => {
    const [formOpened, setFormOpened] = useState(false)

    const openForm = () => {
        setFormOpened(true)
    }

    const closeForm = () => {
        setFormOpened(false)
    }
    
    return (
        <>
        <div className={s.footer}>
            <span>Иркутск, ул. Ярославского, 302а</span>
            <div className={s.telWrap}>
            <button className={s.orderCall} onClick={openForm}>Заказать звонок</button>
            <div className={s.tel}>
            <a href="tel:+73952553310" aria-label="Контактный телефон" className={s.num}>
                        +7 (3952)
                        <span>55-33-10</span>
                    </a>
            <a href="tel:+73952553379" aria-label="Контактный телефон" className={s.num}>
                        +7 (3952)
                        <span>55-33-79</span>
                    </a>
            </div>
            </div>
        </div>

        {formOpened && (
            <div className={s.modalOverlay} onMouseDown={closeForm}>
                <div className={s.modal} onMouseDown={e => e.stopPropagation()}>
                    <button type="button" className={s.modalClose} onClick={closeForm} aria-label="Закрыть">×</button>
                    <h3 className={s.modalTitle}>Заказать звонок</h3>
                    <p className={s.modalText}>Оставьте номер телефона, и мы перезвоним вам в ближайшее время.</p>
                    <form className={s.modalForm}>
                        <input type="name" placeholder="Ваше имя" className={s.modalInput} />
                        <input type="tel" placeholder="Ваш телефон" className={s.modalInput} />
                        <button type="submit" className={s.modalSubmit}>Отправить</button>
                    </form>
                </div>
            </div>
        )}
        </> 
    )
}

export default Footer