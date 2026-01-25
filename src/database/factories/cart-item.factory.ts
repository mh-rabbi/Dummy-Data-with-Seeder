import { setSeederFactory } from 'typeorm-extension';
import { CartItem } from '../../entities/cart-item.entity';

export default setSeederFactory(CartItem, (faker) => {
    const item = new CartItem();
    item.quantity = faker.number.int({ min: 1, max: 10 });
    item.amount = parseFloat(faker.commerce.price({ min: 50, max: 500 }));
    item.sellAmount = item.amount * 0.9;
    item.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 50 }));
    item.discount = parseFloat(faker.commerce.price({ min: 0, max: 100 }));
    item.payable = item.sellAmount + item.deliveryCharge - item.discount;
    item.weight = parseFloat(faker.number.float({ min: 0.1, max: 5, multipleOf: 0.1 }).toFixed(2));
    item.height = parseFloat(faker.number.float({ min: 1, max: 50, multipleOf: 0.1 }).toFixed(2));
    item.width = parseFloat(faker.number.float({ min: 1, max: 50, multipleOf: 0.1 }).toFixed(2));
    item.length = parseFloat(faker.number.float({ min: 1, max: 100, multipleOf: 0.1 }).toFixed(2));
    item.isPrescriptionRequired = faker.datatype.boolean();
    item.isFrozen = faker.datatype.boolean();
    return item;
});
