import React, { useState, useEffect } from 'react';
import initialData from './data.json';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [formData, setFormData] = useState({
    author: '',
    title: '',
    category: '',
    ingredients: '',
    instructions: ''
  });

  // Симуляция получения данных с "бэкенда" при монтировании
  useEffect(() => {
    setRecipes(initialData);
  }, []);

  // Обработчик ввода в форму
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Создание нового рецепта
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      alert("Пожалуйста, заполните как минимум автора и название рецепта.");
      return;
    }

    const newRecipe = {
      id: Date.now(), // уникальный ID
      ...formData,
      status: 'active'
    };

    setRecipes([...recipes, newRecipe]);
    
    // Сброс формы
    setFormData({
      author: '',
      title: '',
      category: '',
      ingredients: '',
      instructions: ''
    });
  };

  // Удаление рецепта
  const handleDelete = (id) => {
    setRecipes(recipes.filter(recipe => recipe.id !== id));
  };

  // Архивирование рецепта
  const handleArchive = (id) => {
    setRecipes(recipes.map(recipe => 
      recipe.id === id ? { ...recipe, status: 'archive' } : recipe
    ));
  };

  const activeRecipes = recipes.filter(r => r.status === 'active');
  const archivedRecipes = recipes.filter(r => r.status === 'archive');

  return (
    <div className="app-container">
      <header className="main-header">
        <h1>Кулинарный блог</h1>
      </header>

      <main className="main-content">
        {/* Левая колонка: Активные рецепты */}
        <section className="recipes-section card-style">
          <h2>Рецепты</h2>
          {activeRecipes.length === 0 ? (
            <p className="empty-message">Нет активных рецептов. Добавьте новый справа!</p>
          ) : (
            activeRecipes.map(recipe => (
              <article key={recipe.id} className="recipe-card">
                <h3>{recipe.title}</h3>
                <p><strong>Категория:</strong> {recipe.category || 'Не указана'}</p>
                <p><strong>Автор:</strong> {recipe.author}</p>
                <p><strong>Ингредиенты:</strong> {recipe.ingredients}</p>
                <p><strong>Способ приготовления:</strong> {recipe.instructions}</p>
                <div className="card-buttons">
                  <button 
                    className="btn btn-delete" 
                    onClick={() => handleDelete(recipe.id)}
                  >
                    Удалить
                  </button>
                  <button 
                    className="btn btn-archive" 
                    onClick={() => handleArchive(recipe.id)}
                  >
                    Архив
                  </button>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Правая колонка: Создание и Архив */}
        <aside className="sidebar">
          {/* Форма создания */}
          <section className="create-section card-style">
            <h2>Добавить рецепт</h2>
            <form onSubmit={handleSubmit} className="recipe-form">
              <div className="form-group">
                <label>Автор</label>
                <input 
                  type="text" 
                  name="author" 
                  value={formData.author} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Название рецепта</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Категория</label>
                <input 
                  type="text" 
                  name="category" 
                  value={formData.category} 
                  onChange={handleInputChange} 
                />
              </div>
              <div className="form-group">
                <label>Ингредиенты</label>
                <textarea 
                  name="ingredients" 
                  value={formData.ingredients} 
                  onChange={handleInputChange} 
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Способ приготовления</label>
                <textarea 
                  name="instructions" 
                  value={formData.instructions} 
                  onChange={handleInputChange} 
                  rows="4"
                />
              </div>
              <button type="submit" className="btn btn-create">Создать</button>
            </form>
          </section>

          {/* Список архивных рецептов */}
          <section className="archive-section">
            <h2>Архив</h2>
            {archivedRecipes.length === 0 ? (
              <p className="empty-message">Архив пуст</p>
            ) : (
              <ul className="archive-list">
                {archivedRecipes.map(recipe => (
                  <li key={recipe.id}>{recipe.title}</li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </main>

      <footer className="main-footer">
        <p>Рецепты династии Ивановых</p>
      </footer>
    </div>
  );
}

export default App;