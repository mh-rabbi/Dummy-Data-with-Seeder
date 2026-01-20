import { setSeederFactory } from 'typeorm-extension';
import { Order } from '../../entities/order.entity';

export default setSeederFactory(Order, (faker) => {
    const order = new Order();
    order.orderTime = faker.date.recent();
    order.orderDate = faker.date.past();
    return order;
});
