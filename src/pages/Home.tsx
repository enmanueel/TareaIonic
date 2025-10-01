import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonText, IonImg } from '@ionic/react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Inicio</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="home-container">
        <div className="home-box">
          {/* Foto de perfil */}
          <IonImg className="foto-perfil" src="/mi_foto.png" />

          {/* Información personal */}
          <IonText className="info-text">
            <h2>Enmanuel De Jesus Pichardo Salas</h2>
            <p>Enmanueldjpichardos@hotmail.com</p>
          </IonText>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
