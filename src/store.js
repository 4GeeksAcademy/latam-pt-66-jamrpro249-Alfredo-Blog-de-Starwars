export const initialStore = () => {
  return {
    characters: [],
    planets: [],
    vehicles: [],
    favorites: [],
    todos: [
      { id: 1, title: "Make the bed", background: null },
      { id: 2, title: "Do my homework", background: null }
    ]
  };
};

export default function storeReducer(store, action) {
  switch (action.type) {
    case 'SET_CHARACTERS':
      return {
        ...store,
        characters: action.payload
      };

    case 'SET_PLANETS':
      return {
        ...store,
        planets: action.payload
      };

    case 'SET_VEHICLES':
      return {
        ...store,
        vehicles: action.payload
      };

    case 'ADD_FAVORITE':
      if (store.favorites.find(fav => fav.name === action.payload.name)) {
        return store;
      }
      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      };

    case 'REMOVE_FAVORITE':
      return {
        ...store,
        favorites: store.favorites.filter(fav => fav.name !== action.payload)
      };

    case 'ADD_TASK_COLOR':
      return {
        ...store,
        todos: store.todos.map((todo) =>
          todo.id === action.payload.id ? { ...todo, background: action.payload.color } : todo
        )
      };

    default:
      return store;
  }
}



