import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  product: [
      {
      id: 1,
      name: 'Black Coffee',
      price: 15,
      image: 'https://www.kauveryhospitalsbangalore.com/assets/uploads/blog/mobcup_68526509d42eb.jpg'
    },
    {
      id: 2,
      name: 'Cappuccino',
      price: 180,
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348'
    },
    {
      id: 3,
      name: 'Latte',
      price: 140,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'
    },
    {
      id: 4,
      name: 'Espresso',
      price: 100,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93'
    },
    {
      id: 5,
      name: 'Cold Coffee',
      price: 160,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'
    },
     {
      id: 6,
      name: 'Americano',
      price: 120,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'
    },
     {
      id: 7,
      name: 'Mocha',
      price: 220,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'
    },
      {
      id: 8,
      name: 'Macchiato',
      price: 150,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'
    },
  ]
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {}
})

export default productSlice.reducer