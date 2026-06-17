export default function CategorySidebar({
  categories,
  selected,
  setSelected,
}) {
  return (
    <div className="sidebar">
      <h3>Categories</h3>

      {categories.map((cat) => (
        <button
          key={cat}
          className={
            selected === cat
              ? "active"
              : ""
          }
          onClick={() =>
            setSelected(cat)
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}