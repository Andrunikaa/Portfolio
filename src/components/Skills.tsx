import "../index.css";

interface SkillsProps {
  skills: string[];
  categories?: {
    [key: string]: string[];
  };
}

export default function Skills({ skills, categories }: SkillsProps) {
  if (skills.length === 0) {
    return null;
  }

  // Если есть категории, используем их
  if (categories) {
    return (
      <div className="skills">
        <h2 className="skills__title">Мои навыки</h2>
        <div className="skills__container">
          {Object.entries(categories).map(([category, items]) => (
            <div key={category} className="skills__category">
              <h3 className="skills__category-title">{category}</h3>
              <div className="skills__category-items">
                {items.map((skill, index) => (
                  <div
                    key={index}
                    className="skills__item"
                    data-category={category.toLowerCase()}
                  >
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Обычное отображение
  return (
    <div className="skills">
      <h2 className="skills__title">Мои навыки</h2>
      <div className="skills__container">
        {skills.map((skill, index) => (
          <div key={index} className="skills__item">
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
