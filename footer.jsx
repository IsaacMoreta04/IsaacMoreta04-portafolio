import './footer.css';
import mail from '../../assets/mail.svg'

const footer = () => {
  return (
    <footer className='footer'>
        <div className='footer__content'>
            <h2 className='footer__title'>Contactanos</h2>
            <p className="footer__contact">0990467943</p>
            <p className="footer__email">email123@gmail.com</p>
            <a href="#" className="btn btn__light">Informacion</a>
        </div>
        <figure className='about__figure'>
            <img src={mail} alt="contacto" className="about__picture"/>
        </figure>
    </footer>
  )
}

export default footer

