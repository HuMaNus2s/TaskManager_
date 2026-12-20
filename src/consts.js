export const PRIORITIES = [
  { value: 'high', label: 'Высокая' },
  { value: 'medium', label: 'Средняя' },
  { value: 'low', label: 'Низкая' },
];

export const DEFAULT_PRIORITY = 'medium';

export function isPriority(value) {
  return PRIORITIES.some(priority => priority.value === value);
}

export function getPriorityLabel(value) {
  const priority = PRIORITIES.find(item => item.value === value);
  return priority ? priority.label : '';
}
