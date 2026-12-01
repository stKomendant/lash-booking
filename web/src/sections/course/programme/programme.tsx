import s from "./programme.module.css"
import {programmeData} from "./programme-data"

const Programme = () => {
return(
    <section className="container">
    <p className={s.label}>Programme</p>

    <div>
    <h2 className={s.title}>What you'll learn</h2>

     <ol className={s.list}>
      {programmeData.map((item) =>
       <li className={s.item} key={item.id}>
        <p className={s.logo}>{item.logo}</p>
        <p className={s.description}>{item.description}</p>
       </li>
      )}
     </ol>
     
    </div>
    </section>
)
}

export default Programme