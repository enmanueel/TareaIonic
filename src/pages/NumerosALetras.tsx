import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonText, IonGrid, IonRow, IonCol } from '@ionic/react';
import { useState } from 'react';
import './NumerosALetras.css';

const NumerosALetras: React.FC = () => {
  const [numero, setNumero] = useState<number | undefined>();
  const [letras, setLetras] = useState<string>('');

  const unidades = ['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
  const especiales = ['diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve'];
  const decenas = ['','diez','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
  const centenas = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];

  const convertirNumeroALetras = (num: number): string => {
    if(num === 0) return 'cero';
    if(num === 1000) return 'mil';

    let letras = '';

    let c = Math.floor(num / 100);
    let d = Math.floor((num % 100) / 10);
    let u = num % 10;

    // Centenas
    if(c > 0){
      if(num === 100) return 'cien';
      letras += centenas[c] + ' ';
    }

    // Decenas y unidades
    if(d === 1 && u > 0){ 
      letras += especiales[u] 
    } else {
      if(d > 0){
        letras += decenas[d];
        if(u > 0) letras += ' y ';
      }
      if(u > 0){
        letras += unidades[u];
      }
    }

    return letras.trim();
  };

  const traducir = () => {
    if(numero !== undefined && numero >= 0 && numero <= 1000){
      setLetras(convertirNumeroALetras(numero));
    } else {
      setLetras('Número fuera de rango (1-1000)');
    }
  };

  const limpiar = () => {
    setNumero(undefined);
    setLetras('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Traductor de Números</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="traductor-container">
          <div className="traductor-box">
            <h2 className="traductor-titulo">Número a Letras</h2>

            <IonGrid>
              <IonRow>
                <IonCol>
                  <label className="input-label">Número (1-1000)</label>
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
                  <IonButton expand="block" onClick={traducir}>Traducir</IonButton>
                </IonCol>
                <IonCol>
                  <IonButton color="medium" expand="block" onClick={limpiar}>Limpiar</IonButton>
                </IonCol>
              </IonRow>

              {letras && (
                <IonRow>
                  <IonCol>
                    <IonText className="resultado-text">{letras}</IonText>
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

export default NumerosALetras;
