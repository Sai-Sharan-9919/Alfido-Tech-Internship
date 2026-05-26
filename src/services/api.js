const initStorage = () => {
  if (!localStorage.getItem('alfido_resources')) {
    const defaultData = [
      { id: '1', title: 'MERN Analytics Setup', description: 'Configure base repository pipeline structures.' },
      { id: '2', title: 'Data Transformation Pipeline', description: 'Analyze incoming structural data components.' }
    ];
    localStorage.setItem('alfido_resources', JSON.stringify(defaultData));
  }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getResources = async () => {
  await delay(600);
  initStorage();
  return JSON.parse(localStorage.getItem('alfido_resources'));
};

export const getResourceById = async (id) => {
  await delay(400);
  initStorage();
  const list = JSON.parse(localStorage.getItem('alfido_resources'));
  return list.find(item => item.id === id);
};

export const createResource = async (data) => {
  await delay(500);
  initStorage();
  const list = JSON.parse(localStorage.getItem('alfido_resources'));
  const newItem = { id: Date.now().toString(), ...data };
  list.push(newItem);
  localStorage.setItem('alfido_resources', JSON.stringify(list));
  return newItem;
};

export const updateResource = async (id, data) => {
  await delay(500);
  initStorage();
  const list = JSON.parse(localStorage.getItem('alfido_resources'));
  const index = list.findIndex(item => item.id === id);
  if (index !== -1) {
    list[index] = { id, ...data };
    localStorage.setItem('alfido_resources', JSON.stringify(list));
  }
  return list[index];
};

export const deleteResource = async (id) => {
  await delay(400);
  initStorage();
  let list = JSON.parse(localStorage.getItem('alfido_resources'));
  list = list.filter(item => item.id !== id);
  localStorage.setItem('alfido_resources', JSON.stringify(list));
  return true;
};