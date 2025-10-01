import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonText, IonGrid, IonRow, IonCol } from '@ionic/react';
import { useState } from 'react';
import './Sumadora.css';

const Sumadora: React.FC = () => {
  const [num1, setNum1] = useState<number | undefined>();
  const [num2, setNum2] = useState<number | undefined>();
  const [resultado, setResultado] = useState<number | null>(null);

  const sumar = () => {
    if (num1 !== undefined && num2 !== undefined) {
      setResultado(num1 + num2);
    } else {
      setResultado(null);
    }
  };

  const limpiar = () => {
    setNum1(undefined);
    setNum2(undefined);
    setResultado(null);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Sumadora</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="sumadora-container">
          <div className="sumadora-box">
            <h2 className="sumadora-titulo">Sumadora de números!</h2>

            <IonGrid>
              <IonRow>
                <IonCol>
                  <label className="input-label">Número 1</label>
                  <IonInput
                    className="input-field"
                    type="number"
                    value={num1}
                    onIonChange={(e) => setNum1(Number(e.detail.value))}
                  />
                </IonCol>
              </IonRow>

              <IonRow>
                <IonCol>
                  <label className="input-label">Número 2</label>
                  <IonInput
                    className="input-field"
                    type="number"
                    value={num2}
                    onIonChange={(e) => setNum2(Number(e.detail.value))}
                  />
                </IonCol>
              </IonRow>

              {/* Fila de botones: Sumar y Limpiar */}
              <IonRow className="botones-row">
                <IonCol>
                  <IonButton expand="block" onClick={sumar}>
                    Sumar
                  </IonButton>
                </IonCol>
                <IonCol>
                  <IonButton color="medium" expand="block" onClick={limpiar}>
                    Limpiar
                  </IonButton>
                </IonCol>
              </IonRow>

              {resultado !== null && (
                <IonRow>
                  <IonCol>
                    <IonText className="resultado-text">
                      Resultado: {resultado}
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

export default Sumadora;
