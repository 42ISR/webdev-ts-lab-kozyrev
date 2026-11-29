console.log("Привет, мир!")      // Привет, мир!
console.log(2 + 2)   // 4
let a = "new"
let b = "cooking"
let c = "delivering"
let d = "done"
let f = "cancelled"
type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"
function statusLabel(status: OrderStatus): string {
    switch (status) {
        case "new":
            console.log("Новый")
            break;
        case "cooking":
            console.log("Готовится")
            break;
        case "delivering":
            console.log("В доставке")
            break;
        case "done":
            console.log("Завершён")
            break;
        case "cancelled":
            console.log("Отменён")
            break;
        default:
            break;
    }
}
console.log(" -- Задание 1,1 -- ")
statusLabel(a)
statusLabel(b)
statusLabel(c)
statusLabel(d)
statusLabel(f)

function orderTotal(price: number, quantity: number, deliveryFee: number = 0): number {
    console.log(price * quantity + deliveryFee)
}
console.log(" -- Задание 1,2 -- ")
orderTotal(1,2,3)

let a3 = "done"
let b3 = "cancelled"
let c3 = "123"
function isFinalStatus(status: OrderStatus): boolean {
    switch (status) {
    case "done":
        console.log("True")
        break;
    case "cancelled":
        console.log("True")
        break;
    default:
    console.log("False")
        break;
    }
}
console.log(" -- Задание 1,3 -- ")
isFinalStatus(a3)
isFinalStatus(b3)
isFinalStatus(c3)

let a4 = "2"
let b4 = 2
let c4 = 2.5
let d4 = -1
function parseQuantity(raw: unknown): number | null{
    if (typeof raw === "number" && Number.isInteger(raw)){
        console.log(raw)
    }
    else {
        console.log(null)
    }
}
console.log(" -- Задание 1,4 -- ")
parseQuantity(a4)
parseQuantity(b4)
parseQuantity(c4)
parseQuantity(d4)

type Discount = 0 | 5 | 10 | 15
let a5 = 10
let b5 = 15
let c5 = 20
function applyDiscount(total: number, discount: Discount): number {
    console.log(total - total * discount / 100)
}

console.log(" -- Задание 1,5 -- ")
applyDiscount(a5, 0)
applyDiscount(b5, 10)
applyDiscount(c5, 15)
