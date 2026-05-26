import { TodoItem } from './components/TodoItem/TodoItem.tsx';
import './App.css'
import type { TodoItemType } from "./shared/types.ts";
import { useState } from "react";
import { TodoForm } from './components/TodoForm/TodoForm.tsx';

import decorationLeft from './assets/icons8-activities-64.png';
import decorationRight from './assets/icons8-to-do-list-64.png';
import decorationBottom from './assets/icons8-to-do-list-100.png';
import floatingIcon from './assets/icons8-checklist-53.png';
import checklistIcon from './assets/icons8-online-checklist-53.png';

const mockTodos: TodoItemType[] = [{
  id: 1,
  label: 'Сдать чекпоинт по проектно-технологической практике СРОЧНО !!!',
  isChecked: false
}, {
  id: 2,
  label: 'Сдать семестровку Кириллу!',
  isChecked: false
}, {
  id: 3,
  label: 'Купить хлеб и сосиски :)',
  isChecked: true
}]

function App() {
  const [todos, setTodos] = useState<TodoItemType[]>(mockTodos);

  const handleTaskCheckedChange = (id: number) => {
    setTodos((prevState) => {
      return prevState.map((value) => {
        if (value.id === id) {
          return {
            ...value,
            isChecked: !value.isChecked
          }
        }
        return value;
      })
    });
  }

  const handleAddTodo = (newTodo: TodoItemType) => {
      setTodos((prevTodos) => [...prevTodos, newTodo]);
  };
  
  return (
      <div className="todo-list">
          <img 
            src={decorationLeft} 
            alt="decoration" 
            className="todo-list__decoration-left" 
          />
          <img 
            src={decorationRight} 
            alt="decoration" 
            className="todo-list__decoration-right" 
          />
          <img 
            src={decorationBottom} 
            alt="decoration" 
            className="todo-list__decoration-bottom" 
          />
          
          <h1>
              <img src={checklistIcon} alt="checklist" style={{ width: '32px', height: '32px' }} />
              Мой TodoList
          </h1>
          <p>Организуй свои задачи</p>
          
          <div style={{ position: 'relative' }}>
              <TodoForm onAdd={handleAddTodo} />
              <img 
                src={floatingIcon} 
                alt="floating" 
                className="todo-form__floating-icon" 
              />
          </div>
          
          {todos.map((value) => (
              <TodoItem 
                  id={value.id} 
                  key={value.id} 
                  label={value.label} 
                  done={value.isChecked} 
                  onChange={handleTaskCheckedChange} 
              />
          ))}
      </div>
  )
}

export default App