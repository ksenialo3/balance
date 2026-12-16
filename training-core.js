const TrainingCore = (() => {
  const categories = {
    morning: 'Зарядка',
    strength: 'Силовая',
    stretching: 'Растяжка',
    mfr: 'МФР'
  };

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

    Object.keys(categories).forEach(category => {
      counts[category] = 0;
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
      categoryName:
        categories[workout.category] ||
        workout.categoryName,
      duration: Number(workout.duration),
      period: getPeriod(now),
      completedAt: now.toISOString()
    };
  }

  return {
    categories,
    getHistory,
    getPeriod,
    getRecordPeriod,
    getDateKey,
    getCounts,
    createRecord
  };
})();