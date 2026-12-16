const TrainingCore = (() => {
const defaultCategories = [
  { id: 'morning', name: 'Зарядка' },
  { id: 'strength', name: 'Силовая' },
  { id: 'stretching', name: 'Растяжка' },
  { id: 'mfr', name: 'МФР' }
];

function getCategories(includeArchived = false) {
  const saved = JSON.parse(
    localStorage.getItem('workoutCategories')
  );

  const list = Array.isArray(saved)
    ? saved
    : defaultCategories;

  return list
    .filter(item => includeArchived || !item.archived)
    .map(item => ({ ...item }));
}

function saveCategories(list) {
  localStorage.setItem(
    'workoutCategories',
    JSON.stringify(list)
  );
}

function getCategoryNames(includeArchived = false) {
  return Object.fromEntries(
    getCategories(includeArchived).map(item => [
      item.id,
      item.name
    ])
  );
}

function getCategoryName(id, fallback = '') {
  const category = getCategories(true).find(
    item => item.id === id
  );

  return category
    ? category.name
    : fallback;
}

const categories = getCategoryNames();

  function getHistory() {
    return JSON.parse(
      localStorage.getItem('workoutHistory')
    ) || [];
  }

  function getPeriod(date = new Date()) {
    const hour = date.getHours();

    return hour >= 5 && hour < 15
      ? 'morning'
      : 'evening';
  }

  function getRecordPeriod(item) {
    if (
      item.period === 'morning' ||
      item.period === 'evening'
    ) {
      return item.period;
    }

    return getPeriod(new Date(item.completedAt));
  }

  function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  function getCounts(history) {
    const counts = {};

getCategories(true).forEach(category => {
  counts[category.id] = 0;
});

    const morningDays = new Set();

    history.forEach(item => {
      if (getRecordPeriod(item) === 'morning') {
        morningDays.add(
          getDateKey(new Date(item.completedAt))
        );
      }

      if (
        item.category !== 'morning' &&
        Object.hasOwn(counts, item.category)
      ) {
        counts[item.category]++;
      }
    });

    counts.morning = morningDays.size;

    return counts;
  }

  function createRecord(workout) {
    const now = new Date();

    return {
      id: Date.now(),
      workoutId: workout.id ?? null,
      title: workout.title,
      category: workout.category,
      categoryName: getCategoryName(
      workout.category,
     workout.categoryName
     ),
      duration: Number(workout.duration),
      period: getPeriod(now),
      completedAt: now.toISOString()
    };
  }

return {
  get categories() {
    return getCategoryNames();
  },
  getCategories,
  saveCategories,
  getCategoryNames,
  getCategoryName,
  getHistory,
  getPeriod,
  getRecordPeriod,
  getDateKey,
  getCounts,
  createRecord
};

})();