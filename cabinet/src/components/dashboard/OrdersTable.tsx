import type { Order, OrderStatus, PaymentStatus } from '../../types/order'
import { Link } from 'react-router-dom'
import StatusBadge from '../shared/StatusBadge'

const orderStyles: Record<OrderStatus, string> = {
  'В работе': 'bg-amber-50 text-amber-700 ring-amber-600/10',
  'Завершена': 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  'Не указан': 'bg-slate-50 text-slate-600 ring-slate-600/10',
}

const paymentStyles: Record<PaymentStatus, string> = {
  'Оплачена': 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  'Ожидает оплаты': 'bg-amber-50 text-amber-700 ring-amber-600/10',
  'Не указан': 'bg-slate-50 text-slate-600 ring-slate-600/10',
}

const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })

export default function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-slate-50/80 text-xs font-medium text-slate-500">
          <tr><th className="px-6 py-4 font-medium">Заявка</th><th className="px-6 py-4 font-medium">Дата</th><th className="px-6 py-4 font-medium">Статус заявки</th><th className="px-6 py-4 font-medium">Статус оплаты</th><th className="px-6 py-4 text-right font-medium">Стоимость</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((order) => (
            <tr key={order.id} className="relative transition-colors hover:bg-slate-50/70 focus-within:bg-slate-50/70">
              <td className="px-6 py-5"><Link to={`/orders/${encodeURIComponent(order.id)}`} className="font-semibold text-ink after:absolute after:inset-0 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">{order.title}<span className="mt-1 block text-xs font-normal text-slate-400">{order.id}</span></Link></td>
              <td className="whitespace-nowrap px-6 py-5 text-slate-500">{order.date ? date.format(new Date(`${order.date}T00:00:00`)) : '—'}</td>
              <td className="px-6 py-5"><StatusBadge label={order.status} className={orderStyles[order.status]} /></td>
              <td className="px-6 py-5"><StatusBadge label={order.payment} className={paymentStyles[order.payment]} /></td>
              <td className="whitespace-nowrap px-6 py-5 text-right font-semibold text-ink">{money.format(order.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
