
import s from './MainPage.module.css'

import Footer from './Footer'

const MainPage = () => {
    return (
        <>
        <div className={s.aboutSection}>
            <div className={s.title}>Компания <span className={s.eland}>"Эланд"</span></div>
            <div className={s.header}>
            Проектирование, монтаж и программирование систем автоматизации и умных домов на базе Wiren Board
            </div>
            </div>
        <div className={s.cont}>
        <div className={s.title}>Официальный интегратор <span className={s.brand}>WirenBoard</span> в Иркутске</div>
        <div className={s.header}>Мы являемся официальным интегратором WirenBoard и работаем по рекомендациям производителя</div>
        <button className={s.btn}>ссылка на сертификат</button>
        </div>

        <div className={s.serviceCont}>
        <div className={s.service}>Перечень услуг:
            <div className={s.wrapper}>
                <ul>
                    <li>Проектирование систем автоматизации, умных домов</li>
                    <li>Монтаж щитов и слаботочных сетей</li>
                    <li>Программирование логики</li>
                    <li>Интеграция: климат, освещение, счетчики, вентиляция</li>
                    <li>Поддержка и споровождение систем автоматизации</li>
                </ul>
            </div>
                </div>
                <div className={s.prog}><div>
                    Через <span className={s.sprut}>Sprut.hub</span> реализуем:    
                </div>
                    <div className={s.wrapper}>
                    <ul>
                        <li>Гибкие сценарии освещения и климата</li>
                        <li>Централизованное, мультизональное, удаленное управление системой</li>
                        <li>Защита от протечек, настройка уведомлений через любой мессенджер по запросу</li>
                        <li>Автоматизация по расписанию</li>
                        <li>Интеграция с Алисой и умным домом Яндекс</li>
                    </ul>
                    </div>

                </div>
        </div>
        <div className={s.portfolio}>портфолио работ сюда</div>
        <Footer />
        </>
    )
}

export default MainPage