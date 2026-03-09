import { useState, ChangeEvent } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState<string>('')
  const [isValid, setIsValid] = useState<boolean>(true)

    function changeBackground (e: ChangeEvent<HTMLInputElement>) {
      let value = e.target.value

      if(!value.startsWith('#')) {
        value = '#' + value
      }

      setIsValid(isValidColor(value))
      setColor(value)
    }

    function isValidColor(val: string): boolean {
      const regEx = /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/

      return regEx.test(val)
    }

  return (
    <div style={{ backgroundColor: isValid ? color : 'white', minHeight: '100vh' }}>
      <form action="" style={styles.formWrapper}>
      <input type="text" value={color} onChange={changeBackground} id="form-color" style={styles.input} />
      {color && !isValid && (
        <p style={{ color: 'red' }}>Неверный формат цвета</p>
      )}

      <label htmlFor="form-color" style={styles.label}>{color}</label>

      </form>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  formWrapper: {display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem'},
  input: {padding: '0.5rem 1rem', borderRadius: '0.5rem'},
  label: {fontSize: '2rem'},
}

export default App
