export interface Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}

export interface subCatgory {
  _id: string
  name: string
  slug: string
  category: string
  createdAt: string
  updatedAt: string
}
