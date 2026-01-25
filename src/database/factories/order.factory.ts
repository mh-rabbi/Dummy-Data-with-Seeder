import { setSeederFactory } from 'typeorm-extension';
import { Order } from '../../entities/order.entity';

export default setSeederFactory(Order, (faker) => {
    const order = new Order();
    order.amount = parseFloat(faker.commerce.price({ min: 100, max: 5000 }));
    order.sellAmount = order.amount * 0.9;
    order.sellDiscount = order.amount - order.sellAmount;
    order.sellComission = order.sellAmount * 0.05;
    order.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 150 }));
    order.serviceCharge = parseFloat(faker.commerce.price({ min: 0, max: 50 }));
    order.gatewayCharge = parseFloat(faker.commerce.price({ min: 0, max: 30 }));
    order.payable = order.sellAmount + order.deliveryCharge + order.serviceCharge + order.gatewayCharge;
    order.status = faker.helpers.arrayElement(['Pending', 'Processing', 'Shipped', 'Delivered']);
    order.paymentStatus = faker.helpers.arrayElement(['Pending', 'Paid', 'Failed']);
    order.paidAmount = order.paymentStatus === 'Paid' ? order.payable : 0;
    order.dueAmount = order.payable - order.paidAmount;
    order.invoiceId = 'INV-' + faker.string.alphanumeric(10).toUpperCase();
    order.trackingNumber = 'TRK-' + faker.string.alphanumeric(12).toUpperCase();
    order.deliveryMethod = faker.helpers.arrayElement(['Standard', 'Express', 'Same Day']);
    order.isPrescribed = faker.datatype.boolean();
    order.creatorType = 'Customer';
    order.creatorName = 'System Seeder';
    return order;
});
