import { setSeederFactory } from 'typeorm-extension';
import { Customer } from '../../entities/customer.entity';

export default setSeederFactory(Customer, (faker) => {
    const customer = new Customer();
    customer.name = faker.person.fullName();
    customer.email = faker.internet.email();
    customer.avatarUrl = faker.image.avatar();
    return customer;
});
