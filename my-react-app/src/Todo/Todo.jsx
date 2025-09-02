import React, { useState } from 'react'
 
const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState([]);
    const [editId, setEditId] =useState(null);
    const [editValue, setEditValue] = useState('');
 
    const addTodo = () => {
        if (inputValue.trim() !== '') {
            const newTodo = {
                id: Date.now(),
                text: inputValue,
                completed: false,
                createdAt: new Date().toLocaleTimeString(),
          };
            setTodos([...todos, newTodo]);
            setInputValue('');
        }
    };
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };
    const toggleComplete = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ));
    };
    const startEdit = (id, text) => {
        setEditId(id);
        setEditValue(text);
    };
    const saveEdit = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, text: editValue } : todo
            ));
        setEditId(null);
    };
    const handlekeyPress = (e) => {
        if (e.key === 'Enter') {
            if (editId) {
                saveEdit(editId);
            }
  return (
          <div>Todo</div>
          )
}
 
export default Todo