import styles from './TarjetaContacto.module.css';

function TarjetaContacto({ nombre, linkedinURL, puesto, fotoURL }) {
  return (
    <div >
      <div className={styles.card}>
        <img 
          src={fotoURL} 
          className={styles.avatar} 
          alt={nombre} 
        />

        <div className={styles.cardbody}>
          <h6>{nombre}</h6>
          <p className="mb-1">{puesto}</p>
          <small>{linkedinURL}</small>
        </div>
      </div>
    </div>
  );
}

export default TarjetaContacto;