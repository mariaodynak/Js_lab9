import Counter from './Counter'; 

function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Завдання з useState</h1>
      <p>Спробуйте натиснути кнопки нижче:</p>
      
      {/* Виводимо компонент */}
      <Counter />
      
    </div>
  );
}

export default App;