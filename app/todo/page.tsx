'use client';
import Header from "../components/Header";
import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState<string>('');

  const addTodo = () => {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
    };
    setTodos([newTodo, ...todos]);
    setText('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="bg-[#121212] min-h-screen text-white font-display flex flex-col relative overflow-hidden">
        {/* Background Grid Texture */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] tech-grid pointer-events-none z-0"></div>
        
        <div className="relative z-10">
            <Header />
        </div>

        <main className="flex-1 container mx-auto px-4 py-8 relative z-10 max-w-4xl">
            <div className="flex flex-col gap-8">
                {/* Header Section */}
                <div className="flex items-end justify-between border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-2">Tasks</h1>
                        <p className="text-gray-400 font-mono text-sm">Manage your daily objectives</p>
                    </div>
                </div>

                {/* Todo List Container */}
                <div className="glass-panel rounded-3xl p-1 overflow-hidden">
                    <div className="bg-black/40 backdrop-blur-md rounded-[1.3rem] p-6 min-h-[400px]">
                        {/* Input Area */}
                        <div className="mb-8 flex gap-4">
                            <input 
                                type="text" 
                                placeholder="Add a new task..." 
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                            />
                            <button 
                                onClick={addTodo}
                                className="bg-primary text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity uppercase tracking-wide text-sm"
                            >
                                Add
                            </button>
                        </div>

                        {/* Task List */}
                        <div className="flex flex-col gap-3">
                            {todos.length === 0 && (
                                <div className="text-center text-gray-500 py-10 font-mono text-sm">
                                    No tasks yet. Add one to get started.
                                </div>
                            )}
                            {todos.map((todo) => (
                                <div 
                                    key={todo.id}
                                    onClick={() => toggleTodo(todo.id)}
                                    className="group flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all cursor-pointer"
                                >
                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${todo.done ? 'bg-primary border-primary' : 'border-gray-500 group-hover:border-primary'}`}>
                                        {todo.done && <span className="material-symbols-outlined text-black text-[16px] font-bold">check</span>}
                                    </div>
                                    <span className={`text-lg transition-all ${todo.done ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                                        {todo.text}
                                    </span>
                                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteTodo(todo.id);
                                            }}
                                            className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">delete</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
}
