import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, IonTabs, IonTabBar, IonTabButton, IonLabel, IonIcon, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { home, calculator, grid, documentText, videocam } from 'ionicons/icons'; // 👈 Agregado videocam
import Home from './pages/Home';
import Sumadora from './pages/Sumadora';  
import TablaMultiplicar from './pages/TablaMultiplicar'; 
import NumerosALetras from './pages/NumerosALetras';
import Experiencia from './pages/Experiencia'; // 👈 Nueva página

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/sumadora">
            <Sumadora />
          </Route>
          <Route exact path="/tabla-multiplicar">
            <TablaMultiplicar />
          </Route>
          <Route exact path="/numeros-a-letras">
            <NumerosALetras />
          </Route>
          <Route exact path="/experiencia">
            <Experiencia />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>

        {/* Barra de navegación inferior */}
        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon icon={home} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>

          <IonTabButton tab="sumadora" href="/sumadora">
            <IonIcon icon={calculator} />
            <IonLabel>Sumadora</IonLabel>
          </IonTabButton>

          <IonTabButton tab="tabla" href="/tabla-multiplicar">
            <IonIcon icon={grid} /> 
            <IonLabel>Tabla</IonLabel>
          </IonTabButton>

          <IonTabButton tab="numeros-a-letras" href="/numeros-a-letras">
            <IonIcon icon={documentText} />
            <IonLabel>Letras</IonLabel>
          </IonTabButton>

          <IonTabButton tab="experiencia" href="/experiencia">
            <IonIcon icon={videocam} /> {/* Icono para Experiencia */}
            <IonLabel>Video</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
