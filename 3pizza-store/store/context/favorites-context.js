import { createContext, useState } from 'react'

export const FavoritesContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
})

function FavoritesContextProvider({ children }) {
  const [favoriteMealIds, setFavoriteMealIds] = useState([])

  const addFavorite = (id) => {
    setFavoriteMealIds((prev) => [id, ...prev])
  }

  const removeFavorite = (id) => {
    setFavoriteMealIds((prev) => prev.filter((favoriteId) => favoriteId !== id))
  }

  const values = {
    ids: favoriteMealIds,
    addFavorite,
    removeFavorite,
  }

  return (
    <FavoritesContext.Provider value={values}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesContextProvider
