import { useState } from 'react'
import type { Order } from '../../types/order'
import OrdersTable from './OrdersTable'

export default function OrdersSection({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Все статусы')
  const visibleOrders = orders.filter((order) =>
    (status === 'Все статусы' || order.status === status) &&
    `${order.id} ${order.title}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-sm" aria-labelledby="orders-heading">
      <div className="flex flex-col gap-5 border-b border-slate-100 p-5 max-sm:p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="orders-heading" className="text-lg font-semibold text-ink">Мои заявки <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">{orders.length}</span></h2>
          <p className="mt-1 text-sm text-slate-500">Все ваши заявки и информация по ним</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative block">
            <span className="sr-only">Поиск заявок</span>
            <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по номеру или названию" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 max-sm:min-h-11 max-sm:text-base max-sm:placeholder:text-sm sm:w-64" />
          </label>
          <label>
            <span className="sr-only">Статус заявки</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 max-sm:min-h-11 max-sm:text-base">
              <option>Все статусы</option><option>В работе</option><option>Завершена</option>
            </select>
          </label>
        </div>
      </div>
      <OrdersTable orders={visibleOrders} />
      {visibleOrders.length === 0 && <p className="px-6 py-12 text-center text-sm text-slate-500">Заявки не найдены. Попробуйте изменить условия поиска.</p>}
    </section>
  )
}
