import { setSeederFactory } from 'typeorm-extension';
import { Order } from '../../entities/order.entity';

export default setSeederFactory(Order, (faker) => {
    const order = new Order();
    // order.orderNumber = 'ORD-' + faker.string.alphanumeric(8).toUpperCase();
    // order.totalAmount = parseFloat(faker.commerce.price({ min: 10, max: 1000 }));
    return order;
});
