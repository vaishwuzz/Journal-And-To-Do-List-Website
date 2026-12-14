import { useLocalStorage } from './hooks/useLocalStorage'
import Background from './components/Background'
import Sidebar from './components/Sidebar'
import Journal from './pages/Journal'
import Todo from './pages/Todo'

export default function App() {
  const [section, setSection] = useLocalStorage('haven:section', 'journal')

  return (
    <div className={`app app--${section}`}>
      <Background />
      <Sidebar active={section} onSelect={setSection} />
      <main className="content">
        {section === 'journal' ? <Journal /> : <Todo />}
      </main>
    </div>
  )
}
