import React, { useState } from 'react';
import '../styles/searchbar.css';

const SearchBar = ({ onSearch, onFilterChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setCategory(cat);
    onFilterChange({ category: cat, priority, sortBy });
  };

  const handlePriorityChange = (e) => {
    const prio = e.target.value;
    setPriority(prio);
    onFilterChange({ category, priority: prio, sortBy });
  };

  const handleSortChange = (e) => {
    const sort = e.target.value;
    setSortBy(sort);
    onFilterChange({ category, priority, sortBy: sort });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategory('');
    setPriority('');
    setSortBy('createdAt');
    onSearch('');
    onFilterChange({ category: '', priority: '', sortBy: 'createdAt' });
  };

  return (
    <div className="search-bar-container">
      <div className="search-input-group">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks by title, description, or tags..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            value={category}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            <option value="">All Categories</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="shopping">Shopping</option>
            <option value="health">Health</option>
            <option value="education">Education</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="priority">Priority:</label>
          <select
            id="priority"
            value={priority}
            onChange={handlePriorityChange}
            className="filter-select"
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort By:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={handleSortChange}
            className="filter-select"
          >
            <option value="createdAt">Newest First</option>
            <option value="deadline">By Deadline</option>
            <option value="priority">By Priority</option>
          </select>
        </div>

        <button
          onClick={handleClearFilters}
          className="btn-clear-filters"
          title="Clear all filters"
        >
          ✕ Clear
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
