import React from 'react';
import './App.css';
import PatientList from './components/PatientList';
import VisitList from './components/VisitList';
import AddPatientForm from './components/AddPatientForm';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Bills System</h1>
        <p>A HIPAA-compliant practice management system for specialists</p>
      </header>
      <main>
        <section>
          <AddPatientForm />
        </section>
        <section>
          <PatientList />
        </section>
        <section>
          <VisitList />
        </section>
      </main>
    </div>
  );
}

export default App;