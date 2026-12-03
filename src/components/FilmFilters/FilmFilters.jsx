import styles from './FilmFilters.module.css'

function FilmFilters({ filters, onChange, onReset }) {
  return (
    <div className={styles.filters}>

    
      <input
        type="text"
        name="search"
        placeholder="Пошук за назвою..."
        value={filters.search}
        onChange={onChange}
      />

      <select
        name="director"
        value={filters.director}
        onChange={onChange}
      >
        <option value="all">Усі режисери</option>
        <option value="Hayao Miyazaki">Хаяо Міядзакі</option>
        <option value="Isao Takahata">Ісао Такахата</option>
        <option value="other">Інші режисери</option>
      </select>

      <select
        name="sort"
        value={filters.sort}
        onChange={onChange}
      >
        <option value="old">Спочатку старі</option>
        <option value="new">Спочатку нові</option>
        <option value="rating">За рейтингом</option>
      </select>

      <button type="button" onClick={onReset}>
        Скинути
      </button>

    </div>
  )
}

export default FilmFilters