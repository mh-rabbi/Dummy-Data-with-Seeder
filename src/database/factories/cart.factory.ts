import { setSeederFactory } from 'typeorm-extension';
import { Cart } from '../../entities/cart.entity';

export default setSeederFactory(Cart, (faker) => {
    const cart = new Cart();
    cart.amount = parseFloat(faker.commerce.price({ min: 100, max: 5000 }));
    cart.sellAmount = cart.amount * 0.9;
    cart.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 100 }));
    cart.serviceCharge = parseFloat(faker.commerce.price({ min: 0, max: 50 }));
    cart.gatewayCharge = parseFloat(faker.commerce.price({ min: 0, max: 30 }));
    cart.payable = cart.sellAmount + cart.deliveryCharge + cart.serviceCharge + cart.gatewayCharge;
    cart.createdBy = faker.number.int({ min: 1, max: 1000 });
    cart.creatorName = 'System Seeder';
    return cart;
});
