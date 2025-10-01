import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonText, IonGrid, IonRow, IonCol } from '@ionic/react';
import { useState } from 'react';
import './TablaMultiplicar.css';

const TablaMultiplicar: React.FC = () => {
  const [numero, setNumero] = useState<number | undefined>();
  const [tabla, setTabla] = useState<number[]>([]);

  const generarTabla = () => {
    if (numero !== undefined) {
      const nuevaTabla = [];
      for (let i = 1; i <= 13; i++) {
        nuevaTabla.push(numero * i);
      }
      setTabla(nuevaTabla);
    } else {
      setTabla([]);
    }
  };

  const limpiar = () => {
    setNumero(undefined);
    setTabla([]);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="tabla-container">
          <div className="tabla-box">
            <h2 className="tabla-titulo">Tabla de multiplicar</h2>

            <IonGrid>
              <IonRow>
                <IonCol>
                  <label className="input-label">Número</label>
                  <IonInput
                    className="input-field"
                    type="number"
                    value={numero}
                    onIonChange={(e) => setNumero(Number(e.detail.value))}
                  />
                </IonCol>
              </IonRow>

              <IonRow className="botones-row">
                <IonCol>
                  <IonButton expand="block" onClick={generarTabla}>Generar</IonButton>
                </IonCol>
                <IonCol>
                  <IonButton color="medium" expand="block" onClick={limpiar}>Limpiar</IonButton>
                </IonCol>
              </IonRow>

              {tabla.length > 0 && (
                <IonRow>
                  <IonCol>
                    <IonText className="tabla-text">
                      {tabla.map((valor, index) => (
                        <p key={index}>{numero} x {index + 1} = {valor}</p>
                      ))}
                    </IonText>
                  </IonCol>
                </IonRow>
              )}
            </IonGrid>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TablaMultiplicar;
