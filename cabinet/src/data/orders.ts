import { readDatabase } from './database'
import type { Order, Position } from '../types/order'

const db = readDatabase()

export const orders: Order[] = db.orders.map((row) => ({
  id: row.number,
  title: `Заявка ${row.number}`,
  date: row.date ?? '',
  status: row.status === 'in_progress' ? 'В работе' : row.status === 'completed' ? 'Завершена' : 'Не указан',
  payment: row.paymentStatus === 'unpaid' ? 'Ожидает оплаты' : row.paymentStatus === 'paid' ? 'Оплачена' : 'Не указан',
  price: Number(row.totalKopecks) / 100,
}))

export function getOrderDetails(id: string) {
  const row = db.orders.find((item) => item.number === id)
  if (!row) return undefined
  const positions: Position[] = db.positions.filter((item) => item.orderNumber === id).map((item) => ({
    id: item.id,
    clientName: item.clientName,
    status: item.status === 'matched' ? 'Подобрано' : item.status === 'pending' ? 'Ожидает подбора' : 'Не указан',
    quantity: Number(item.quantity),
    unit: item.unit,
    price: item.unitPriceKopecks === '' ? undefined : Number(item.unitPriceKopecks) / 100,
    shippingEta: item.shippingEta,
    supplierName: item.supplierName,
    supplierSku: item.supplierSku,
  }))
  return { order: orders.find((item) => item.id === id)!, sourceOrder: row, sourcePositions: db.positions.filter((item) => item.orderNumber === id), positions, payer: db.organizations.find((item) => item.id === row.payerId), invoice: db.invoices.find((item) => item.orderNumber === id), processingNote: row.processingNote }
}
