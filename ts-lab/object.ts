type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"
interface IMenuItem {
    readonly id: string
    title: string
    price: number
    tags?: string[]
    label(): string
}
const menu: IMenuItem[] = [
  {
    id: "m1",
    title: "Капучино",
    price: 250,
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
  {
    id: "m2",
    title: "Круассан",
    price: 180,
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
  {
    id: "m3",
    title: "Чизкейк",
    price: 320,
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
];
console.log(" -- Задание 2,1 -- ")
menu.forEach((item) => console.log(item.label()));

interface IOrderItem {
    menuItemId: string
    title: string
    price: number
    quantity: number
    comment?: string
}
const capuchino: IOrderItem = 
  {
    menuItemId: "m1",
    title: "Капучино",
    price: 250,
    quantity: 2
  }
const cruassan: IOrderItem = 
  {
    menuItemId: "m2",
    title: "Круасан",
    price: 150,
    quantity: 3
  }
function itemTotal(item: IOrderItem): number{
    return item.price * item.quantity
}
console.log(" -- Задание 2,2 -- ")
console.log(itemTotal(capuchino))

interface ICustomer {
    name: string 
    phone: string
}
interface IOrder {
    id: string
    customer: ICustomer
    items: IOrderItem[]
    status: OrderStatus
    createdAt: string
}
const customOrder: IOrder = 
    {
        id: "c1",
        customer: {
            name: "Владимир",
            phone: "8(123)456-78-90"
        },
        items: [
            capuchino,
            cruassan
        ],
        status: "new",
        createdAt: "15.09.2025"
    }

function orderTotal(order: IOrder): number {
  return order.items.reduce((sum, item) => sum + itemTotal(item), 0);
}
console.log(" -- Задание 2,3 -- ")
console.log(orderTotal(customOrder))