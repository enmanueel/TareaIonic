import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Experiencia.css';

const Experiencia: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mi Experiencia</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="experiencia-container">
        <div className="video-box">
          {/* Reemplaza el src con tu video de YouTube */}
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/TU_VIDEO_ID"
            title="Video de experiencia"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Experiencia;
