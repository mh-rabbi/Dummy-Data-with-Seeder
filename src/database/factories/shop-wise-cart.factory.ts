import { setSeederFactory } from 'typeorm-extension';
import { ShopWiseCart } from '../../entities/shop-wise-cart.entity';

export default setSeederFactory(ShopWiseCart, (faker) => {
    const cart = new ShopWiseCart();
    cart.amount = parseFloat(faker.commerce.price({ min: 100, max: 3000 }));
    cart.sellAmount = cart.amount * 0.9;
    cart.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 100 }));
    cart.discount = parseFloat(faker.commerce.price({ min: 0, max: 200 }));
    cart.payable = cart.sellAmount + cart.deliveryCharge - cart.discount;
    cart.isPrescriptionRequired = faker.datatype.boolean();
    cart.creatorType = 'Customer';
    cart.creatorName = 'System Seeder';
    return cart;
});
