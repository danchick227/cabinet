import { useState } from 'react'
import type { Position } from '../../types/order'
import StatusBadge from '../shared/StatusBadge'

const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })

export default function PositionsTable({ positions }: { positions: Position[] }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Все статусы')
  const visiblePositions = positions.filter((position) =>
    (status === 'Все статусы' || position.status === status) &&
    position.clientName.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <section aria-labelledby="positions-heading" className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-sm">
      <div className="flex flex-col gap-5 border-b border-slate-100 p-5 max-sm:p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="positions-heading" className="text-lg font-semibold text-ink">Товары <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">{positions.length}</span></h2>
          <p className="mt-1 text-sm text-slate-500">Позиции вашей заявки</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative block">
            <span className="sr-only">Поиск товаров</span>
            <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по названию" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 max-sm:min-h-11 max-sm:text-base max-sm:placeholder:text-sm sm:w-64" />
          </label>
          <label>
            <span className="sr-only">Статус подбора</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 max-sm:min-h-11 max-sm:text-base">
              <option>Все статусы</option><option>Ожидает подбора</option><option>Подобрано</option>
            </select>
          </label>
        </div>
      </div>
      <ul role="list" className="grid gap-3 p-4 wrap-anywhere empty:hidden sm:hidden">
        {visiblePositions.map((position) => (
          <li key={position.id} className="min-w-0 rounded-xl border border-slate-200 p-3 text-sm">
            <p className="font-semibold text-ink">{position.clientName}</p>
            {position.supplierName && (
              <p className="mt-1 text-xs text-slate-500">
                Подобрано: {position.supplierName}{position.supplierSku && ` (${position.supplierSku})`}
              </p>
            )}
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <dt className="text-xs text-slate-500">Статус</dt>
                <dd className="mt-1"><StatusBadge label={position.status} className={position.status === 'Подобрано' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} /></dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Количество</dt>
                <dd className="mt-1">{position.quantity} {position.unit}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Цена за единицу</dt>
                <dd className="mt-1">{position.price === undefined ? '—' : money.format(position.price)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Срок доставки</dt>
                <dd className="mt-1">{position.shippingEta || (position.deliveryDate ? date.format(new Date(`${position.deliveryDate}T00:00:00`)) : '—')}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="overflow-x-auto max-sm:hidden">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50/80 text-xs font-medium text-slate-500">
          <tr><th className="px-6 py-4 font-medium">Наименование</th><th className="px-6 py-4 font-medium">Статус</th><th className="px-6 py-4 font-medium">Количество</th><th className="px-6 py-4 font-medium">Цена за единицу</th><th className="px-6 py-4 font-medium">Срок доставки</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visiblePositions.map((position) => (
              <tr key={position.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-6 py-5 font-semibold text-ink">{position.clientName}{position.supplierName && <span className="mt-1 block text-xs font-normal text-slate-500">Подобрано: {position.supplierName}{position.supplierSku && ` (${position.supplierSku})`}</span>}</td>
                <td className="px-6 py-5"><StatusBadge label={position.status} className={position.status === 'Подобрано' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10' : 'bg-amber-50 text-amber-700 ring-amber-600/10'} /></td>
                <td className="px-6 py-5 text-slate-500">{position.quantity} {position.unit}</td>
                <td className="whitespace-nowrap px-6 py-5 text-slate-500">{position.price === undefined ? '—' : money.format(position.price)}</td>
                <td className="px-6 py-5 text-slate-500">{position.shippingEta || (position.deliveryDate ? date.format(new Date(`${position.deliveryDate}T00:00:00`)) : '—')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
