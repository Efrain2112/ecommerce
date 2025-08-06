import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface CartItem {
  id: string
  name: string
  price: number
  imageUrl: string
  quantity: number
  selectedSize?: string
}

interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">, quantity: number, selectedSize?: string) => void
  updateItemQuantity: (id: string, quantity: number, selectedSize?: string) => void
  removeItem: (id: string, selectedSize?: string) => void
  clearCart: () => void
  getTotalPrice: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity, selectedSize) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex((i) => i.id === item.id && i.selectedSize === selectedSize)

          if (existingItemIndex > -1) {
            const newItems = [...state.items]
            newItems[existingItemIndex].quantity += quantity
            return { items: newItems }
          } else {
            return { items: [...state.items, { ...item, quantity, selectedSize }] }
          }
        })
      },
      updateItemQuantity: (id, quantity, selectedSize) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.selectedSize === selectedSize ? { ...item, quantity } : item,
          ),
        }))
      },
      removeItem: (id, selectedSize) => {
        set((state) => ({
          items: state.items.filter((item) => !(item.id === id && item.selectedSize === selectedSize)),
        }))
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
    }),
    {
      name: "cart-storage", // name of the item in localStorage
      storage: createJSONStorage(() => localStorage), // use localStorage
    },
  ),
)
