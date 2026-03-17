const subwayOptions = [
  {
    name: 'Московская',
    code: 'Moscow',
  },
  {
    name: 'Арбат',
    code: 'Arbat',
  },
  {
    name: 'Александровский сад',
    code: 'Alexanders Garden',
  },
  {
    name: 'Парк Культуры',
    code: 'Culture',
  },
  {
    name: 'Театральная',
    code: 'Theater',
  },
];

export default function FilterCafes({ selectedSubway, onSubwayChange }) {
  return (
    <div className="controls">
      <select
        name="subway"
        id="subway"
        value={selectedSubway}
        onChange={(e) => onSubwayChange(e.target.value)}
      >
        <option value="All">Все</option>
        {subwayOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
}

