import { setSeederFactory } from 'typeorm-extension';
import { ShopWiseOrder } from '../../entities/shop-wise-order.entity';

export default setSeederFactory(ShopWiseOrder, (faker) => {
    const order = new ShopWiseOrder();
    order.amount = parseFloat(faker.commerce.price({ min: 100, max: 5000 }));
    order.sellAmount = order.amount * 0.9;
    order.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 150 }));
    order.payable = order.sellAmount + order.deliveryCharge;
    order.status = faker.helpers.arrayElement(['Pending', 'Processing', 'Shipped', 'Delivered']);
    order.creatorType = 'Customer';
    order.creatorName = 'System Seeder';
    return order;
});
