import OrdersSection from '../components/dashboard/OrdersSection'
import Card from '../components/dashboard/Card'
import { orders } from '../data/orders'

export default function Dashboard() {
  const stats = [
    { label: 'Всего заявок', value: orders.length, description: 'За всё время', icon: '▤', color: 'bg-blue-50 text-brand' },
    { label: 'В работе', value: orders.filter((order) => order.status === 'В работе').length, description: 'Активные заявки', icon: '◷', color: 'bg-amber-50 text-amber-600' },
    { label: 'Завершено', value: orders.filter((order) => order.status === 'Завершена').length, description: 'Выполненные заявки', icon: '✓', color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Ожидают оплаты', value: orders.filter((order) => order.payment === 'Ожидает оплаты').length, description: 'Заявки к оплате', icon: '₽', color: 'bg-violet-50 text-violet-600' },
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-brand">Личный кабинет</p>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Обзор заявок</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">Следите за статусом заявок и оплатой в одном месте.</p>
      </div>
      <section aria-label="Статистика заявок" className="grid grid-cols-2 gap-4 max-sm:auto-rows-fr max-sm:gap-2 xl:grid-cols-4">
        {stats.map((stat) => <Card key={stat.label} {...stat} />)}
      </section>
      <OrdersSection orders={orders} />
    </main>
  )
}
