import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, NotificationsProvider, IssuesProvider } from './store';
import AppRoutes from './routes';

// Global styles
import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/styles/variables.css';
import '../assets/styles/theme-light.css';
import '../assets/styles/theme-dark.css';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <NotificationsProvider>
          <IssuesProvider>
            <AppRoutes />
          </IssuesProvider>
        </NotificationsProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
