import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import regular from '../../assets/fonts/LiberationSans-Regular.ttf?url'
import bold from '../../assets/fonts/LiberationSans-Bold.ttf?url'
import type { InvoiceRow, OrderRow, OrganizationRow, PositionRow } from '../../data/database'

Font.register({ family: 'LiberationSans', fonts: [{ src: regular }, { src: bold, fontWeight: 700 }] })

const styles = StyleSheet.create({
  page: { fontFamily: 'LiberationSans', fontSize: 9, paddingTop: 34, paddingHorizontal: 36, paddingBottom: 45, color: '#26313d' },
  title: { fontSize: 18, fontWeight: 700, color: '#172c46' },
  subtitle: { fontSize: 11, marginTop: 4 },
  warning: { backgroundColor: '#fff2cf', color: '#8a4e00', fontWeight: 700, padding: 9, marginVertical: 15 },
  info: { lineHeight: 1.5, marginBottom: 15 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#eaf0f6', paddingVertical: 7, paddingHorizontal: 5, fontWeight: 700 },
  row: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: '#d8e0e9', paddingVertical: 7, paddingHorizontal: 5 },
  number: { width: '5%' }, name: { width: '51%' }, quantity: { width: '13%', textAlign: 'right' }, price: { width: '15%', textAlign: 'right' }, sum: { width: '16%', textAlign: 'right' },
  total: { marginTop: 16, textAlign: 'right', fontSize: 12, fontWeight: 700 },
  note: { marginTop: 12, lineHeight: 1.4 },
  footer: { position: 'absolute', bottom: 20, left: 36, right: 36, fontSize: 8, color: '#6a7682', borderTopWidth: 0.5, borderTopColor: '#d8e0e9', paddingTop: 6 },
})

const rubles = (kopecks: number) => new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(kopecks / 100)

export default function InvoiceDocument({ order, invoice, payer, positions }: { order: OrderRow; invoice: InvoiceRow; payer?: OrganizationRow; positions: PositionRow[] }) {
  const included = positions.filter((item) => item.status === 'matched' && item.unitPriceKopecks !== '')
  const pending = positions.filter((item) => !included.includes(item))
  const total = included.reduce((sum, item) => sum + Number(item.unitPriceKopecks) * Number(item.quantity), 0)
  const training = invoice.isTraining === 'true'
  return (
    <Document title={`Счёт ${invoice.number}`}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{training ? 'УЧЕБНЫЙ СЧЁТ' : 'СЧЁТ'}</Text>
        <Text style={styles.subtitle}>{invoice.number} / Заявка №{order.number}</Text>
        {training && <Text style={styles.warning}>ВЫМЫШЛЕННЫЕ ДАННЫЕ. НЕ ДЛЯ РЕАЛЬНЫХ ПЛАТЕЖЕЙ.</Text>}
        <View style={styles.info}>
          <Text>Поставщик: не указан</Text>
          <Text>Плательщик: {payer?.name || 'не указан'}</Text>
          {payer && <><Text>ИНН {payer.inn} / КПП {payer.kpp}</Text><Text>{payer.address} / {payer.email}</Text></>}
          {training && <Text>Банковские реквизиты не указаны: документ учебный.</Text>}
        </View>
        <View style={styles.tableHeader} fixed><Text style={styles.number}>№</Text><Text style={styles.name}>Товар поставщика</Text><Text style={styles.quantity}>Кол-во</Text><Text style={styles.price}>Цена, руб.</Text><Text style={styles.sum}>Сумма, руб.</Text></View>
        {included.map((item) => <View style={styles.row} key={item.id} wrap={false}>
          <Text style={styles.number}>{item.id}</Text><Text style={styles.name}>{item.supplierName || item.clientName}</Text><Text style={styles.quantity}>{item.quantity} {item.unit}</Text><Text style={styles.price}>{rubles(Number(item.unitPriceKopecks))}</Text><Text style={styles.sum}>{rubles(Number(item.unitPriceKopecks) * Number(item.quantity))}</Text>
        </View>)}
        <Text style={styles.total}>Итого к оплате: {rubles(total)} руб.</Text>
        {training && <Text style={styles.note}>Учебная сумма; отдельное начисление НДС не предусмотрено.</Text>}
        {pending.map((item) => <Text key={item.id} style={styles.note}>Позиция {item.id}: {item.clientName}, {item.quantity} {item.unit} — {item.status === 'pending' ? 'ожидает подбора' : 'не включена'}, в счёт и итог не включена.</Text>)}
        <Text style={styles.note}>В счёт включены только позиции с подбором и ценой: {included.length} из {positions.length}. Статус оплаты: {order.paymentStatus === 'unpaid' ? 'не оплачено' : order.paymentStatus === 'paid' ? 'оплачено' : 'не указан'}.</Text>
        {invoice.note && <Text style={styles.note}>{invoice.note}</Text>}
        <Text style={styles.footer} fixed render={({ pageNumber }) => `${training ? 'Учебный документ / Вымышленные реквизиты / Не для реальных платежей' : `Счёт ${invoice.number}`}   ${pageNumber}`} />
      </Page>
    </Document>
  )
}
