import "./About.css"
import girl from '../../assets/girl.svg';
const Abaut = () => {
  return (
    <section className="abaut">
        <div className="about__content">
            <h2 className="about__title">Acerca de mi</h2>
            <p className="about__paragraph">Soy desarollador</p>
            <p className="about__paragraph">Aprendizaje continuo</p>
            <a href="#" className="btn btn__light">ver mi GitHub</a>
        </div>
        <figure className="abaut__figure">
            <img src={girl} alt="developer" className="about__picture"/>
        </figure>
    </section>
    
)
}
export default Abaut