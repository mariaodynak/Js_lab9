import { useState } from 'react'; // 1. Імпортуємо хук useState

function Counter() {
  // 2. Створюємо змінну стану.
  // count - це саме значення (початкове 0).
  // setCount - це функція, яка змінює це значення.
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '2px solid #4CAF50', padding: '20px', margin: '20px', borderRadius: '10px', maxWidth: '300px' }}>
      <h3>Лічильник кліків</h3>
      
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
        Ви натиснули: {count} разів
      </p>

      {/* 3. При кліку викликаємо setCount і збільшуємо значення на 1 */}
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Натисни мене +
      </button>
      
      <button 
        onClick={() => setCount(0)}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginLeft: '10px' }}
      >
        Скинути
      </button>
    </div>
  );
}

export default Counter;