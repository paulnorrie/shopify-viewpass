import {render} from 'preact';
import {LocationProvider, ErrorBoundary, Router, Route} from 'preact-iso';
import { BACKEND_URL } from "../../product-video-block/src/generated-config"; // generated at build-time by /scripts/generate-backend-url.mjs
// import HomePage from './pages/HomePage.jsx';
// import FAQPage from './pages/FAQPage.jsx';
// import SettingsPage from './pages/SettingsPage.jsx';
// import NotFoundPage from './pages/NotFoundPage.jsx';

export default async () => {
  render(<App />, document.body);
};

function App() {
    
  return (
    <s-text-field
          label="Backend Gateway"
          value={BACKEND_URL}
          readOnly
        />
    // <LocationProvider>
    //   <s-app-nav>
    //     <s-link href="/settings">Settings</s-link>
    //   </s-app-nav>
    //   <ErrorBoundary>
    //     <Router>
    //       <Route path="/" component={HomePage} />
    //       <Route path="/faq/:id" component={FAQPage} />
    //       <Route path="/settings" component={SettingsPage} />
    //       <Route default component={NotFoundPage} />
    //     </Router>
    //   </ErrorBoundary>
    // </LocationProvider>
  );
}
