import s from "./teacher.module.css"

const Teacher = () => {
    return(
        <section className={s.section}>
        <div className="container">
            <div className={s.content}>
            <div className={s.avatar}>K</div>
            <div className={s.text}>
                <h2 className={s.title}>Your teacher, Katrin</h2>
                <p className={s.description}>[A few sentences about Katrin: how long she has been a lash artist, how many sets she has done, why she teaches.]</p>
            </div>
            </div>
        </div>
        </section>
    )
}

export default Teacher;