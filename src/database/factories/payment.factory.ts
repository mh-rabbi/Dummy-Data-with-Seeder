import { setSeederFactory } from 'typeorm-extension';
import { Payment } from '../../entities/payment.entity';

export default setSeederFactory(Payment, (faker) => {
    const payment = new Payment();
    payment.targetType = 'Order';
    payment.userType = 'Customer';
    payment.userId = faker.number.int({ min: 1, max: 1000 });
    payment.transactionId = faker.string.alphanumeric(16).toUpperCase();
    payment.currency = 'BDT';
    payment.amount = parseFloat(faker.commerce.price({ min: 100, max: 5000 }));
    payment.storeAmount = payment.amount * 0.95;
    payment.gatewayCommission = payment.amount * 0.05;
    payment.paymentMethod = faker.helpers.arrayElement(['Cash', 'Card', 'Mobile Banking', 'Online']);
    payment.gatewayType = faker.helpers.arrayElement(['SSL', 'bKash', 'Nagad', 'Rocket']);
    payment.status = faker.helpers.arrayElement(['Pending', 'Completed', 'Failed']);
    payment.creatorType = 'Customer';
    payment.creatorName = 'System Seeder';
    return payment;
});
