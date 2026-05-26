import { useState } from 'react';
import type { TodoItemType } from '../../shared/types.ts';

type TodoFormProps = {
    onAdd: (todoItem: TodoItemType) => void;
};

export function TodoForm({ onAdd }: TodoFormProps) {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const trimmedValue = inputValue.trim();
        if (trimmedValue === '') return;

        const newTodo: TodoItemType = {
            id: Date.now(),
            label: trimmedValue,
            isChecked: false
        };

        onAdd(newTodo);
        setInputValue('');
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Новая задача..."
            />
            <button type="submit">➕ Добавить</button>
        </form>
    );
}