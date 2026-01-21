import { setSeederFactory } from 'typeorm-extension';
import { Collection } from '../../entities/collection.entity';

export default setSeederFactory(Collection, (faker) => {
    const collection = new Collection();
    collection.name = faker.commerce.productName() + ' List';
    collection.description = faker.commerce.productDescription();
    return collection;
});
