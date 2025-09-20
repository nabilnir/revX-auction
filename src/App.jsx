import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './components/Main/Main';

function App() {
  return (
    <>
      {/* Header section with Navigation */}
      <Header />

      {/* Main content section */}
      <Main />
        
      {/* Footer section */}
      <Footer />
    </>
  );
}

export default App;