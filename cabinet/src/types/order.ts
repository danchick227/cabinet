export type OrderStatus = 'В работе' | 'Завершена' | 'Не указан'
export type PaymentStatus = 'Оплачена' | 'Ожидает оплаты' | 'Не указан'

export type Position = {
  id: string
  clientName: string
  status: 'Ожидает' | 'Ожидает подбора' | 'Подобрано' | 'Не указан'
  quantity: number
  price?: number
  deliveryDate?: string
  unit?: string
  shippingEta?: string
  supplierName?: string
  supplierSku?: string
}

export type Order = {
  id: string
  title: string
  date: string
  status: OrderStatus
  payment: PaymentStatus
  price: number
}
