import { setSeederFactory } from 'typeorm-extension';
import { PaymentStatusChangeLog } from '../../entities/payment-status-change-log.entity';

export default setSeederFactory(PaymentStatusChangeLog, (faker) => {
    const log = new PaymentStatusChangeLog();
    log.previousStatus = faker.helpers.arrayElement(['Pending', 'Processing']);
    log.currentStatus = faker.helpers.arrayElement(['Completed', 'Failed']);
    log.changerName = 'System Seeder';
    log.changorType = 'System';
    return log;
});
