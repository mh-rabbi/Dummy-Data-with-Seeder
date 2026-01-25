import { setSeederFactory } from 'typeorm-extension';
import { OrderStatusHistory } from '../../entities/order-status-history.entity';

export default setSeederFactory(OrderStatusHistory, (faker) => {
    const history = new OrderStatusHistory();
    history.orderStatus = faker.helpers.arrayElement(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']);
    history.note = faker.lorem.sentence();
    history.createdBy = faker.number.int({ min: 1, max: 1000 });
    history.creatorType = 'Admin';
    history.creatorName = 'System Seeder';
    history.creatorRole = 'Administrator';
    return history;
});
