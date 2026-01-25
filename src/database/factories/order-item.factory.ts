import { setSeederFactory } from 'typeorm-extension';
import { OrderItem } from '../../entities/order-item.entity';

export default setSeederFactory(OrderItem, (faker) => {
    const item = new OrderItem();
    item.quantity = faker.number.int({ min: 1, max: 10 });
    item.unitPrice = parseFloat(faker.commerce.price({ min: 10, max: 500 }));
    item.unitDiscountPrice = item.unitPrice * 0.9;
    item.amount = item.unitPrice * item.quantity;
    item.sellAmount = item.unitDiscountPrice * item.quantity;
    item.sellDiscount = item.amount - item.sellAmount;
    item.sellComission = item.sellAmount * 0.05;
    item.sellComissionCeil = Math.ceil(item.sellComission);
    item.sellerAmount = item.sellAmount - item.sellComissionCeil;
    item.deliveryCharge = parseFloat(faker.commerce.price({ min: 0, max: 50 }));
    item.moreDiscount = parseFloat(faker.commerce.price({ min: 0, max: 50 }));
    item.payable = item.sellAmount + item.deliveryCharge - item.moreDiscount;
    item.isPrescriptionRequired = faker.datatype.boolean();
    item.isFrozen = faker.datatype.boolean();
    item.isReturned = false;
    item.creatorType = 'Customer';
    item.creatorName = 'System Seeder';
    return item;
});
